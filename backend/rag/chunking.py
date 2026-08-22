import re


def split_into_paragraphs(text):
    paragraphs = re.split(r"\n\s*\n", text.strip())
    return [p.strip() for p in paragraphs if p.strip()]


def split_into_sentences(text):
    sentences = re.split(r"(?<=[.!?।])\s+", text.strip())
    return [s.strip() for s in sentences if s.strip()]


def group_sentences_by_length(sentences, target_chars=400):
    groups = []
    current = []
    current_len = 0

    for sentence in sentences:
        if current and current_len + len(sentence) > target_chars:
            groups.append(" ".join(current))
            current = []
            current_len = 0
        current.append(sentence)
        current_len += len(sentence)

    if current:
        groups.append(" ".join(current))

    return groups


def add_overlap(chunks, overlap_sentences=1):
    if len(chunks) <= 1:
        return chunks

    overlapped = [chunks[0]]
    for i in range(1, len(chunks)):
        previous_tail = " ".join(chunks[i - 1].split()[-15:])
        overlapped.append(f"{previous_tail} {chunks[i]}".strip())

    return overlapped


def create_chunks(text, doc_id, source="msmarco-xi", target_chars=400):
    if len(text) <= target_chars:
        return [
            {
                "text": text.strip(),
                "doc_id": doc_id,
                "chunk_index": 0,
                "strategy": "whole_passage",
                "source": source,
            }
        ]

    paragraphs = split_into_paragraphs(text)
    raw_chunks = []
    strategy = "paragraph"

    for paragraph in paragraphs:
        if len(paragraph) <= target_chars:
            raw_chunks.append(paragraph)
        else:
            strategy = "sentence_grouped"
            sentences = split_into_sentences(paragraph)
            raw_chunks.extend(group_sentences_by_length(sentences, target_chars))

    raw_chunks = add_overlap(raw_chunks)

    return [
        {
            "text": chunk,
            "doc_id": doc_id,
            "chunk_index": i,
            "strategy": strategy,
            "source": source,
        }
        for i, chunk in enumerate(raw_chunks)
        if chunk.strip()
    ]
