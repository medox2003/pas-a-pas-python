"""Serve the installable mobile interface and the Python inference endpoint."""

import io
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request
from fastapi.responses import JSONResponse
from PIL import Image, UnidentifiedImageError
from starlette.concurrency import run_in_threadpool
from starlette.staticfiles import StaticFiles

from .detector import Detection, Detector

DIST = Path(__file__).resolve().parent.parent / "dist"
MAX_BYTES = 512 * 1024
MAX_EDGE = 640


@asynccontextmanager
async def lifespan(app: FastAPI):
    app.state.detector = Detector()
    yield


app = FastAPI(title="Pas à Pas · API Python", lifespan=lifespan, docs_url=None, redoc_url=None)


@app.get("/api/health")
async def health():
    return JSONResponse({"status": "ready"}, headers={"Cache-Control": "no-store"})


async def read_frame(request: Request) -> bytearray:
    if request.headers.get("content-type", "").split(";")[0].strip().lower() != "image/jpeg":
        raise HTTPException(415, "Le format attendu est image/jpeg.")
    length = request.headers.get("content-length")
    if length and length.isdecimal() and int(length) > MAX_BYTES:
        raise HTTPException(413, "L’image est trop volumineuse.")
    frame = bytearray()
    async for chunk in request.stream():
        if len(frame) + len(chunk) > MAX_BYTES:
            raise HTTPException(413, "L’image est trop volumineuse.")
        frame.extend(chunk)
    return frame


def analyze_frame(frame: bytearray, detector: Detector) -> list[Detection]:
    try:
        with Image.open(io.BytesIO(frame), formats=["JPEG"]) as image:
            if max(image.size) > MAX_EDGE:
                raise HTTPException(413, "L’image dépasse 640 pixels sur son plus grand côté.")
            if min(image.size) < 16:
                raise HTTPException(422, "Les dimensions de l’image sont trop petites.")
            pixels = image.convert("RGB")
    except (UnidentifiedImageError, Image.DecompressionBombError, OSError) as error:
        raise HTTPException(422, "L’image JPEG est illisible.") from error
    return detector.detect(pixels)


@app.post("/api/detect")
async def detect(request: Request):
    # A raw JPEG stays in memory. No recording, upload folder or image cache.
    frame = await read_frame(request)
    detections = await run_in_threadpool(analyze_frame, frame, request.app.state.detector)
    return JSONResponse({"detections": detections}, headers={"Cache-Control": "no-store"})


app.mount("/", StaticFiles(directory=DIST, html=True, check_dir=False), name="web")
