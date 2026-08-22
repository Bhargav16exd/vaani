import os
from dotenv import load_dotenv

load_dotenv()

SARVAM_API_KEY = os.getenv("SARVAM_API_KEY", "")
SARVAM_STT_URL = "https://api.sarvam.ai/speech-to-text"
SARVAM_CHAT_URL = "https://api.sarvam.ai/v1/chat/completions"
SARVAM_TRANSLATE_URL = "https://api.sarvam.ai/translate"
SARVAM_STT_MODEL = os.getenv("SARVAM_STT_MODEL", "saaras:v3")
SARVAM_CHAT_MODEL = os.getenv("SARVAM_CHAT_MODEL", "sarvam-105b")

EMBEDDING_MODEL_NAME = os.getenv(
    "EMBEDDING_MODEL_NAME", "paraphrase-multilingual-MiniLM-L12-v2"
)

CHROMA_DB_DIR = os.getenv("CHROMA_DB_DIR", "backend/data/chroma")
CHROMA_COLLECTION_NAME = "msmarco_xi_chunks"

TOP_K_RETRIEVAL = int(os.getenv("TOP_K_RETRIEVAL", "5"))
MAX_INDEX_DOCS = int(os.getenv("MAX_INDEX_DOCS", "3000"))
