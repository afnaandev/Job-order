"use client";

import * as React from "react";
import {
  Download,
  FileText,
  Printer,
  RotateCcw,
  Sparkles,
  Loader2,
} from "lucide-react";
import {
  SAMPLE_JOB_ORDER,
  createEmptyJobOrder,
  getTodayIsoDate,
  type JobOrderData,
} from "@/types/job-order";
import { JobOrderForm } from "@/components/JobOrderForm";
import { JobOrderPreview } from "@/components/JobOrderPreview";
import { downloadJobOrderPdf } from "@/lib/pdf";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export default function HomePage() {
  const [data, setData] = React.useState<JobOrderData>(() =>
    createEmptyJobOrder()
  );
  const [mobileTab, setMobileTab] = React.useState<"form" | "preview">("form");
  const [isExporting, setIsExporting] = React.useState(false);
  const sheetRef = React.useRef<HTMLDivElement | null>(null);

  const handleDownloadPdf = async () => {
    if (!sheetRef.current || isExporting) return;
    setIsExporting(true);
    try {
      const safeCase = (data.caseId || "Draft")
        .trim()
        .replace(/[^a-zA-Z0-9_-]+/g, "_");
      const safePatient = data.patientName
        .trim()
        .replace(/[^a-zA-Z0-9_-]+/g, "_");
      const filename = safePatient
        ? `OrthoWerk_JobOrder_${safeCase}_${safePatient}.pdf`
        : `OrthoWerk_JobOrder_${safeCase}.pdf`;

      await downloadJobOrderPdf(sheetRef.current, filename);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-100/80">
      {/* Top Action Bar */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/orthowerk-logo.png"
              alt="OrthoWerk"
              className="h-7 w-auto object-contain"
            />
            <div className="hidden h-5 w-px bg-slate-200 sm:block" />
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold text-[#1B3A6B]">
                Laboratory Job Order Generator
              </h1>
              <p className="text-xs text-slate-500">
                Single-page Internal Work Order &amp; Quality Record
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setData(SAMPLE_JOB_ORDER)}
              className="gap-1.5"
            >
              <Sparkles className="size-3.5 text-[#2E6DB4]" />
              <span className="hidden sm:inline">Load Sample</span>
              <span className="sm:hidden">Sample</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setData(createEmptyJobOrder(getTodayIsoDate()))}
              className="gap-1.5"
            >
              <RotateCcw className="size-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handlePrint}
              className="gap-1.5"
            >
              <Printer className="size-3.5" />
              <span className="hidden md:inline">Print / Save PDF</span>
              <span className="md:hidden">Print</span>
            </Button>

            <Button
              type="button"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={isExporting}
              className="gap-1.5 bg-[#1B3A6B] text-white hover:bg-[#152e56]"
            >
              {isExporting ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Download className="size-3.5" />
              )}
              <span>{isExporting ? "Generating..." : "Download PDF"}</span>
            </Button>
          </div>
        </div>

        {/* Mobile/Tablet View Switcher */}
        <div className="border-t border-slate-100 px-4 py-2 lg:hidden">
          <Tabs
            value={mobileTab}
            onValueChange={(val) => setMobileTab(val as "form" | "preview")}
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="form" className="gap-1.5">
                <FileText className="size-3.5" />
                Enter Details
              </TabsTrigger>
              <TabsTrigger value="preview" className="gap-1.5">
                <Printer className="size-3.5" />
                PDF Preview
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Form Column */}
          <section
            className={cn(
              "no-print lg:col-span-5",
              mobileTab !== "form" && "hidden lg:block"
            )}
          >
            <JobOrderForm data={data} onChange={setData} />
          </section>

          {/* Live A4 Preview Column (kept mounted for instant PDF & print) */}
          <section
            className={cn(
              "print-only-container lg:sticky lg:top-20 lg:col-span-7",
              mobileTab !== "preview" && "hidden lg:block"
            )}
          >
            <div className="no-print mb-2.5 flex items-center justify-between px-1">
              <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Live A4 Job Order Preview (Page 1 Only)
              </span>
              <span className="text-xs text-slate-400">
                Updates automatically as you type
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-200/70 p-3 shadow-inner sm:p-5 print:border-none print:bg-transparent print:p-0 print:shadow-none">
              <div className="mx-auto w-full max-w-[794px] bg-white shadow-md print:shadow-none">
                <JobOrderPreview data={data} sheetRef={sheetRef} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
