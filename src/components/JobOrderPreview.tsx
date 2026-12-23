"use client";

import * as React from "react";
import { Inbox, Wrench } from "lucide-react";
import {
  APPLIANCE_TYPE_OPTIONS,
  CASE_RECEIVED_VIA_OPTIONS,
  IMPRESSION_TYPE_OPTIONS,
  QC_OUTCOME_OPTIONS,
  formatDisplayDate,
  type JobOrderData,
  type QcOutcomeOption,
} from "@/types/job-order";

interface JobOrderPreviewProps {
  data: JobOrderData;
  sheetRef?: React.RefObject<HTMLDivElement | null>;
}

function CheckboxGlyph({
  checked,
  color = "#C00000",
}: {
  checked: boolean;
  color?: string;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "10px",
        height: "10px",
        border: `1.2px solid ${checked ? color : "#555555"}`,
        backgroundColor: checked ? color : "#ffffff",
        borderRadius: "1.5px",
        marginRight: "5px",
        flexShrink: 0,
        verticalAlign: "middle",
      }}
    >
      {checked && (
        <svg
          viewBox="0 0 12 12"
          width="8"
          height="8"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="2.2 6.4 4.9 9.1 9.8 3.2" />
        </svg>
      )}
    </span>
  );
}

function ToothIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="14"
      height="14"
      fill="none"
      stroke="#ffffff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M7 3C4.8 3 3.5 4.8 3.5 7.2c0 2.5 1.1 4.4 1.6 6.8.5 2.4.8 6 2.4 6 1.2 0 1.7-2.2 2.4-4 .4-1 .9-1.5 2.1-1.5s1.7.5 2.1 1.5c.7 1.8 1.2 4 2.4 4 1.6 0 1.9-3.6 2.4-6 .5-2.4 1.6-4.3 1.6-6.8C20.5 4.8 19.2 3 17 3c-1.8 0-3 .9-5 .9S8.8 3 7 3Z" />
    </svg>
  );
}

function SectionBanner({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "#1B3A6B",
        color: "#FFFFFF",
        padding: "6px 12px",
        display: "flex",
        alignItems: "center",
        gap: "8px",
        fontSize: "12px",
        fontWeight: 700,
        letterSpacing: "0.04em",
        marginTop: "14px",
        marginBottom: "10px",
      }}
    >
      {icon}
      <span>{title}</span>
    </div>
  );
}

const QC_COLOR_MAP: Record<QcOutcomeOption, string> = {
  "Approved — Ready for Dispatch": "#1A7A4A",
  "Revision Required": "#B8860B",
  "Rejected — Remake": "#C0392B",
};

const borderStyle = "1px solid #C5CEDB";

const labelCellStyle: React.CSSProperties = {
  backgroundColor: "#F2F4F8",
  color: "#1B3A6B",
  fontWeight: 700,
  fontSize: "11px",
  padding: "7px 10px",
  border: borderStyle,
  verticalAlign: "middle",
  lineHeight: 1.3,
};

const valueCellStyle: React.CSSProperties = {
  backgroundColor: "#FFFFFF",
  color: "#111827",
  fontSize: "11px",
  padding: "7px 10px",
  border: borderStyle,
  verticalAlign: "middle",
  lineHeight: 1.35,
};

