import { Archive, ArchiveRestore, ArrowDown, ArrowUp, Copy, History } from "lucide-react";
import { listVersions, type CopyKind } from "@/lib/trash";
import { archiveItemAction, duplicateItemAction, moveItemAction } from "@/app/(app)/admin/workflow-actions";
import { restoreVersionAction } from "@/app/(app)/admin/trash-actions";

/**
 * Duplicate / archive / reorder / version history buttons shown under each admin item.
 * Delete stays with each page (it moves the item to the recycle bin).
 */
export async function RowTools({
  kind,
  id,
  status,
  back,
  canAdd = true,
  canEdit = true,
  reorder = false,
}: {
  kind: CopyKind;
  id: number;
  status?: string | null;
  back: string;
  canAdd?: boolean;
  canEdit?: boolean;
  reorder?: boolean;
}) {
  const versions = canEdit ? await listVersions(kind, id) : [];
  const archived = status === "archived";
  const hidden = (
    <>
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="back" value={back} />
    </>
  );
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
      {canAdd && (
        <form action={duplicateItemAction}>
          {hidden}
          <button type="submit" className="btn btn-secondary btn-sm">
            <Copy className="h-3.5 w-3.5" /> Duplicate
          </button>
        </form>
      )}
      {canEdit && (
        <form action={archiveItemAction}>
          {hidden}
          {archived && <input type="hidden" name="restore" value="1" />}
          <button type="submit" className="btn btn-secondary btn-sm">
            {archived ? <ArchiveRestore className="h-3.5 w-3.5" /> : <Archive className="h-3.5 w-3.5" />}
            {archived ? "Unarchive" : "Archive"}
          </button>
        </form>
      )}
      {canEdit && reorder && (
        <>
          {(["up", "down"] as const).map((dir) => (
            <form key={dir} action={moveItemAction}>
              {hidden}
              <input type="hidden" name="dir" value={dir} />
              <button type="submit" className="btn btn-secondary btn-sm" aria-label={`Move ${dir}`}>
                {dir === "up" ? <ArrowUp className="h-3.5 w-3.5" /> : <ArrowDown className="h-3.5 w-3.5" />}
              </button>
            </form>
          ))}
        </>
      )}
      {versions.length > 0 && (
        <details className="w-full">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 text-xs font-semibold text-accent">
            <History className="h-3.5 w-3.5" /> Version history ({versions.length})
          </summary>
          <ul className="mt-2 divide-y divide-border rounded-lg border border-border bg-surface text-xs">
            {versions.map((v) => (
              <li key={v.id} className="flex items-center justify-between gap-2 px-3 py-2">
                <span>
                  <strong>v{v.version}</strong> · {v.createdAt.toLocaleString()} · <span className="muted">{v.note}</span>
                </span>
                <form action={restoreVersionAction}>
                  <input type="hidden" name="versionId" value={v.id} />
                  <input type="hidden" name="kind" value={kind} />
                  <input type="hidden" name="back" value={back} />
                  <button type="submit" className="btn btn-secondary btn-sm">Restore</button>
                </form>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
