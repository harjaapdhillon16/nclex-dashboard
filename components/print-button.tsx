"use client";

import { useEffect } from "react";
import { Download, Printer } from "lucide-react";

/** Opens the browser print dialog (which also offers "Save as PDF"). */
export function PrintButton({ label = "Print / save as PDF", download = false }: { label?: string; download?: boolean }) {
  const Icon = download ? Download : Printer;
  return (
    <button type="button" onClick={() => window.print()} className="no-print btn btn-secondary btn-sm">
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  );
}

/** Opens the print / "Save as PDF" dialog once the page has rendered (used by the Download buttons). */
export function AutoPrint() {
  useEffect(() => {
    const t = window.setTimeout(() => window.print(), 600);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}
