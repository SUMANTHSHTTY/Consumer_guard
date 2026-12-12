import React, { createContext, useContext, useState } from "react";

export const SUPPORTED_LANGUAGES = [
  "English",
  "Hindi",
  "Kannada",
  "Tamil",
  "Telugu",
  "Malayalam",
];

export const INITIAL_FORM = {
  complaintText: "",
  purchaseChannel: "online",
  productHint: "",
  companyHint: "",
  purchaseDateHint: "",
  orderIdHint: "",
  desiredOutcome: "",
  consumerName: "",
  consumerContact: "",
  consumerAddress: "",
  language: "English",
  tone: "professional",
};

const DisputeContext = createContext(null);

export function DisputeProvider({ children }) {
  const [complaintForm, setComplaintForm] = useState(INITIAL_FORM);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [checkedEvidence, setCheckedEvidence] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const updateFormField = (field, value) => {
    setComplaintForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleEvidenceItem = (idx) => {
    setCheckedEvidence((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const loadSampleComplaint = () => {
    setComplaintForm((prev) => ({
      ...prev,
      purchaseChannel: "online",
      productHint: "AeroBook Pro 14 Laptop",
      companyHint: "AeroTech India Ltd. / ShopSphere India",
      purchaseDateHint: "2026-06-15",
      orderIdHint: "INV-SS-2026-88412",
      desiredOutcome: "Free warranty display replacement or full refund of INR 64,900",
      complaintText:
        "I purchased an AeroTech AeroBook Pro 14 laptop online via ShopSphere India on 2026-06-15 for INR 64,900 with a 1-year onsite manufacturer warranty. On 2026-10-17, the display started flickering and went completely black despite zero physical or liquid damage. When I visited the authorized service center on 2026-10-21, the technician verbally rejected my warranty claim calling it physical damage, refused to issue a written job sheet, and demanded INR 18,500 for repair.",
    }));
  };

  const loadSampleEvidenceFiles = () => {
    const sampleInvoice = new File(
      [
        `TAX INVOICE / RETAIL RECEIPT (SAMPLE)
Seller: NovaMart Electronics Pvt. Ltd. (Online Marketplace: ShopSphere India)
Invoice Number: INV-SS-2026-88412
Order ID: ORD-9920145
Invoice Date: 2026-06-15
Item: AeroTech AeroBook Pro 14 Laptop (16GB RAM / 512GB SSD)
Serial Number: ATBP14-2026-004918
Total Amount Paid: INR 64,900.00
Warranty Note: 1-Year Standard Manufacturer Onsite Warranty by AeroTech India Ltd.`,
      ],
      "sample_invoice_laptop.txt",
      { type: "text/plain" }
    );

    const sampleWarranty = new File(
      [
        `AEROTECH INDIA LTD. - STANDARD HARDWARE WARRANTY TERMS (SAMPLE)
Warranty Period: 12 months from original retail purchase date on valid GST invoice.
Covered: Manufacturing defects in motherboard, display panel, keyboard, battery (6 months), SSD.
Exclusions: Physical cracks, impact damage, liquid ingress, unauthorized repairs.
Claim Requirements: GST invoice, serial number, and written rejection memo if claim is declined.`,
      ],
      "sample_warranty_policy.txt",
      { type: "text/plain" }
    );

    const sampleChat = new File(
      [
        `CUSTOMER SUPPORT CHAT TRANSCRIPT (SAMPLE)
[2026-10-18] Customer: Display started flickering and went black. Invoice INV-SS-2026-88412.
[2026-10-18] Support Agent (Ticket #AT-77410): Visit Indiranagar Authorized Service Center.
[2026-10-21] Customer: Technician refused warranty claiming physical damage with no crack/liquid, and refused written job sheet.
[2026-10-22] Support Agent: Display replacement chargeable at INR 18,500. Ticket closed.`,
      ],
      "sample_support_chat.txt",
      { type: "text/plain" }
    );

    setUploadedFiles([sampleInvoice, sampleWarranty, sampleChat]);
  };

  const resetCase = () => {
    setComplaintForm(INITIAL_FORM);
    setUploadedFiles([]);
    setAnalysisResult(null);
    setCheckedEvidence({});
    setAnalysisError("");
  };

  return (
    <DisputeContext.Provider
      value={{
        complaintForm,
        setComplaintForm,
        updateFormField,
        uploadedFiles,
        setUploadedFiles,
        analysisResult,
        setAnalysisResult,
        checkedEvidence,
        toggleEvidenceItem,
        isAnalyzing,
        setIsAnalyzing,
        analysisError,
        setAnalysisError,
        loadSampleComplaint,
        loadSampleEvidenceFiles,
        resetCase,
      }}
    >
      {children}
    </DisputeContext.Provider>
  );
}

export function useDispute() {
  const ctx = useContext(DisputeContext);
  if (!ctx) throw new Error("useDispute must be used inside DisputeProvider");
  return ctx;
}
