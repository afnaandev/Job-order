export const CASE_RECEIVED_VIA_OPTIONS = [
  "WhatsApp",
  "Email",
  "DTDL Lab",
  "Other",
] as const;

export type CaseReceivedViaOption = (typeof CASE_RECEIVED_VIA_OPTIONS)[number];

export const APPLIANCE_TYPE_OPTIONS = [
  "Essix Retainer",
  "Fixed / Bonded Retainer",
  "Hawley Retainer",
  "Wraparound Retainer",
  "Splints",
  "Sport Guard",
  "Space Maintainers",
  "Habit-Breaking Appliance",
  "Bite Plates",
  "Lingual Arch / TPA",
  "Expander",
  "Anti-Snoring",
  "Functional Appliance",
  "TAD Supported Devices",
  "Paedo / Pediatric Appliance",
  "Other",
] as const;

export type ApplianceTypeOption = (typeof APPLIANCE_TYPE_OPTIONS)[number];

export const IMPRESSION_TYPE_OPTIONS = [
  "Physical Model",
  "Digital Scan (STL)",
  "Both",
] as const;

export type ImpressionTypeOption = (typeof IMPRESSION_TYPE_OPTIONS)[number];

export const QC_OUTCOME_OPTIONS = [
  "Approved — Ready for Dispatch",
  "Revision Required",
  "Rejected — Remake",
] as const;

export type QcOutcomeOption = (typeof QC_OUTCOME_OPTIONS)[number];

export interface JobOrderData {
  // Section 1 — Case Intake
  dateReceived: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
  clientDoctor: string;
  clinicName: string;
  patientName: string;
  caseId: string;
  caseReceivedVia: CaseReceivedViaOption | "";
  caseReceivedViaOther: string;

  // Section 2 — Appliance & Clinical Instructions
  applianceTypes: ApplianceTypeOption[];
  applianceTypeOther: string;
  impressionType: ImpressionTypeOption | "";
  clinicalInstructions: string;
  deliveryAddress: string;

  // Section 3 — Production [Technician]
  assignedTechnician: string;
  dateStarted: string; // YYYY-MM-DD
  dateCompleted: string; // YYYY-MM-DD
  timeSpentHrs: string;
  qcOutcome: QcOutcomeOption | "";
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function createEmptyJobOrder(defaultDateReceived = ""): JobOrderData {
  return {
    dateReceived: defaultDateReceived,
    dueDate: "",
    clientDoctor: "",
    clinicName: "",
    patientName: "",
    caseId: "",
    caseReceivedVia: "",
    caseReceivedViaOther: "",
    applianceTypes: [],
    applianceTypeOther: "",
    impressionType: "",
    clinicalInstructions: "",
    deliveryAddress: "",
    assignedTechnician: "",
    dateStarted: "",
    dateCompleted: "",
    timeSpentHrs: "",
    qcOutcome: "",
  };
}

export const SAMPLE_JOB_ORDER: JobOrderData = {
  dateReceived: "2026-11-09",
  dueDate: "2026-11-09",
  clientDoctor: "Dr Ellisabeth",
  clinicName: "My Dental Clinic",
  patientName: "Fanny Gjorstrup",
  caseId: "OW0216",
  caseReceivedVia: "",
  caseReceivedViaOther: "",
  applianceTypes: ["Essix Retainer"],
  applianceTypeOther: "",
  impressionType: "Digital Scan (STL)",
  clinicalInstructions: "Lower 2mm essix",
  deliveryAddress: "My Dental Clinic",
  assignedTechnician: "",
  dateStarted: "",
  dateCompleted: "",
  timeSpentHrs: "",
  qcOutcome: "",
};

/** Formats an ISO date (YYYY-MM-DD) as DD-MM-YYYY to match the PDF layout. */
export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parts = isoDate.split("-");
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}-${month}-${year}`;
}
