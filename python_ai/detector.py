"""Run pretrained YOLOX-Nano COCO object detection on the Python server."""

from pathlib import Path
from typing import TypedDict

import numpy as np
import onnxruntime as ort
from PIL import Image

from .crossing import find_crossing


class Detection(TypedDict):
    id: str
    name: str
    kind: str
    category: str
    box: list[float]
    direction: str
    score: float | None


LABELS = {
    0: ("person", "Piéton", "person", "Personne"),
    1: ("bicycle", "Vélo", "vehicle", "Véhicule"),
    2: ("car", "Voiture", "vehicle", "Véhicule"),
    3: ("motorcycle", "Moto", "vehicle", "Véhicule"),
    5: ("bus", "Bus", "vehicle", "Véhicule"),
    7: ("truck", "Camion", "vehicle", "Véhicule"),
    9: ("traffic light", "Feu de circulation", "signal", "Signalisation"),
    10: ("fire hydrant", "Borne incendie", "object", "Obstacle potentiel"),
    11: ("stop sign", "Panneau stop", "signal", "Signalisation"),
    12: ("parking meter", "Parcmètre", "object", "Obstacle potentiel"),
    13: ("bench", "Banc", "object", "Obstacle potentiel"),
    15: ("cat", "Chat", "object", "Obstacle potentiel"),
    16: ("dog", "Chien", "object", "Obstacle potentiel"),
    24: ("backpack", "Sac à dos", "object", "Obstacle potentiel"),
    28: ("suitcase", "Valise", "object", "Obstacle potentiel"),
    56: ("chair", "Chaise", "object", "Obstacle potentiel"),
}
CROSSING_LABEL = ("crossing", "Passage piéton possible", "crossing", "Marquage au sol")
MODEL_PATH = Path(__file__).resolve().parent / "models" / "yolox-nano.onnx"
INPUT_SIZE = 416
SCORE_THRESHOLD = 0.30
IOU_THRESHOLD = 0.45


def describe(label: tuple[str, str, str, str], box: list[float], score: float | None) -> Detection:
    label_id, name, kind, category = label
    center = box[0] + box[2] / 2
    direction = "À gauche" if center < 0.35 else "À droite" if center > 0.65 else "Au centre"
    return Detection(id=label_id, name=name, kind=kind, category=category,
                     box=box, direction=direction, score=score)


def priority(item: Detection) -> float:
    if item["kind"] in {"crossing", "signal"}:
        return 0.3 if item["direction"] == "Au centre" else 0
    return 2 * item["box"][3] + (0.3 if item["direction"] == "Au centre" else 0)


def overlap(box: np.ndarray, previous: np.ndarray) -> float:
    intersection = float(np.prod(np.maximum(0, np.minimum(box[2:], previous[2:])
                                             - np.maximum(box[:2], previous[:2]))))
    union = float(np.prod(box[2:] - box[:2]) + np.prod(previous[2:] - previous[:2])) - intersection
    return intersection / union if union > 0 else 0


def inside_person(item: Detection, people: list[Detection]) -> bool:
    x, y, width, height = item["box"]
    center_x, center_y = x + width / 2, y + height / 2
    return any(left <= center_x <= left + w and top <= center_y <= top + h
               for left, top, w, h in (person["box"] for person in people))


class Detector:
    def __init__(self, path: Path = MODEL_PATH):
        options = ort.SessionOptions()
        options.intra_op_num_threads = 2
        self.session = ort.InferenceSession(path, sess_options=options, providers=["CPUExecutionProvider"])
        self.input_name = self.session.get_inputs()[0].name
        self.grid, self.strides = self._head_grid()

    @staticmethod
    def _head_grid() -> tuple[np.ndarray, np.ndarray]:
        grids, strides = [], []
        for stride in (8, 16, 32):
            coords = np.arange(INPUT_SIZE // stride, dtype=np.float32)
            x, y = np.meshgrid(coords, coords)
            grids.append(np.column_stack((x.ravel(), y.ravel())))
            strides.append(np.full((x.size, 1), stride, dtype=np.float32))
        return np.concatenate(grids), np.concatenate(strides)

    def detect(self, image: Image.Image) -> list[Detection]:
        scale = INPUT_SIZE / max(image.size)
        width, height = (max(1, int(size * scale)) for size in image.size)
        padded = np.full((INPUT_SIZE, INPUT_SIZE, 3), 114, dtype=np.float32)
        pixels = np.asarray(image.resize((width, height), Image.Resampling.BILINEAR))
        # The checkpoint expects BGR channels, 0–255, padded at bottom and right.
        padded[:height, :width] = pixels[:, :, ::-1]
        tensor = np.ascontiguousarray(padded.transpose(2, 0, 1)[None])
        predictions = self.session.run(None, {self.input_name: tensor})[0][0]
        detections = self._objects(predictions, image.size, (width, height))
        crossing = find_crossing(image)
        if crossing:
            detections.append(describe(CROSSING_LABEL, crossing, None))
        return sorted(detections, key=priority, reverse=True)[:8]

    def _objects(self, predictions: np.ndarray, size: tuple[int, int],
                 resized: tuple[int, int]) -> list[Detection]:
        class_scores = predictions[:, 5:]
        classes = class_scores.argmax(axis=1)
        scores = predictions[:, 4] * class_scores[np.arange(len(classes)), classes]
        candidates = np.flatnonzero((scores >= SCORE_THRESHOLD) & np.isin(classes, list(LABELS)))
        ordered = candidates[np.argsort(scores[candidates])[::-1]][:200]
        if ordered.size == 0:
            return []

        head = predictions[ordered]
        centers = (head[:, :2] + self.grid[ordered]) * self.strides[ordered]
        half_sizes = np.exp(head[:, 2:4]) * self.strides[ordered] / 2
        boxes = np.column_stack((centers - half_sizes, centers + half_sizes))
        # Map from 416-pixel model space to the actual camera crop.
        boxes /= np.tile(resized, 2)
        np.clip(boxes, 0, 1, out=boxes)

        picked: dict[int, list[np.ndarray]] = {}
        results = []
        min_width, min_height = 2 / size[0], 2 / size[1]
        for original_index, box in zip(ordered, boxes, strict=True):
            box_width, box_height = box[2:] - box[:2]
            if box_width < min_width or box_height < min_height:
                continue
            cls = int(classes[original_index])
            selected = picked.setdefault(cls, [])
            if any(overlap(box, other) > IOU_THRESHOLD for other in selected):
                continue
            selected.append(box)
            xywh = [float(box[0]), float(box[1]), float(box_width), float(box_height)]
            results.append(describe(LABELS[cls], xywh, round(float(scores[original_index]), 3)))
        people = [item for item in results if item["id"] == "person"]
        return [item for item in results if item["id"] != "backpack" or not inside_person(item, people)]
