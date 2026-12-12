import Link from "next/link";
import { can, requirePermission } from "@/lib/permissions";
import { ArrowLeft } from "lucide-react";
import { QuestionEditor } from "../question-editor";
import { loadEditorData } from "../_data";

export const metadata = { title: "New question · Admin" };

export default async function NewQuestionPage() {
  const staff = await requirePermission("questions", "view");
  const { allExams, taxonomies, figureKeys } = await loadEditorData();

  return (
    <div className="space-y-5">
      <header className="space-y-1">
        <Link href="/admin/questions" className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Questions
        </Link>
        <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Write a question</h1>
        <p className="max-w-2xl text-sm muted">
          Add a question, answers, explanations, a clinical image and teaching notes. Choose a status at the bottom of the
          placement panel; drafts stay hidden from learners until published.
        </p>
      </header>
      <QuestionEditor
        examOptions={allExams}
        taxonomies={taxonomies}
        figureKeys={figureKeys}
        canPublish={await can(staff, "questions", "publish")}
      />
    </div>
  );
}
