import chromadb
from sentence_transformers import SentenceTransformer

from backend.config import (
    CHROMA_COLLECTION_NAME,
    CHROMA_DB_DIR,
    EMBEDDING_MODEL_NAME,
    TOP_K_RETRIEVAL,
)

_embedding_model = None
_chroma_client = None
_collection = None


def get_embedding_model():
    global _embedding_model
    if _embedding_model is None:
        _embedding_model = SentenceTransformer(EMBEDDING_MODEL_NAME)
    return _embedding_model


def get_collection():
    global _chroma_client, _collection
    if _collection is None:
        _chroma_client = chromadb.PersistentClient(path=CHROMA_DB_DIR)
        _collection = _chroma_client.get_or_create_collection(
            CHROMA_COLLECTION_NAME, metadata={"hnsw:space": "cosine"}
        )
    return _collection


def embed_texts(texts):
    model = get_embedding_model()
    return model.encode(texts, normalize_embeddings=True).tolist()


def retrieve_context(query, top_k=None):
    top_k = top_k or TOP_K_RETRIEVAL
    collection = get_collection()

    if collection.count() == 0:
        return []

    query_embedding = embed_texts([query])[0]
    results = collection.query(query_embeddings=[query_embedding], n_results=top_k)

    chunks = []
    documents = results.get("documents", [[]])[0]
    metadatas = results.get("metadatas", [[]])[0]
    distances = results.get("distances", [[]])[0]

    for text, metadata, distance in zip(documents, metadatas, distances):
        chunks.append(
            {
                "text": text,
                "metadata": metadata,
                "similarity": 1 - distance,
            }
        )

    return chunks
