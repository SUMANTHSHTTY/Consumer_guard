"""Pydantic schemas for Gemini structured output and API requests/responses."""

from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field


class ExtractedProductInfo(BaseModel):
    product_name: str = Field(default="Not specified", description="Product or service name.")
    brand_or_company: str = Field(default="Not specified", description="Manufacturer, brand, or service provider.")
    seller_or_platform: str = Field(default="Not specified", description="Retailer, offline store, or e-commerce marketplace.")
    purchase_channel: Literal["online", "offline", "unknown"] = Field(
        default="unknown",
        description="Whether the purchase was online, offline, or unknown.",
    )
    order_or_invoice_id: str = Field(default="Not found", description="Invoice, receipt, or order reference number.")
    purchase_date: str = Field(default="Not found", description="Purchase date in YYYY-MM-DD if clear, else as written.")
    amount_paid: str = Field(default="Not found", description="Total amount paid including currency.")
    warranty_period: str = Field(default="Not specified", description="Warranty duration or coverage period.")
    warranty_expiry_date: str = Field(default="Not determined", description="Estimated or stated warranty expiry date.")
    extracted_conditions: list[str] = Field(
        default_factory=list,
        description="Key warranty, return, or refund terms extracted directly from uploaded documents.",
    )
    missing_fields: list[str] = Field(
        default_factory=list,
        description="Important product or invoice fields that could not be confirmed from the inputs.",
    )


class RemedyOption(BaseModel):
    option_type: Literal["Repair", "Replacement", "Refund", "Escalation", "Chargeback / Payment Dispute"]
    feasibility: Literal["High", "Moderate", "Conditional"]
    rationale: str = Field(description="Why this remedy may apply based on confirmed facts and terms.")


class WarrantyAssessment(BaseModel):
    coverage_status: Literal[
        "Likely Covered",
        "Partially Covered",
        "Likely Excluded",
        "Insufficient Information",
        "Not Applicable",
    ]
    summary: str = Field(description="Plain-language assessment of warranty/refund eligibility.")
    confirmed_facts: list[str] = Field(
        default_factory=list,
        description="Facts directly verified from uploaded documents, images, or user inputs.",
    )
    ai_assumptions: list[str] = Field(
        default_factory=list,
        description="Assumptions or inferences made where documents were incomplete or ambiguous.",
    )
    potential_coverage: list[str] = Field(
        default_factory=list,
        description="Clauses or product defects that appear covered.",
    )
    potential_exclusions: list[str] = Field(
        default_factory=list,
        description="Exclusions (e.g., physical damage, liquid ingress, wear-and-tear, unauthorized repair) that may apply.",
    )
    possible_rejection_reasons: list[str] = Field(
        default_factory=list,
        description="Reasons a company might cite to reject the warranty or refund claim, and how to address them.",
    )
    remedy_options: list[RemedyOption] = Field(
        default_factory=list,
        description="Possible repair, replacement, refund, or escalation options.",
    )


class MissingEvidenceItem(BaseModel):
    item: str = Field(description="Missing document, photo, or detail needed.")
    why_it_matters: str = Field(description="How this evidence strengthens the consumer's case.")
    priority: Literal["High", "Medium", "Low"]
    how_to_obtain: str = Field(description="Practical instruction on how the consumer can get or prepare it.")


class TimelineEvent(BaseModel):
    date: str = Field(description="Date string (YYYY-MM-DD preferred, or descriptive date like 'Day 0 / Unspecified').")
    event_title: str = Field(description="Short title of the milestone.")
    description: str = Field(description="What happened or why the date matters.")
    source: Literal["Confirmed from Document", "User Complaint", "Estimated / Inferred"]
    category: Literal["purchase", "warranty", "complaint", "company_response", "deadline"]


class ActionStep(BaseModel):
    step_number: int
    title: str
    description: str
    timeframe: str = Field(description="Suggested timeframe, e.g., 'Immediate (Day 1-2)', 'Within 7 days'.")
    channel: str = Field(description="Where to act, e.g., 'Seller Support Email', 'National Consumer Helpline (1915)'.")


class EscalationChannel(BaseModel):
    name: str
    channel_type: str
    details: str
    when_to_escalate: str


class GeneratedLetter(BaseModel):
    language: str
    tone: Literal["professional", "polite", "firm"]
    subject_line: str = Field(description="Concise email/letter subject line.")
    formal_letter: str = Field(description="Complete formatted formal consumer complaint letter.")
    email_version: str = Field(description="Ready-to-send email body version.")


class DisputeAnalysisResponse(BaseModel):
    complaint_category: Literal[
        "Defective Product",
        "Warranty Claim Dispute",
        "Rejected Refund",
        "Delayed Delivery",
        "Misleading Advertisement",
        "Poor Customer Service",
        "Billing / Overcharging",
        "Other",
    ]
    severity: Literal["Low", "Medium", "High"]
    complaint_summary: str = Field(description="Clear, concise summary of the consumer dispute in the chosen language.")
    extracted_info: ExtractedProductInfo
    warranty_assessment: WarrantyAssessment
    missing_evidence: list[MissingEvidenceItem]
    timeline: list[TimelineEvent]
    recommended_resolution: str = Field(description="Recommended overall resolution strategy.")
    action_plan: list[ActionStep]
    uncertainty_and_assumptions: list[str] = Field(
        default_factory=list,
        description="Explicit list of gaps, uncertainties, or unverified points.",
    )
    applicable_rights_summary: list[str] = Field(
        default_factory=list,
        description="Relevant Indian consumer protection rights explained in simple language.",
    )
    escalation_channels: list[EscalationChannel]
    complaint_letter: GeneratedLetter
    model_used: str = Field(default="")
    language: str = Field(default="English")
    analyzed_files: list[str] = Field(default_factory=list)
    disclaimer: str = Field(
        default=(
            "Informational guidance only — not professional legal advice. "
            "ConsumerGuard AI cannot guarantee warranty approval, refunds, or compensation."
        )
    )


class LetterRegenerateRequest(BaseModel):
    analysis_context: dict = Field(description="Previous analysis payload or summary details.")
    language: str = Field(default="English")
    tone: Literal["professional", "polite", "firm"] = Field(default="professional")
    consumer_name: str = Field(default="[Your Full Name]")
    consumer_contact: str = Field(default="[Your Phone / Email]")
    consumer_address: str = Field(default="[Your City / Address]")
    desired_outcome: str = Field(default="")


class TranslateDashboardRequest(BaseModel):
    analysis: dict
    target_language: str


class RightsQuestionRequest(BaseModel):
    question: str = Field(min_length=3, max_length=1500)
    language: str = Field(default="English")
    purchase_channel: Literal["online", "offline", "general"] = Field(default="general")


class RightsQuestionResponse(BaseModel):
    answer: str
    key_takeaways: list[str]
    recommended_portals: list[str]
    disclaimer: str = Field(
        default=(
            "Informational guidance grounded in the Consumer Protection Act, 2019 reference. "
            "This is not formal legal advice and does not guarantee case outcomes."
        )
    )
