import time

from backend.rag.generation import stream_generate_answer, translate_answer
from backend.rag.guardrails import (
    FALLBACK_MESSAGE,
    check_answer_grounding,
    check_context_grounding,
    check_input_guardrail,
)
from backend.rag.retrieval import retrieve_context

# The indexed dataset is Hindi-only, so the model naturally answers in Hindi.
# Only translate when the user picked a different language explicitly.
NO_TRANSLATION_NEEDED = {None, "auto", "hi-IN"}


def chunk_for_streaming(text):
    words = text.split(" ")
    for i, word in enumerate(words):
        yield word + (" " if i < len(words) - 1 else "")


def run_rag_harness(query, language=None):
    timings = {}
    start_total = time.perf_counter()

    input_check = check_input_guardrail(query)
    if not input_check["passed"]:
        yield {"type": "blocked", "reason": input_check["reason"]}
        return

    start_retrieval = time.perf_counter()
    try:
        chunks = retrieve_context(query)
    except Exception:
        yield {"type": "error", "reason": "Unable to retrieve relevant context."}
        return
    timings["retrieval_ms"] = round((time.perf_counter() - start_retrieval) * 1000, 2)

    context_check = check_context_grounding(chunks)
    if not context_check["passed"]:
        yield {"type": "context", "chunks": chunks}
        yield {"type": "token", "text": FALLBACK_MESSAGE}
        yield {"type": "done", "timings": timings}
        return

    yield {"type": "context", "chunks": chunks}

    start_generation = time.perf_counter()
    full_answer = ""
    needs_translation = language not in NO_TRANSLATION_NEEDED
    try:
        if needs_translation:
            for token in stream_generate_answer(query, chunks):
                full_answer += token
        else:
            for token in stream_generate_answer(query, chunks):
                full_answer += token
                yield {"type": "token", "text": token}
    except Exception:
        yield {"type": "error", "reason": "Something went wrong while generating the answer."}
        return
    timings["generation_ms"] = round((time.perf_counter() - start_generation) * 1000, 2)

    answer_check = check_answer_grounding(full_answer, chunks)
    if not answer_check["passed"]:
        yield {"type": "warning", "reason": answer_check["reason"]}

    if needs_translation:
        try:
            translated_answer = translate_answer(full_answer, language)
        except Exception:
            translated_answer = full_answer
        for piece in chunk_for_streaming(translated_answer):
            yield {"type": "token", "text": piece}

    timings["total_ms"] = round((time.perf_counter() - start_total) * 1000, 2)
    yield {"type": "done", "timings": timings}
