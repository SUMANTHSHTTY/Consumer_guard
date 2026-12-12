"""Application configuration loaded from backend/.env."""

from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = BASE_DIR / ".env"

load_dotenv(dotenv_path=ENV_PATH, override=False)


SUPPORTED_LANGUAGES = (
    "English",
    "Hindi",
    "Kannada",
    "Tamil",
    "Telugu",
    "Malayalam",
)

SUPPORTED_TONES = ("professional", "polite", "firm")

ALLOWED_MIME_TYPES: dict[str, str] = {
    "application/pdf": "document",
    "image/png": "image",
    "image/jpeg": "image",
    "image/jpg": "image",
    "image/webp": "image",
    "text/plain": "text",
}

EXTENSION_TO_MIME: dict[str, str] = {
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".txt": "text/plain",
}


@dataclass(frozen=True)
class Settings:
    gemini_api_key: str
    gemini_model: str
    cors_origins: list[str]
    max_file_size_bytes: int
    max_files_count: int


def get_settings() -> Settings:
    load_dotenv(dotenv_path=ENV_PATH, override=False)
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    model = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"
    raw_origins = os.getenv(
        "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
    )
    cors_origins = [o.strip() for o in raw_origins.split(",") if o.strip()]
    max_mb = int(os.getenv("MAX_FILE_SIZE_MB", "10"))
    max_files = int(os.getenv("MAX_FILES_COUNT", "6"))
    return Settings(
        gemini_api_key=api_key,
        gemini_model=model,
        cors_origins=cors_origins,
        max_file_size_bytes=max_mb * 1024 * 1024,
        max_files_count=max_files,
    )
