import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

type PreviewPageProps = {
  params: Promise<{ collection: string; id: string }>;
};

function HtmlBlock({ html }: { html?: string | null }) {
  if (!html) {
    return null;
  }

  return (
    <div
      className="prose prose-slate max-w-none text-[15px] leading-7 prose-headings:font-display prose-headings:text-slate-950 prose-p:text-slate-700 prose-li:text-slate-700"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function PreviewFrame({
  label,
  title,
  subtitle,
  image,
  editHref,
  children,
}: {
  label: string;
  title: string;
  subtitle?: string | null;
  image?: string | null;
  editHref: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(51,102,255,0.16),transparent_30%),#081121] px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Button
            asChild
            variant="outline"
            className="border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
          >
            <Link href={editHref}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to editor
            </Link>
          </Button>
          <p className="text-sm text-slate-300">Preview mode</p>
        </div>

        <article className="overflow-hidden rounded-[32px] border border-white/10 bg-white shadow-2xl shadow-black/25">
          <header className="border-b border-slate-200 px-6 py-8 sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sky-600">
              {label}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
                {subtitle}
              </p>
            ) : null}
          </header>

          {image ? (
            <div className="border-b border-slate-200 bg-slate-100 p-4 sm:p-6">
              <div className="overflow-hidden rounded-[24px]">
                <Image
                  src={image}
                  alt={title}
                  width={1600}
                  height={900}
                  sizes="(min-width: 1200px) 1100px, 100vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          ) : null}

          <div className="px-6 py-8 sm:px-10 sm:py-10">{children}</div>
        </article>
      </div>
    </main>
  );
}

function MetaList({
  items,
}: {
  items: Array<{ label: string; value: string | null | undefined }>;
}) {
  const visibleItems = items.filter((item) => item.value);

  if (visibleItems.length === 0) {
    return null;
  }

  return (
    <dl className="mb-8 grid gap-4 rounded-[24px] bg-slate-50 p-5 sm:grid-cols-2 xl:grid-cols-4">
      {visibleItems.map((item) => (
        <div key={item.label}>
          <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            {item.label}
          </dt>
          <dd className="mt-2 text-sm font-medium text-slate-800">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function AdminPreviewPage({ params }: PreviewPageProps) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { collection, id } = await params;

  if (collection === "pages") {
    const page = await prisma.page.findFirst({ where: { id, deletedAt: null } });
    if (!page) notFound();

    return (
      <PreviewFrame
        label="Page Preview"
        title={page.title}
        subtitle={page.excerpt}
        image={page.featuredImage}
        editHref={`/admin/pages/${page.id}`}
      >
        <MetaList
          items={[
            { label: "Path", value: page.path },
            { label: "Status", value: page.status },
            { label: "Slug", value: page.slug },
          ]}
        />
        <HtmlBlock html={page.content} />
      </PreviewFrame>
    );
  }

  if (collection === "posts") {
    const post = await prisma.post.findFirst({
      where: { id, deletedAt: null },
      include: {
        author: { select: { name: true } },
        category: { select: { name: true } },
      },
    });
    if (!post) notFound();

    return (
      <PreviewFrame
        label="Post Preview"
        title={post.title}
        subtitle={post.excerpt}
        image={post.featuredImage}
        editHref={`/admin/posts/${post.id}`}
      >
        <MetaList
          items={[
            { label: "Author", value: post.author.name },
            { label: "Category", value: post.category?.name },
            { label: "Status", value: post.status },
            {
              label: "Front-end route",
              value: post.slug ? `/blog/${post.slug}` : null,
            },
          ]}
        />
        <HtmlBlock html={post.content} />
      </PreviewFrame>
    );
  }

  if (collection === "services") {
    const service = await prisma.service.findFirst({
      where: { id, deletedAt: null },
      include: { faqs: true },
    });
    if (!service) notFound();

    return (
      <PreviewFrame
        label="Service Preview"
        title={service.title}
        subtitle={service.shortDescription}
        image={service.ogImage}
        editHref={`/admin/services/${service.id}`}
      >
        <MetaList
          items={[
            { label: "Category", value: service.categoryLabel },
            { label: "Status", value: service.status },
            {
              label: "Front-end route",
              value: service.slug ? `/services/${service.slug}` : null,
            },
            {
              label: "Projects count",
              value: service.projectsCount?.toString(),
            },
          ]}
        />
        <HtmlBlock html={service.description} />
        {service.keyCapabilities.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Key capabilities
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {service.keyCapabilities.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ) : null}
        {service.faqs.length > 0 ? (
          <section className="mt-10 space-y-4">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              FAQs
            </h2>
            {service.faqs.map((faq) => (
              <div key={faq.id} className="rounded-[22px] border border-slate-200 p-5">
                <h3 className="font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </section>
        ) : null}
      </PreviewFrame>
    );
  }

  if (collection === "case-studies") {
    const caseStudy = await prisma.caseStudy.findFirst({
      where: { id, deletedAt: null },
      include: {
        category: { select: { name: true } },
        service: { select: { title: true } },
      },
    });
    if (!caseStudy) notFound();

    return (
      <PreviewFrame
        label="Case Study Preview"
        title={caseStudy.title}
        subtitle={caseStudy.description}
        image={caseStudy.featuredImage}
        editHref={`/admin/case-studies/${caseStudy.id}`}
      >
        <MetaList
          items={[
            { label: "Client", value: caseStudy.clientName },
            { label: "Industry", value: caseStudy.industry },
            { label: "Category", value: caseStudy.category?.name },
            { label: "Service", value: caseStudy.service?.title },
            { label: "Metric", value: caseStudy.metric },
            {
              label: "Front-end route",
              value: caseStudy.slug ? `/case-studies/${caseStudy.slug}` : null,
            },
          ]}
        />
        <section className="space-y-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Challenge
            </h2>
            <div className="mt-4">
              <HtmlBlock html={caseStudy.challenge} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Solution
            </h2>
            <div className="mt-4">
              <HtmlBlock html={caseStudy.solution} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Results
            </h2>
            <div className="mt-4">
              <HtmlBlock html={caseStudy.results} />
            </div>
          </div>
        </section>
      </PreviewFrame>
    );
  }

  if (collection === "authors") {
    const author = await prisma.author.findFirst({
      where: { id, deletedAt: null },
    });
    if (!author) notFound();

    return (
      <PreviewFrame
        label="Author Preview"
        title={author.name}
        subtitle={author.bio}
        image={author.avatar}
        editHref={`/admin/authors/${author.id}`}
      >
        <MetaList
          items={[
            { label: "Role", value: author.role },
            { label: "Email", value: author.email },
            {
              label: "Front-end route",
              value: author.slug ? `/authors/${author.slug}` : null,
            },
          ]}
        />
        <HtmlBlock html={author.bioRich} />
        {author.expertise.length > 0 ? (
          <section className="mt-10">
            <h2 className="font-display text-2xl font-semibold text-slate-950">
              Expertise
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {author.expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ) : null}
        <div className="mt-10 flex flex-wrap gap-3">
          {author.linkedinUrl ? (
            <Button asChild variant="outline">
              <Link href={author.linkedinUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                LinkedIn
              </Link>
            </Button>
          ) : null}
          {author.websiteUrl ? (
            <Button asChild variant="outline">
              <Link href={author.websiteUrl} target="_blank" rel="noreferrer">
                <ExternalLink className="mr-2 h-4 w-4" />
                Website
              </Link>
            </Button>
          ) : null}
        </div>
      </PreviewFrame>
    );
  }

  notFound();
}
