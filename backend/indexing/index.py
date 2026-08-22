import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

import duckdb

from backend.config import MAX_INDEX_DOCS
from backend.rag.chunking import create_chunks
from backend.rag.retrieval import embed_texts, get_collection

PARQUET_URL = (
    "https://huggingface.co/datasets/ai4bharat/MSMARCO-XI/"
    "resolve/refs%2Fconvert%2Fparquet/default/train/0003.parquet"
)
TARGET_LANG = "hin_Deva"


def fetch_rows(limit):
    con = duckdb.connect()
    con.execute("INSTALL httpfs; LOAD httpfs;")
    query = f"""
        SELECT query_id, query, passages
        FROM read_parquet('{PARQUET_URL}')
        WHERE target_lang = '{TARGET_LANG}'
        LIMIT {limit}
    """
    return con.execute(query).fetchdf()


def build_chunks_from_rows(rows):
    all_chunks = []
    seen_texts = set()

    for _, row in rows.iterrows():
        passages = row["passages"]
        translated = passages.get("Translated_passages") or []
        is_selected = passages.get("is_selected") or []

        for i, passage_text in enumerate(translated):
            passage_text = str(passage_text).strip()
            if not passage_text or passage_text in seen_texts:
                continue
            seen_texts.add(passage_text)

            selected_flag = bool(is_selected[i]) if i < len(is_selected) else False
            doc_id = f"q{row['query_id']}-p{i}"

            chunks = create_chunks(passage_text, doc_id=doc_id)
            for chunk in chunks:
                chunk["is_selected"] = selected_flag
                chunk["query_id"] = str(row["query_id"])
            all_chunks.extend(chunks)

    return all_chunks


def index_chunks(chunks, batch_size=64):
    collection = get_collection()

    for start in range(0, len(chunks), batch_size):
        batch = chunks[start : start + batch_size]
        texts = [c["text"] for c in batch]
        embeddings = embed_texts(texts)
        ids = [f"{c['doc_id']}-{c['chunk_index']}" for c in batch]
        metadatas = [
            {
                "doc_id": c["doc_id"],
                "chunk_index": c["chunk_index"],
                "strategy": c["strategy"],
                "source": c["source"],
                "is_selected": c["is_selected"],
                "query_id": c["query_id"],
            }
            for c in batch
        ]
        collection.add(ids=ids, embeddings=embeddings, documents=texts, metadatas=metadatas)
        print(f"Indexed {min(start + batch_size, len(chunks))}/{len(chunks)} chunks")


def main():
    print(f"Fetching up to {MAX_INDEX_DOCS} rows for target_lang={TARGET_LANG}...")
    rows = fetch_rows(MAX_INDEX_DOCS)
    print(f"Fetched {len(rows)} rows")

    print("Building chunks from passages...")
    chunks = build_chunks_from_rows(rows)
    print(f"Created {len(chunks)} chunks")

    print("Embedding and indexing into Chroma...")
    index_chunks(chunks)

    print("Done.")


if __name__ == "__main__":
    main()
