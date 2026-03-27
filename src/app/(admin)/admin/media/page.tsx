import Image from "next/image";
import { redirect } from "next/navigation";
import { ImageIcon } from "lucide-react";

import { AdminShell } from "@/components/admin/layout/AdminShell";
import { EmptyState } from "@/components/admin/ui/EmptyState";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { formatBytes, formatDate } from "@/lib/utils";

export const metadata = { title: "Media Library" };

export default async function MediaPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const mediaItems = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <AdminShell
      title="Media Library"
      breadcrumbs={[{ label: "Media Library" }]}
      user={session.user}
    >
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--admin-text)]">
          Media Library
        </h1>
        <p className="mt-1 text-sm text-[var(--admin-text-secondary)]">
          Uploaded files available for posts, case studies, services, and bios.
        </p>
      </div>

      {mediaItems.length === 0 ? (
        <EmptyState
          icon={ImageIcon}
          title="No media uploaded"
          description="Upload images from any editor to start building the shared asset library."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {mediaItems.map((item) => (
            <div
              key={item.id}
              className="group admin-panel overflow-hidden rounded-[28px]"
            >
              <div className="relative">
                <Image
                  src={item.url}
                  alt={item.alt || item.filename}
                  width={1200}
                  height={900}
                  sizes="(min-width: 1280px) 20vw, (min-width: 640px) 40vw, 100vw"
                  className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(2,6,23,0.84)] to-transparent p-4 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {item.alt || item.title || item.filename}
                </div>
              </div>
              <div className="space-y-1 px-4 py-4">
                <p className="truncate text-sm font-medium text-[var(--admin-text)]">
                  {item.title || item.filename}
                </p>
                <p className="truncate text-xs text-[var(--admin-text-secondary)]">
                  {item.alt || item.filename}
                </p>
                <p className="text-xs text-[var(--admin-text-muted)]">
                  {formatBytes(item.size)} • {formatDate(item.createdAt)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
