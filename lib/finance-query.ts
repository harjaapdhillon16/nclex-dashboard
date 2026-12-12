import "server-only";
import { and, desc, eq, gte, ilike, lte, or, type SQL } from "drizzle-orm";
import { db } from "@/lib/db";
import { coupons, payments, plans, users } from "@/lib/db/schema";

export type FinanceFilter = { status?: string; from?: string; to?: string; q?: string };

export function financeWhere(f: FinanceFilter) {
  const c: SQL[] = [];
  if (f.status && f.status !== "all") c.push(eq(payments.status, f.status));
  if (f.from) c.push(gte(payments.createdAt, new Date(f.from)));
  if (f.to) c.push(lte(payments.createdAt, new Date(`${f.to}T23:59:59`)));
  if (f.q?.trim()) {
    const q = `%${f.q.trim()}%`;
    c.push(or(ilike(users.email, q), ilike(users.name, q), ilike(payments.orderId, q), ilike(payments.paymentId, q), ilike(payments.invoiceNo, q))!);
  }
  return c.length ? and(...c) : undefined;
}

export function financeRows(f: FinanceFilter, limit = 200) {
  return db
    .select({
      p: payments,
      name: users.name,
      email: users.email,
      plan: plans.name,
      coupon: coupons.code,
    })
    .from(payments)
    .leftJoin(users, eq(users.id, payments.userId))
    .leftJoin(plans, eq(plans.id, payments.planId))
    .leftJoin(coupons, eq(coupons.id, payments.couponId))
    .where(financeWhere(f))
    .orderBy(desc(payments.createdAt))
    .limit(limit);
}