export function JobOrderPreview({ data, sheetRef }: JobOrderPreviewProps) {
  return (
    <div
      ref={sheetRef}
      id="job-order-sheet"
      style={{
        width: "100%",
        maxWidth: "794px",
        backgroundColor: "#FFFFFF",
        color: "#333333",
        fontFamily: "Arial, Helvetica, sans-serif",
        padding: "28px 34px",
        boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "16px",
          paddingBottom: "12px",
          borderBottom: "1.5px solid #2E6DB4",
          marginBottom: "6px",
        }}
      >
        <div style={{ flexShrink: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/orthowerk-logo.png"
            alt="OrthoWerk Logo"
            style={{
              height: "40px",
              width: "auto",
              display: "block",
              objectFit: "contain",
            }}
          />
        </div>

        <div style={{ textAlign: "center", flex: 1 }}>
          <div
            style={{
              color: "#1B3A6B",
              fontSize: "17px",
              fontWeight: 800,
              letterSpacing: "0.02em",
              lineHeight: 1.2,
            }}
          >
            LABORATORY JOB ORDER
          </div>
          <div
            style={{
              color: "#2E6DB4",
              fontSize: "10.5px",
              fontWeight: 500,
              marginTop: "2px",
            }}
          >
            Internal Work Order &amp; Quality Record
          </div>
        </div>
      </div>

      {/* SECTION 1 — CASE INTAKE */}
      <SectionBanner
        icon={<Inbox size={14} color="#FFFFFF" strokeWidth={2.2} />}
        title="SECTION 1 — CASE INTAKE"
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <colgroup>
          <col style={{ width: "17%" }} />
          <col style={{ width: "33%" }} />
          <col style={{ width: "17%" }} />
          <col style={{ width: "33%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>Date Received</td>
            <td style={valueCellStyle}>
              {formatDisplayDate(data.dateReceived)}
            </td>
            <td style={labelCellStyle}>Due Date</td>
            <td style={valueCellStyle}>{formatDisplayDate(data.dueDate)}</td>
          </tr>
          <tr>
            <td style={labelCellStyle}>Client / Doctor</td>
            <td style={valueCellStyle}>{data.clientDoctor}</td>
            <td style={labelCellStyle}>Clinic Name</td>
            <td style={valueCellStyle}>{data.clinicName}</td>
          </tr>
          <tr>
            <td style={labelCellStyle}>Patient Name</td>
            <td style={valueCellStyle}>{data.patientName}</td>
            <td style={labelCellStyle}>Case ID</td>
            <td style={{ ...valueCellStyle, fontWeight: 700 }}>{data.caseId}</td>
          </tr>
        </tbody>
      </table>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          marginTop: "10px",
        }}
      >
        <colgroup>
          <col style={{ width: "22%" }} />
          <col style={{ width: "78%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>Case Received Via</td>
            <td style={valueCellStyle}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {CASE_RECEIVED_VIA_OPTIONS.map((opt) => {
                  const isSelected = data.caseReceivedVia === opt;
                  return (
                    <span
                      key={opt}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: isSelected ? "#C00000" : "#111827",
                        fontWeight: isSelected ? 700 : 400,
                      }}
                    >
                      <CheckboxGlyph checked={isSelected} />
                      <span>
                        {opt === "Other"
                          ? `Other:${
                              isSelected && data.caseReceivedViaOther.trim()
                                ? ` ${data.caseReceivedViaOther}`
                                : ""
                            }`
                          : opt}
                      </span>
                    </span>
                  );
                })}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* SECTION 2 — APPLIANCE & CLINICAL INSTRUCTIONS */}
      <SectionBanner
        icon={<ToothIcon />}
        title="SECTION 2 — APPLIANCE & CLINICAL INSTRUCTIONS"
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <colgroup>
          <col style={{ width: "22%" }} />
          <col style={{ width: "78%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>Appliance Type</td>
            <td style={{ ...valueCellStyle, padding: "10px 12px" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  columnGap: "14px",
                  rowGap: "5px",
                  alignItems: "center",
                }}
              >
                {APPLIANCE_TYPE_OPTIONS.map((opt) => {
                  const isSelected = data.applianceTypes.includes(opt);
                  return (
                    <span
                      key={opt}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: isSelected ? "#C00000" : "#111827",
                        fontWeight: isSelected ? 600 : 400,
                        fontSize: "10.5px",
                      }}
                    >
                      <CheckboxGlyph checked={isSelected} />
                      <span>
                        {opt === "Other"
                          ? `Other:${
                              isSelected && data.applianceTypeOther.trim()
                                ? ` ${data.applianceTypeOther}`
                                : ""
                            }`
                          : opt}
                      </span>
                    </span>
                  );
                })}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          marginTop: "10px",
        }}
      >
        <colgroup>
          <col style={{ width: "22%" }} />
          <col style={{ width: "78%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>Impression Type</td>
            <td style={valueCellStyle}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "18px",
                }}
              >
                {IMPRESSION_TYPE_OPTIONS.map((opt) => {
                  const isSelected = data.impressionType === opt;
                  return (
                    <span
                      key={opt}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: isSelected ? "#C00000" : "#111827",
                        fontWeight: isSelected ? 600 : 400,
                      }}
                    >
                      <CheckboxGlyph checked={isSelected} />
                      <span>{opt}</span>
                    </span>
                  );
                })}
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
        }}
      >
        <tbody>
          <tr>
            <td style={labelCellStyle}>
              Clinical Instructions / Doctor&apos;s Notes:
            </td>
          </tr>
          <tr>
            <td
              style={{
                ...valueCellStyle,
                fontWeight: 700,
                minHeight: "34px",
                height: "34px",
                whiteSpace: "pre-wrap",
              }}
            >
              {data.clinicalInstructions || "\u00A0"}
            </td>
          </tr>
        </tbody>
      </table>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "10px",
        }}
      >
        <tbody>
          <tr>
            <td style={labelCellStyle}>Delivery Address</td>
          </tr>
          <tr>
            <td
              style={{
                ...valueCellStyle,
                minHeight: "32px",
                height: "32px",
                whiteSpace: "pre-wrap",
              }}
            >
              {data.deliveryAddress || "\u00A0"}
            </td>
          </tr>
        </tbody>
      </table>

      {/* SECTION 3 — PRODUCTION [Technician] */}
      <SectionBanner
        icon={<Wrench size={14} color="#FFFFFF" strokeWidth={2.2} />}
        title="SECTION 3 — PRODUCTION  [Technician]"
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
        }}
      >
        <colgroup>
          <col style={{ width: "18%" }} />
          <col style={{ width: "32%" }} />
          <col style={{ width: "18%" }} />
          <col style={{ width: "32%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>Assigned Technician</td>
            <td style={valueCellStyle}>{data.assignedTechnician}</td>
            <td style={labelCellStyle}>Date Started</td>
            <td style={valueCellStyle}>
              {formatDisplayDate(data.dateStarted)}
            </td>
          </tr>
          <tr>
            <td style={labelCellStyle}>Date Completed</td>
            <td style={valueCellStyle}>
              {formatDisplayDate(data.dateCompleted)}
            </td>
            <td style={labelCellStyle}>Time Spent (hrs)</td>
            <td style={valueCellStyle}>{data.timeSpentHrs}</td>
          </tr>
        </tbody>
      </table>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          tableLayout: "fixed",
          marginTop: "10px",
        }}
      >
        <colgroup>
          <col style={{ width: "22%" }} />
          <col style={{ width: "78%" }} />
        </colgroup>
        <tbody>
          <tr>
            <td style={labelCellStyle}>QC Outcome</td>
            <td style={valueCellStyle}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                {QC_OUTCOME_OPTIONS.map((opt) => {
                  const isSelected = data.qcOutcome === opt;
                  const optColor = QC_COLOR_MAP[opt];
                  return (
                    <span
                      key={opt}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        color: optColor,
                        fontWeight: 700,
                        fontSize: "10.5px",
                      }}
                    >
                      <CheckboxGlyph checked={isSelected} color={optColor} />
                      <span>{opt}</span>
                    </span>
                  );
                })}
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
