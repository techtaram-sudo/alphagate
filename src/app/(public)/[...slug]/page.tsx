import { notFound } from "next/navigation";

import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string[] }>;
};

export default async function CmsCatchAllPage({ params }: PageProps) {
  const { slug } = await params;
  const path = `/${slug.join("/")}`;

  const page = await prisma.page.findFirst({
    where: { path, status: "PUBLISHED", deletedAt: null },
  });

  if (!page) {
    notFound();
  }

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Page"
            title={page.title}
            description={page.excerpt || "Content managed from the AlphaGate CMS."}
          />
        </div>
      </section>
      <section className="container-shell py-20">
        <RichTextRenderer content={page.content} className="mx-auto max-w-4xl" />
      </section>
    </div>
  );
}
