"""Verified Indian consumer protection reference material (CPA 2019 & official portals)."""

from __future__ import annotations

VERIFIED_CONSUMER_RIGHTS_REFERENCE = """
VERIFIED REFERENCE: CONSUMER PROTECTION IN INDIA (CONSUMER PROTECTION ACT, 2019)

1. Six Core Consumer Rights (Section 2(9), Consumer Protection Act, 2019):
   - Right to Safety: Protection against marketing of goods/services hazardous to life and property.
   - Right to be Informed: Accurate information about quality, quantity, potency, purity, standard, and price of goods or services to protect against unfair trade practices.
   - Right to Choose: Access to a variety of goods and services at competitive prices without coercion.
   - Right to be Heard: Assurance that consumer interests will receive due consideration in appropriate forums and grievance redressal channels.
   - Right to Seek Redressal: Right to seek fair settlement against unfair trade practices, restrictive trade practices, or unscrupulous exploitation.
   - Right to Consumer Education: Right to acquire knowledge and skills to be an informed consumer.

2. Key Statutory Concepts (Informational Overview):
   - Defect (Goods): Any fault, imperfection, or shortcoming in quality, quantity, potency, purity, or standard required by law or contract/claim.
   - Deficiency (Services): Any fault, imperfection, shortcoming, or inadequacy in the quality, nature, and manner of performance required by law or undertaken by contract.
   - Unfair Trade Practice: Deceptive practices including false representation of quality/grade/warranty, misleading advertisements, hidden charges, or refusing refund/replacement contrary to promised terms or statutory obligations.
   - Product Liability (Chapter VI): Responsibility of a product manufacturer, seller, or service provider to compensate for harm caused by a defective product or deficient service, subject to statutory conditions and exceptions.
   - Consumer Protection (E-Commerce) Rules, 2020: E-commerce entities must display seller details, return/refund/exchange/warranty/guarantee terms clearly, appoint a Grievance Officer, acknowledge consumer complaints within 48 hours, and aim to resolve complaints within 1 month from receipt.

3. Official Escalation Channels (India):
   - Level 1 — Company Grievance Officer / Nodal Officer: Always submit a written complaint (email/ticket) referencing order/invoice ID and retain ticket numbers.
   - Level 2 — National Consumer Helpline (NCH / INGRAM):
     * Toll-free helpline: 1915 or 1800-11-4000
     * SMS: 8800001915
     * Official Portal: https://consumerhelpline.gov.in (Department of Consumer Affairs)
   - Level 3 — Consumer Disputes Redressal Commissions (Online Filing):
     * e-Daakhil Portal: https://edaakhil.nic.in
     * e-Jagriti Portal: https://e-jagriti.gov.in
     * Pecuniary Jurisdiction (Consumer Protection Rules, 2021, based on value of goods/services paid as consideration):
       - District Commission: Up to INR 50 lakh
       - State Commission: Above INR 50 lakh and up to INR 2 crore
       - National Commission (NCDRC): Above INR 2 crore
   - Sectoral Regulators (where applicable):
     * Banking / Digital Payments / UPI: RBI Integrated Ombudsman (https://cms.rbi.org.in)
     * Telecom / Broadband: Telecom Service Provider Appellate Authority / TRAI
     * Insurance: IRDAI Bima Bharosa (https://bimabharosa.irdai.gov.in)
     * Food Safety: FSSAI Food Safety Connect

4. Important Boundaries:
   - ConsumerGuard AI provides informational guidance only, NOT legal advice.
   - Outcomes, warranty approvals, refunds, or compensation cannot be guaranteed and depend on evidence, contract terms, and forum adjudication.
   - Consumers generally have 2 years from the date on which the cause of action arises to file a complaint before a Consumer Commission (Section 69, Consumer Protection Act, 2019).
""".strip()

OFFICIAL_PORTALS = [
    {
        "name": "National Consumer Helpline (NCH / INGRAM)",
        "url": "https://consumerhelpline.gov.in",
        "contact": "Toll-free: 1915 or 1800-11-4000 | SMS: 8800001915",
        "purpose": "Pre-litigation grievance registration and mediation with companies across India.",
        "when_to_use": "First official escalation if company customer support ignores or unfairly rejects your complaint.",
    },
    {
        "name": "e-Daakhil Consumer Filing Portal",
        "url": "https://edaakhil.nic.in",
        "contact": "Online filing with District, State & National Consumer Commissions",
        "purpose": "File formal consumer complaints digitally with supporting documents and track case hearings.",
        "when_to_use": "When NCH mediation fails or formal redressal/refund/replacement orders are required.",
    },
    {
        "name": "e-Jagriti Portal",
        "url": "https://e-jagriti.gov.in",
        "contact": "Department of Consumer Affairs Unified Commission Portal",
        "purpose": "Unified digital case filing, fee payment, and virtual hearing tracking for Consumer Commissions.",
        "when_to_use": "Alternative/modernized official portal for filing and managing Consumer Commission cases.",
    },
    {
        "name": "RBI Complaint Management System (CMS)",
        "url": "https://cms.rbi.org.in",
        "contact": "Toll-free: 14448 (RBI Ombudsman)",
        "purpose": "Disputes involving bank chargebacks, failed UPI/card refunds, or payment gateway delays.",
        "when_to_use": "If a merchant fails to process an approved refund or a bank/wallet refuses a valid chargeback.",
    },
]
