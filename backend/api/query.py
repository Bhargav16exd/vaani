import json

from fastapi import APIRouter
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

from backend.rag.harness import run_rag_harness

router = APIRouter()


class QueryRequest(BaseModel):
    query: str
    language: str | None = None


def format_sse_event(event):
    return f"data: {json.dumps(event)}\n\n"


def sse_event_stream(query, language):
    for event in run_rag_harness(query, language=language):
        yield format_sse_event(event)


@router.post("/api/query")
def query_endpoint(request: QueryRequest):
    return StreamingResponse(
        sse_event_stream(request.query, request.language), media_type="text/event-stream"
    )
