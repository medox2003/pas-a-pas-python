"""Experimental cue for repeated pale bands in the lower part of an image."""

import numpy as np
from PIL import Image


def find_crossing(image: Image.Image) -> list[float] | None:
    width = min(200, image.width)
    height = max(1, round(image.height * width / image.width))
    pixels = np.asarray(image.resize((width, height), Image.Resampling.BILINEAR))
    left, right = int(width * 0.12), int(width * 0.88)
    top = int(height * 0.52)
    road = pixels[top:, left:right]
    mask = (road.mean(axis=2) > 153) & (np.ptp(road, axis=2) < 47)
    edges: dict[int, tuple[int, int]] = {}
    for y, row in enumerate(mask, start=top):
        deltas = np.diff(row.astype(np.int8), prepend=0, append=0)
        starts = np.flatnonzero(deltas == 1)
        ends = np.flatnonzero(deltas == -1)
        if starts.size == 0:
            continue
        runs = ends - starts
        best = int(runs.argmax())
        start, end = int(starts[best]) + left, int(ends[best]) + left
        if runs[best] >= width * 0.19 and start < width * 0.67 and end > width * 0.34:
            edges[y] = (start, end)

    # Combine adjacent bright rows into bands, keeping their horizontal extent.
    bands = []
    y = top
    while y < height:
        if y not in edges:
            y += 1
            continue
        first = y
        band_left, band_right = edges[y]
        while y in edges:
            start, end = edges[y]
            band_left, band_right = min(band_left, start), max(band_right, end)
            y += 1
        if 2 <= y - first <= height * 0.12:
            bands.append((first, y, band_left, band_right))

    groups: list[list[tuple[int, int, int, int]]] = []
    for band in bands:
        if groups:
            previous = groups[-1][-1]
            gap = band[0] - previous[1]
            overlap = min(band[3], previous[3]) - max(band[2], previous[2])
            if (2 <= gap <= height * 0.11 and overlap > width * 0.15
                    and band[3] - band[2] >= (previous[3] - previous[2]) * 0.65):
                groups[-1].append(band)
                continue
        groups.append([band])

    group = next((group for group in reversed(groups) if len(group) >= 3), None)
    if group is None:
        return None
    left = min(band[2] for band in group)
    right = max(band[3] for band in group)
    top = group[0][0]
    return [left / width, top / height, (right - left) / width, (group[-1][1] - top) / height]
