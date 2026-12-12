"""Tests for ConsumerGuard AI backend validation, configuration, and API endpoints."""

from __future__ import annotations

from pathlib import Path
from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_health_endpoint() -> None:
    resp = client.get("/api/health")
    assert resp.status_code == 200
    data = resp.json()
    assert data["status"] == "ok"
    assert data["service"] == "ConsumerGuard AI"
    assert "English" in data["supported_languages"]
    assert "Malayalam" in data["supported_languages"]


def test_official_resources_endpoint() -> None:
    resp = client.get("/api/rights/resources")
    assert resp.status_code == 200
    data = resp.json()
    assert data["helpline"] == "1915"
    assert len(data["portals"]) >= 3


def test_analyze_rejects_short_complaint() -> None:
    resp = client.post(
        "/api/analyze",
        data={"complaint_text": "broken"},
    )
    assert resp.status_code == 400


def test_analyze_rejects_unsupported_file_type() -> None:
    resp = client.post(
        "/api/analyze",
        data={"complaint_text": "My laptop display failed within two months of purchase."},
        files={"files": ("malware.exe", b"MZ\x90\x00", "application/octet-stream")},
    )
    assert resp.status_code == 400
    assert "Unsupported file type" in resp.json()["detail"]


def test_analyze_rejects_spoofed_pdf() -> None:
    resp = client.post(
        "/api/analyze",
        data={"complaint_text": "My refrigerator stopped cooling within warranty period."},
        files={"files": ("fake.pdf", b"not-a-real-pdf", "application/pdf")},
    )
    assert resp.status_code == 400
    assert "valid PDF" in resp.json()["detail"]


def test_live_gemini_workflow_with_samples() -> None:
    """Runs end-to-end against live Gemini API when GEMINI_API_KEY is configured."""
    samples_dir = Path(__file__).resolve().parents[2] / "samples"
    invoice_bytes = (samples_dir / "sample_invoice_laptop.txt").read_bytes()
    warranty_bytes = (samples_dir / "sample_warranty_policy.txt").read_bytes()
    chat_bytes = (samples_dir / "sample_support_chat.txt").read_bytes()

    resp = client.post(
        "/api/analyze",
        data={
            "complaint_text": (
                "I bought an AeroBook Pro 14 laptop online on 2026-06-15. After 4 months, the display "
                "started flickering and went black with no physical or liquid damage. Service center "
                "rejected my warranty claim verbally saying display issues are user-caused, even though "
                "the warranty covers manufacturing hardware defects for 12 months."
            ),
            "purchase_channel": "online",
            "language": "English",
            "tone": "firm",
            "desired_outcome": "Free warranty display replacement or full refund",
        },
        files=[
            ("files", ("sample_invoice_laptop.txt", invoice_bytes, "text/plain")),
            ("files", ("sample_warranty_policy.txt", warranty_bytes, "text/plain")),
            ("files", ("sample_support_chat.txt", chat_bytes, "text/plain")),
        ],
    )
    assert resp.status_code == 200, resp.text
    payload = resp.json()
    assert payload["complaint_category"] in (
        "Defective Product",
        "Warranty Claim Dispute",
        "Rejected Refund",
        "Poor Customer Service",
    )
    assert payload["extracted_info"]["order_or_invoice_id"]
    assert len(payload["warranty_assessment"]["confirmed_facts"]) >= 1
    assert len(payload["timeline"]) >= 2
    assert len(payload["missing_evidence"]) >= 1
    assert payload["complaint_letter"]["formal_letter"]


def test_live_gemini_multimodal_pdf_and_image() -> None:
    """Runs end-to-end against live Gemini API using real PDF and PNG uploads."""
    samples_dir = Path(__file__).resolve().parents[2] / "samples"
    pdf_bytes = (samples_dir / "sample_invoice_laptop.pdf").read_bytes()
    png_bytes = (samples_dir / "sample_damaged_screen.png").read_bytes()

    resp = client.post(
        "/api/analyze",
        data={
            "complaint_text": (
                "My AeroBook Pro 14 laptop display shows vertical lines and blackouts with intact outer "
                "glass within 4 months of purchase. Service center rejected warranty verbally."
            ),
            "purchase_channel": "online",
            "language": "English",
            "tone": "professional",
        },
        files=[
            ("files", ("sample_invoice_laptop.pdf", pdf_bytes, "application/pdf")),
            ("files", ("sample_damaged_screen.png", png_bytes, "image/png")),
        ],
    )
    assert resp.status_code == 200, resp.text
    payload = resp.json()
    assert "sample_invoice_laptop.pdf" in payload["analyzed_files"]
    assert "sample_damaged_screen.png" in payload["analyzed_files"]
    assert payload["extracted_info"]["order_or_invoice_id"]
    assert len(payload["warranty_assessment"]["confirmed_facts"]) >= 1
    assert payload["complaint_letter"]["formal_letter"]

