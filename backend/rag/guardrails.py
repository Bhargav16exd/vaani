UNSAFE_KEYWORDS = [
    "bomb", "kill", "suicide", "weapon", "hack into", "child abuse",
    "make a virus", "credit card number", "self harm",
]

MIN_QUERY_LENGTH = 3
MIN_RELEVANT_SIMILARITY = 0.25


def check_input_guardrail(query):
    if not query or len(query.strip()) < MIN_QUERY_LENGTH:
        return {"passed": False, "reason": "Query is too short or empty."}

    lowered = query.lower()
    for keyword in UNSAFE_KEYWORDS:
        if keyword in lowered:
            return {"passed": False, "reason": "Query appears to be unsafe or inappropriate."}

    return {"passed": True, "reason": None}


def check_context_grounding(retrieved_chunks):
    if not retrieved_chunks:
        return {"passed": False, "reason": "No context was retrieved."}

    best_similarity = max(chunk["similarity"] for chunk in retrieved_chunks)
    if best_similarity < MIN_RELEVANT_SIMILARITY:
        return {"passed": False, "reason": "Retrieved context is not relevant enough."}

    return {"passed": True, "reason": None}


def check_answer_grounding(answer, retrieved_chunks):
    if not answer or not answer.strip():
        return {"passed": False, "reason": "Empty answer generated."}

    context_text = " ".join(chunk["text"] for chunk in retrieved_chunks).lower()
    answer_words = [w.strip(".,!?").lower() for w in answer.split() if len(w) > 4]

    if not answer_words:
        return {"passed": True, "reason": None}

    overlap_count = sum(1 for word in answer_words if word in context_text)
    overlap_ratio = overlap_count / len(answer_words)

    if overlap_ratio < 0.1:
        return {"passed": False, "reason": "Answer does not appear grounded in retrieved context."}

    return {"passed": True, "reason": None}


FALLBACK_MESSAGE = (
    "I couldn't find enough relevant information in the available context to answer that."
)
