"use client";

import * as React from "react";
import { Inbox, Stethoscope, Wrench, CopyCheck } from "lucide-react";
import {
  CASE_RECEIVED_VIA_OPTIONS,
  IMPRESSION_TYPE_OPTIONS,
  QC_OUTCOME_OPTIONS,
  getTodayIsoDate,
  type CaseReceivedViaOption,
  type ImpressionTypeOption,
  type JobOrderData,
  type QcOutcomeOption,
} from "@/types/job-order";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ApplianceMultiSelect } from "@/components/ApplianceMultiSelect";

interface JobOrderFormProps {
  data: JobOrderData;
  onChange: (next: JobOrderData) => void;
}

const NONE_VALUE = "__none__";

export function JobOrderForm({ data, onChange }: JobOrderFormProps) {
  const update = <K extends keyof JobOrderData>(
    key: K,
    value: JobOrderData[K]
  ) => {
    onChange({ ...data, [key]: value });
  };

  return (
    <div className="space-y-5">
      {/* SECTION 1 — CASE INTAKE */}
      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <CardHeader className="bg-[#1B3A6B] py-3 text-white">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
            <Inbox className="size-4" />
            Section 1 — Case Intake
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="dateReceived">Date Received</Label>
              <Button
                type="button"
                variant="ghost"
                size="xs"
                className="h-5 px-1.5 text-xs text-[#2E6DB4] hover:text-[#1B3A6B]"
                onClick={() => update("dateReceived", getTodayIsoDate())}
              >
                Today
              </Button>
            </div>
            <Input
              id="dateReceived"
              type="date"
              value={data.dateReceived}
              onChange={(e) => update("dateReceived", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dueDate">Due Date</Label>
            <Input
              id="dueDate"
              type="date"
              value={data.dueDate}
              onChange={(e) => update("dueDate", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="clientDoctor">Client / Doctor</Label>
            <Input
              id="clientDoctor"
              placeholder="e.g. Dr Ellisabeth"
              value={data.clientDoctor}
              onChange={(e) => update("clientDoctor", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="clinicName">Clinic Name</Label>
            <Input
              id="clinicName"
              placeholder="e.g. My Dental Clinic"
              value={data.clinicName}
              onChange={(e) => update("clinicName", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="patientName">Patient Name</Label>
            <Input
              id="patientName"
              placeholder="e.g. Fanny Gjorstrup"
              value={data.patientName}
              onChange={(e) => update("patientName", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="caseId">Case ID</Label>
            <Input
              id="caseId"
              placeholder="e.g. OW0216"
              value={data.caseId}
              onChange={(e) => update("caseId", e.target.value)}
              className="font-mono font-semibold"
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="caseReceivedVia">Case Received Via</Label>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Select
                value={data.caseReceivedVia || NONE_VALUE}
                onValueChange={(val) =>
                  update(
                    "caseReceivedVia",
                    !val || val === NONE_VALUE
                      ? ""
                      : (val as CaseReceivedViaOption)
                  )
                }
              >
                <SelectTrigger id="caseReceivedVia" className="w-full">
                  <SelectValue placeholder="Select channel..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={NONE_VALUE}>
                    Not specified (leave unchecked)
                  </SelectItem>
                  {CASE_RECEIVED_VIA_OPTIONS.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {data.caseReceivedVia === "Other" && (
                <Input
                  placeholder="Specify channel (e.g. Courier, Portal)..."
                  value={data.caseReceivedViaOther}
                  onChange={(e) =>
                    update("caseReceivedViaOther", e.target.value)
                  }
                />
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SECTION 2 — APPLIANCE & CLINICAL INSTRUCTIONS */}
      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <CardHeader className="bg-[#1B3A6B] py-3 text-white">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
            <Stethoscope className="size-4" />
            Section 2 — Appliance & Clinical Instructions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-5">
          <div className="space-y-1.5">
            <Label>Appliance Type</Label>
            <ApplianceMultiSelect
              value={data.applianceTypes}
              onChange={(next) => update("applianceTypes", next)}
            />
            {data.applianceTypes.includes("Other") && (
              <Input
                className="mt-2"
                placeholder="Specify other appliance type..."
                value={data.applianceTypeOther}
                onChange={(e) => update("applianceTypeOther", e.target.value)}
              />
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="impressionType">Impression Type</Label>
            <Select
              value={data.impressionType || NONE_VALUE}
              onValueChange={(val) =>
                update(
                  "impressionType",
                  !val || val === NONE_VALUE
                    ? ""
                    : (val as ImpressionTypeOption)
                )
              }
            >
              <SelectTrigger id="impressionType" className="w-full">
                <SelectValue placeholder="Select impression type..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE_VALUE}>
                  Not specified (leave unchecked)
                </SelectItem>
                {IMPRESSION_TYPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="clinicalInstructions">
              Clinical Instructions / Doctor&apos;s Notes
            </Label>
            <Textarea
              id="clinicalInstructions"
              rows={3}
              placeholder="e.g. Lower 2mm essix"
              value={data.clinicalInstructions}
              onChange={(e) => update("clinicalInstructions", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <Label htmlFor="deliveryAddress">Delivery Address</Label>
              {data.clinicName.trim() && (
                <Button
                  type="button"
                  variant="ghost"
                  size="xs"
                  className="h-6 gap-1 text-xs text-[#2E6DB4] hover:text-[#1B3A6B]"
                  onClick={() => update("deliveryAddress", data.clinicName)}
                >
                  <CopyCheck className="size-3" />
                  Use Clinic Name
                </Button>
              )}
            </div>
            <Textarea
              id="deliveryAddress"
              rows={2}
              placeholder="e.g. My Dental Clinic"
              value={data.deliveryAddress}
              onChange={(e) => update("deliveryAddress", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* SECTION 3 — PRODUCTION [TECHNICIAN] */}
      <Card className="overflow-hidden border-slate-200 shadow-sm">
        <CardHeader className="bg-[#1B3A6B] py-3 text-white">
          <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase">
            <Wrench className="size-4" />
            Section 3 — Production [Technician]
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-4 pt-5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="assignedTechnician">Assigned Technician</Label>
            <Input
              id="assignedTechnician"
              placeholder="Leave blank or enter technician name"
              value={data.assignedTechnician}
              onChange={(e) => update("assignedTechnician", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dateStarted">Date Started</Label>
            <Input
              id="dateStarted"
              type="date"
              value={data.dateStarted}
              onChange={(e) => update("dateStarted", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="dateCompleted">Date Completed</Label>
            <Input
              id="dateCompleted"
              type="date"
              value={data.dateCompleted}
              onChange={(e) => update("dateCompleted", e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="timeSpentHrs">Time Spent (hrs)</Label>
            <Input
              id="timeSpentHrs"
              type="number"
              min="0"
              step="0.25"
              placeholder="e.g. 1.5"
              value={data.timeSpentHrs}
              onChange={(e) => update("timeSpentHrs", e.target.value)}
            />
          </div>

          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="qcOutcome">QC Outcome</Label>
            <Select
              value={data.qcOutcome || NONE_VALUE}
              onValueChange={(val) =>
                update(
                  "qcOutcome",
                  !val || val === NONE_VALUE ? "" : (val as QcOutcomeOption)
                )
              }
            >
              <SelectTrigger id="qcOutcome" className="w-full">
                <SelectValue placeholder="Pending / Leave blank..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={NONE_VALUE}>
                  Pending / Leave blank
                </SelectItem>
                {QC_OUTCOME_OPTIONS.map((opt) => (
                  <SelectItem key={opt} value={opt}>
                    {opt}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
