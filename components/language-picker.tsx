import { Languages } from "lucide-react";
import { LANGUAGES } from "@/lib/languages";

/** Checkboxes for common languages plus a free-text box for any other. Field names: "lang" and "otherLangs". */
export function LanguagePicker({ existing = [], title = "Translate this question", note }: { existing?: string[]; title?: string; note?: string }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Languages className="h-4 w-4 text-accent" />
        <span className="text-sm font-bold">{title}</span>
      </div>
      {note && <p className="text-xs muted">{note}</p>}
      <div className="flex flex-wrap gap-2">
        {LANGUAGES.map((l) => (
          <label key={l.code} className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-semibold has-[:checked]:border-accent has-[:checked]:bg-accent-subtle has-[:checked]:text-accent">
            <input type="checkbox" name="lang" value={l.code} className="h-3.5 w-3.5" />
            {l.name}
            {existing.includes(l.code) && <span className="font-normal opacity-70">(redo)</span>}
          </label>
        ))}
      </div>
      <label className="block space-y-1 text-xs">
        <span className="font-semibold">Other languages</span>
        <input name="otherLangs" placeholder="Type any language, separated by commas, e.g. Gujarati, Vietnamese" className="field text-sm" />
      </label>
    </div>
  );
}
