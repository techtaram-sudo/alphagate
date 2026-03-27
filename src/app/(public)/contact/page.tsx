import { Accordion } from "@/components/public/ui/Accordion";
import { ContactForm } from "@/components/public/ui/ContactForm";
import { SectionHeading } from "@/components/public/ui/SectionHeading";
import { JsonLd } from "@/components/shared/JsonLd";
import { localBusinessSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export default function ContactPage() {
  return (
    <div className="bg-white">
      <JsonLd data={localBusinessSchema()} />
      <section className="bg-[var(--color-neutral-50)]">
        <div className="container-shell py-20">
          <SectionHeading
            label="Contact"
            title="Bring the roadmap. We will help shape the next move."
            description="Tell us what is changing, what is blocked, and what the team needs to launch or improve. We will reply with a practical next step."
          />
        </div>
      </section>
      <section className="container-shell py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.46fr)]">
          <ContactForm />
          <div className="space-y-6">
            <div className="rounded-[32px] bg-[var(--color-neutral-950)] p-8 text-white">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--color-accent-400)]">
                Contact Details
              </p>
              <div className="mt-6 space-y-5 text-sm leading-7 text-[var(--color-neutral-300)]">
                <p>{siteConfig.email}</p>
                <p>{siteConfig.phone}</p>
                {siteConfig.offices.map((office) => (
                  <div key={office.label}>
                    <p className="font-semibold text-white">{office.label}</p>
                    <p>{office.address}</p>
                  </div>
                ))}
              </div>
            </div>
            <Accordion
              items={[
                {
                  title: "What happens after I submit?",
                  content:
                    "We review the inquiry, align on fit, and reply with a practical next step, usually within one business day.",
                },
                {
                  title: "Can AlphaGate handle both strategy and execution?",
                  content:
                    "Yes. Many engagements begin with scoping or discovery and continue directly into build, launch, or growth execution.",
                },
                {
                  title: "Do you work internationally?",
                  content:
                    "Yes. We support clients across multiple time zones and regularly operate with globally distributed teams.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
