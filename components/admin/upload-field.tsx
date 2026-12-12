"use client";

import { useState } from "react";
import { Loader2, Upload } from "lucide-react";

/** A URL input with an "Upload" button that stores the file in the media library and fills in its link. */
export function UploadField({ name, defaultValue, accept, folder, placeholder, label }: { name: string; defaultValue?: string | null; accept: string; folder: string; placeholder?: string; label: string }) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <div>
      <label className="label text-xs">{label}</label>
      <div className="flex gap-2">
        <input name={name} value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} className="field min-w-0 flex-1 font-mono text-xs" />
        <label className="btn btn-secondary btn-sm cursor-pointer">
          {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />} Upload
          <input
            type="file"
            accept={accept}
            className="sr-only"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              setBusy(true);
              setError("");
              const fd = new FormData();
              fd.set("file", f);
              fd.set("folder", folder);
              try {
                const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
                const data = (await res.json()) as { url?: string; error?: string };
                if (!res.ok || !data.url) throw new Error(data.error ?? "Upload failed");
                setValue(data.url);
              } catch (err) {
                setError((err as Error).message);
              } finally {
                setBusy(false);
                e.target.value = "";
              }
            }}
          />
        </label>
      </div>
      {error && <p className="mt-1 text-[11px] text-rose-600">{error}</p>}
    </div>
  );
}
