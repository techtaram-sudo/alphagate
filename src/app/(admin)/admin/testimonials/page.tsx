import { redirect } from "next/navigation";
import { MessageSquare, Star } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { truncate } from "@/lib/utils";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const testimonials = await prisma.testimonial.findMany({
    orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
  });

  return (
    <AdminShell
      title="Testimonials"
      breadcrumbs={[{ label: "Testimonials" }]}
      user={session.user}
    >
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Testimonials
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Client proof and trust signals referenced across the funnel.
        </p>
      </div>

      {testimonials.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="No testimonials stored"
          description="Capture client quotes so sales pages and case studies can reuse them later."
        />
      ) : (
        <div className="admin-panel overflow-hidden rounded-[28px]">
          <Table>
            <TableHeader>
              <TableRow className="border-[var(--admin-border-subtle)] hover:bg-transparent">
                <TableHead>Quote</TableHead>
                <TableHead>Author</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Featured</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial) => (
                <TableRow
                  key={testimonial.id}
                  className="border-[var(--admin-border-subtle)] hover:bg-white/5"
                >
                  <TableCell className="max-w-md text-[var(--admin-text-secondary)]">
                    {truncate(testimonial.quote, 96)}
                  </TableCell>
                  <TableCell className="font-medium text-[var(--admin-text)]">
                    {testimonial.authorName}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {testimonial.rating ? `${testimonial.rating}/5` : "—"}
                  </TableCell>
                  <TableCell className="text-[var(--admin-text-secondary)]">
                    {testimonial.isFeatured ? (
                      <span className="inline-flex items-center gap-1 text-amber-200">
                        <Star className="h-4 w-4 fill-current" />
                        Featured
                      </span>
                    ) : (
                      "—"
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </AdminShell>
  );
}
