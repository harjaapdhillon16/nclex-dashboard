import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Trash2 } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { QuestionEditor } from "../question-editor";
import { loadEditorData } from "../_data";
import { deleteQuestionAction } from "../../actions";

export const metadata = { title: "Edit question · Admin" };

export default async function EditQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const questionId = Number(id);
  if (!Number.isFinite(questionId)) notFound();
  const staff = await requireUser(["admin", "reviewer", "instructor"]);
  const { allExams, taxonomies, figureKeys, question } = await loadEditorData(questionId);
  if (!question) notFound();

  return (
    <div className="space-y-5">
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <Link href="/admin/questions" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" /> Questions
          </Link>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Edit question</h1>
          <p className="text-sm muted">
            <span className="font-mono font-bold text-accent">{question.code}</span> · {question.status.replace(/_/g, " ")} ·
            changes go live immediately for published items.
          </p>
        </div>
        {staff.role === "admin" && (
          <form action={deleteQuestionAction}>
            <input type="hidden" name="questionId" value={question.id} />
            <button type="submit" className="btn btn-secondary btn-sm text-rose-600">
              <Trash2 className="h-3.5 w-3.5" /> Delete question
            </button>
          </form>
        )}
      </header>
      <QuestionEditor
        examOptions={allExams}
        question={question}
        taxonomies={taxonomies}
        figureKeys={figureKeys}
        canPublish={staff.role === "admin"}
      />
    </div>
  );
}
