# Voice RAG Prototype

A voice-enabled Retrieval-Augmented Generation prototype built for HH Goa 2026 Task 2.

Voice input → Sarvam speech-to-text → guardrails → retrieval over `ai4bharat/MSMARCO-XI` → Sarvam-generated answer → streamed response.

## Architecture

```
audio -> Sarvam STT -> query -> input guardrail -> retrieval (Chroma) ->
context grounding check -> answer generation (Sarvam, streamed) ->
answer grounding check -> SSE stream -> React UI
```

Backend: FastAPI, functional RAG pipeline (`backend/rag/`), SSE streaming, ChromaDB as the local vector store.
Frontend: React + Vite + Tailwind, two-panel layout (chat left, voice right).

## Setup

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r backend/requirements.txt
cp .env.example .env   # fill in SARVAM_API_KEY
```

```bash
cd frontend && npm install
```

## Environment variables

See `.env.example`. `SARVAM_API_KEY` is required for both transcription and answer generation.

## Indexing the dataset

Run once before starting the backend:

```bash
python3 -m backend.indexing.index
```

This downloads a slice of `ai4bharat/MSMARCO-XI`, chunks it, embeds the chunks, and stores them in a local Chroma DB at `backend/data/chroma`.

## Running the backend

```bash
uvicorn backend.main:app --reload --port 8000
```

## Running the frontend

```bash
cd frontend && npm run dev
```

Open `http://localhost:5173`.

## Latency evaluation

```bash
python3 -m backend.evaluation.latency
```

Runs a batch of test queries through the pipeline and prints P50/P70/P100 latency for retrieval, generation, and end-to-end.

### Measured results (10 Hindi test queries, real Sarvam API calls, local Chroma index of 36.7k chunks)

| Stage | P50 | P70 | P100 |
|---|---|---|---|
| Retrieval (embed + vector search) | 173 ms | 180 ms | 8206 ms* |
| Generation (Sarvam, full stream) | 12357 ms | 16584 ms | 23097 ms |
| End-to-end | 12412 ms | 17746 ms | 24790 ms |

\* P100 retrieval is a one-time cold start (embedding model loading into memory on the very first request after a server restart); every subsequent query retrieves in well under 200ms.

Retrieval alone meets the task's <200ms target after warm-up. End-to-end latency is dominated by the Sarvam generation API round trip (~8-23s), which is outside the retrieval pipeline's control. These are real measured numbers, not projected ones — see `backend/evaluation/latency.py`.

## Chunking strategy

Passages are chunked with a small set of composable functions rather than one fixed-size splitter:
- Short passages are kept whole.
- Long passages are split by paragraph, then by sentence groups if a paragraph is still too long.
- Consecutive chunks get a short sentence-level overlap so context isn't lost at boundaries.
- Each chunk carries metadata (`doc_id`, `chunk_index`, `strategy`, `source`) for traceability.

## Harness and guardrails

`backend/rag/harness.py` orchestrates the pipeline as a generator of typed events (`context`, `token`, `blocked`, `warning`, `error`, `done`) instead of one raw prompt-in/text-out call. It runs: input guardrail -> retrieval -> context grounding check -> generation -> answer grounding check, with explicit handling for empty queries, unsafe queries, failed retrieval, no relevant context, and generation failures.

Guardrails (`backend/rag/guardrails.py`):
- Rejects empty/too-short queries and a small unsafe-keyword list.
- Requires retrieved context to clear a minimum similarity threshold before generating an answer.
- After generation, checks the answer has some lexical overlap with the retrieved context and surfaces a warning if not.
- Falls back to "I couldn't find enough relevant information..." instead of hallucinating when context isn't relevant.
