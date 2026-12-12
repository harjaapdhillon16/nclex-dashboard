import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { payments, plans, users } from "@/lib/db/schema";
import { requireUser } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { getBillingConfig } from "@/lib/billing";
import { Invoice } from "@/components/billing/invoice";
import { PrintButton } from "@/components/print-button";

export const metadata = { title: "Invoice" };

export default async function InvoicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const viewer = await requireUser();
  const [p] = await db.select().from(payments).where(eq(payments.id, Number(id))).limit(1);
  if (!p || !p.invoiceNo) notFound();
  if (p.userId !== viewer.id && !(await can(viewer, "finance", "view"))) notFound();
  const [[plan], [owner], cfg] = await Promise.all([
    p.planId ? db.select().from(plans).where(eq(plans.id, p.planId)).limit(1) : Promise.resolve([null]),
    db.select({ name: users.name, email: users.email }).from(users).where(eq(users.id, p.userId)).limit(1),
    getBillingConfig(),
  ]);
  return (
    <div className="space-y-4">
      <div className="no-print flex justify-end">
        <PrintButton download />
      </div>
      <Invoice p={p} plan={plan ?? null} user={owner ?? { name: "", email: "" }} cfg={cfg} />
    </div>
  );
}
