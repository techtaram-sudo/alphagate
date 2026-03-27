import { RichTextRenderer } from "@/components/admin/ui/RichTextRenderer";
import { Accordion } from "@/components/public/ui/Accordion";
import { Button } from "@/components/public/ui/Button";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function CareersPage() {
  const careers = await prisma.career.findMany({
    where: { deletedAt: null, status: "OPEN" },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Careers"
            title="Join a team that likes clarity, momentum, and well-run delivery"
            description="We look for people who care about thoughtful execution, cross-functional collaboration, and work that holds up after launch."
          />
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="space-y-6">
          {careers.length > 0 ? (
            careers.map((career) => (
              <div key={career.id} className="rounded-[28px] border border-[var(--color-neutral-200)] p-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-[var(--color-neutral-950)]">
                      {career.title}
                    </h2>
                    <p className="mt-3 text-sm uppercase tracking-[0.18em] text-[var(--color-primary-600)]">
                      {career.department} · {career.location}
                    </p>
                    <div className="mt-6 space-y-6">
                      <RichTextRenderer content={career.description} />
                      <RichTextRenderer content={career.requirements} />
                    </div>
                  </div>
                  <Button href="/contact">Apply Now</Button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-[28px] bg-[var(--color-neutral-50)] p-8">
              <h2 className="font-display text-3xl font-semibold text-[var(--color-neutral-950)]">
                No open roles right now
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-neutral-600)]">
                We are still interested in meeting strong operators, builders, and strategists. Reach out if you think your work could improve the AlphaGate delivery model.
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Open Door"
            title="Do not see your role listed?"
            description="We still want to hear from thoughtful people who can raise the quality of delivery, strategy, design, engineering, or growth."
          />
          <div className="mt-10 max-w-3xl">
            <Accordion
              items={[
                {
                  title: "Who should reach out anyway?",
                  content:
                    "People with strong delivery judgment, technical depth, product discipline, growth execution experience, or operational rigor are always worth hearing from.",
                },
                {
                  title: "What should I include?",
                  content:
                    "Share a short introduction, a few examples of shipped work, and the kind of role or challenge where you create the most leverage.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
