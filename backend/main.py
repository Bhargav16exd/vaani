from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.query import router as query_router
from backend.api.transcribe import router as transcribe_router

app = FastAPI(title="Voice RAG Prototype")

ALLOWED_ORIGINS = [
    "https://www.hivaani.in",
    "https://hivaani.in",
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(transcribe_router)
app.include_router(query_router)


@app.get("/api/health")
def health_check():
    return {"status": "ok"}
