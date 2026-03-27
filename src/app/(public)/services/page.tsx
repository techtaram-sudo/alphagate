import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { ServiceCard } from "@/components/public/ui/ServiceCard";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function ServicesPage() {
  const services = await prisma.service.findMany({
    where: { deletedAt: null, status: "PUBLISHED" },
    orderBy: { displayOrder: "asc" },
  });

  return (
    <div className="bg-white">
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Services"
            title="Eight service lines built around real execution"
            description="AlphaGate supports technical delivery, launch systems, digital growth, AI workflows, and the supporting content and product layers around them."
          />
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.shortDescription || "A practical AlphaGate service line shaped around execution-ready delivery."}
              href={`/services/${service.slug}`}
              icon={service.icon}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
