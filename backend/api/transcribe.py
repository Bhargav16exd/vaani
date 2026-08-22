import httpx
from fastapi import APIRouter, File, HTTPException, UploadFile

from backend.config import SARVAM_API_KEY, SARVAM_STT_MODEL, SARVAM_STT_URL

router = APIRouter()


def transcribe_audio(audio_bytes, filename):
    headers = {"api-subscription-key": SARVAM_API_KEY}
    files = {"file": (filename, audio_bytes, "audio/webm")}
    data = {"model": SARVAM_STT_MODEL}

    response = httpx.post(
        SARVAM_STT_URL, headers=headers, files=files, data=data, timeout=30
    )
    response.raise_for_status()
    return response.json().get("transcript", "")


@router.post("/api/transcribe")
async def transcribe_endpoint(file: UploadFile = File(...)):
    audio_bytes = await file.read()

    if not audio_bytes:
        raise HTTPException(status_code=400, detail="No audio received.")

    try:
        transcript = transcribe_audio(audio_bytes, file.filename or "recording.webm")
    except Exception:
        raise HTTPException(status_code=502, detail="Speech transcription failed.")

    if not transcript.strip():
        raise HTTPException(status_code=422, detail="Could not detect any speech.")

    return {"transcript": transcript}
