"""FastAPI entrypoint for ConsumerGuard AI."""

from __future__ import annotations

from pathlib import Path
from typing import Annotated

from fastapi import FastAPI, File, Form, HTTPException, Request, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .config import (
    ALLOWED_MIME_TYPES,
    EXTENSION_TO_MIME,
    SUPPORTED_LANGUAGES,
    SUPPORTED_TONES,
    get_settings,
)
from .gemini_service import GeminiDisputeService, GeminiServiceError
from .rights_kb import OFFICIAL_PORTALS
from .schemas import (
    DisputeAnalysisResponse,
    GeneratedLetter,
    LetterRegenerateRequest,
    RightsQuestionRequest,
    RightsQuestionResponse,
    TranslateDashboardRequest,
)

settings = get_settings()

app = FastAPI(
    title="ConsumerGuard AI API",
    description="Intelligent Consumer Dispute Resolution Platform powered by Google Gemini API.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.exception_handler(GeminiServiceError)
async def gemini_error_handler(_request: Request, exc: GeminiServiceError) -> JSONResponse:
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.message},
    )


def _resolve_and_validate_mime(upload: UploadFile, content: bytes) -> str:
    if not content:
        raise HTTPException(
            status_code=400,
            detail=f"Uploaded file '{upload.filename or 'unknown'}' is empty.",
        )

    if len(content) > settings.max_file_size_bytes:
        max_mb = settings.max_file_size_bytes // (1024 * 1024)
        raise HTTPException(
            status_code=413,
            detail=f"File '{upload.filename}' exceeds the {max_mb} MB limit.",
        )

    ext = Path(upload.filename or "").suffix.lower()
    raw_mime = (upload.content_type or "").lower().split(";")[0].strip()

    mime = raw_mime if raw_mime in ALLOWED_MIME_TYPES else EXTENSION_TO_MIME.get(ext, "")
    if mime == "image/jpg":
        mime = "image/jpeg"

    if mime not in ALLOWED_MIME_TYPES:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file type for '{upload.filename or 'file'}'. "
                "Supported formats: PDF, PNG, JPG, JPEG, WEBP, and TXT."
            ),
        )

    # Lightweight magic-byte verification to guard against spoofed extensions/headers.
    if mime == "application/pdf" and not content.lstrip().startswith(b"%PDF-"):
        raise HTTPException(
            status_code=400,
            detail=f"File '{upload.filename}' does not appear to be a valid PDF document.",
        )
    if mime == "image/png" and not content.startswith(b"\x89PNG\r\n\x1a\n"):
        raise HTTPException(
            status_code=400,
            detail=f"File '{upload.filename}' does not appear to be a valid PNG image.",
        )
    if mime == "image/jpeg" and not content.startswith(b"\xff\xd8\xff"):
        raise HTTPException(
            status_code=400,
            detail=f"File '{upload.filename}' does not appear to be a valid JPEG image.",
        )
    if mime == "image/webp" and not (content[:4] == b"RIFF" and content[8:12] == b"WEBP"):
        raise HTTPException(
            status_code=400,
            detail=f"File '{upload.filename}' does not appear to be a valid WEBP image.",
        )

    return mime


@app.get("/api/health")
async def health_check() -> dict:
    current = get_settings()
    key_configured = bool(
        current.gemini_api_key and current.gemini_api_key != "your_api_key_here"
    )
    return {
        "status": "ok",
        "service": "ConsumerGuard AI",
        "model": current.gemini_model,
        "gemini_configured": key_configured,
        "supported_languages": list(SUPPORTED_LANGUAGES),
        "supported_tones": list(SUPPORTED_TONES),
        "max_file_size_mb": current.max_file_size_bytes // (1024 * 1024),
        "max_files_count": current.max_files_count,
    }


@app.get("/api/rights/resources")
async def get_official_resources() -> dict:
    return {
        "portals": OFFICIAL_PORTALS,
        "helpline": "1915",
        "alternate_helpline": "1800-11-4000",
        "sms": "8800001915",
        "disclaimer": (
            "ConsumerGuard AI provides informational guidance based on the Consumer Protection Act, 2019. "
            "It is not a substitute for professional legal advice."
        ),
    }


@app.post("/api/analyze", response_model=DisputeAnalysisResponse)
async def analyze_dispute(
    complaint_text: Annotated[str, Form(...)],
    purchase_channel: Annotated[str, Form()] = "online",
    language: Annotated[str, Form()] = "English",
    tone: Annotated[str, Form()] = "professional",
    product_hint: Annotated[str, Form()] = "",
    company_hint: Annotated[str, Form()] = "",
    purchase_date_hint: Annotated[str, Form()] = "",
    order_id_hint: Annotated[str, Form()] = "",
    desired_outcome: Annotated[str, Form()] = "",
    consumer_name: Annotated[str, Form()] = "[Your Full Name]",
    consumer_contact: Annotated[str, Form()] = "[Your Phone / Email]",
    consumer_address: Annotated[str, Form()] = "[Your City / Address]",
    files: list[UploadFile] | None = File(default=None),
) -> DisputeAnalysisResponse:
    cleaned_complaint = complaint_text.strip()
    if len(cleaned_complaint) < 15:
        raise HTTPException(
            status_code=400,
            detail="Please provide a clearer description of your consumer complaint (at least 15 characters).",
        )

    if purchase_channel not in ("online", "offline", "unknown"):
        purchase_channel = "unknown"

    uploaded_list = files or []
    if len(uploaded_list) > settings.max_files_count:
        raise HTTPException(
            status_code=400,
            detail=f"You can upload up to {settings.max_files_count} files per analysis.",
        )

    files_payload: list[dict] = []
    for upload in uploaded_list:
        raw_bytes = await upload.read()
        mime_type = _resolve_and_validate_mime(upload, raw_bytes)
        files_payload.append(
            {
                "filename": Path(upload.filename or "document").name,
                "mime_type": mime_type,
                "content": raw_bytes,
            }
        )

    service = GeminiDisputeService(get_settings())
    return service.analyze_dispute(
        complaint_text=cleaned_complaint,
        purchase_channel=purchase_channel,
        language=language,
        tone=tone,
        product_hint=product_hint.strip(),
        company_hint=company_hint.strip(),
        purchase_date_hint=purchase_date_hint.strip(),
        order_id_hint=order_id_hint.strip(),
        desired_outcome=desired_outcome.strip(),
        consumer_name=consumer_name.strip(),
        consumer_contact=consumer_contact.strip(),
        consumer_address=consumer_address.strip(),
        files_payload=files_payload,
    )


@app.post("/api/generate-letter", response_model=GeneratedLetter)
async def regenerate_letter(payload: LetterRegenerateRequest) -> GeneratedLetter:
    service = GeminiDisputeService(get_settings())
    return service.regenerate_letter(payload)


@app.post("/api/translate-analysis", response_model=DisputeAnalysisResponse)
async def translate_analysis(payload: TranslateDashboardRequest) -> DisputeAnalysisResponse:
    service = GeminiDisputeService(get_settings())
    return service.translate_dashboard(payload)


@app.post("/api/rights-assistant", response_model=RightsQuestionResponse)
async def ask_rights_assistant(payload: RightsQuestionRequest) -> RightsQuestionResponse:
    service = GeminiDisputeService(get_settings())
    return service.answer_rights_question(payload)
