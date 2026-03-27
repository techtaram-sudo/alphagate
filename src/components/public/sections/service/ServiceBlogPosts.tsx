"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import AnimatedContent from "@/components/AnimatedContent";
import { MotionArrowLink, ServiceSectionHeading } from "@/components/public/sections/service/ServiceMotion";
import { formatDate } from "@/lib/utils";

export function ServiceBlogPosts({
  posts,
  serviceTitle,
}: {
  posts: Array<{
    id: string;
    title: string;
    slug: string;
    excerpt: string | null;
    featuredImage: string | null;
    publishedAt: Date | null;
  }>;
  serviceTitle: string;
}) {
  const badgeLabel = serviceTitle.includes("Development")
    ? "Build"
    : serviceTitle.includes("Marketing")
      ? "Growth"
      : "Insights";

  return (
    <section className="bg-[var(--color-primary-950)]">
      <div className="container-shell py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <ServiceSectionHeading
            label="Related Insights"
            title="Insights"
            description="Notes, playbooks, and practical thinking from the AlphaGate team."
            dark
          />
          <MotionArrowLink href="/blog" dark>
            View All Posts
          </MotionArrowLink>
        </div>

        <div className="mt-12 grid gap-8 xl:grid-cols-3">
          {posts.map((post, index) => (
            <AnimatedContent
              key={post.id}
              distance={24}
              duration={0.75}
              threshold={0.15}
              delay={index * 0.1}
            >
              <a
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-[22px] bg-[rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_rgba(2,6,23,0.28)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  {post.featuredImage ? (
                    <Image
                      src={post.featuredImage}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#1a44f5_0%,#0c1452_100%)]">
                      <span className="pointer-events-none font-display text-7xl font-black text-white/10">
                        AG
                      </span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(12,20,82,0.18)] to-transparent" />
                  <span className="absolute right-5 top-5 rounded-full bg-[var(--color-primary-500)] px-5 py-2 text-sm font-semibold font-display leading-[1.4] text-white shadow-[0_10px_30px_rgba(51,102,255,0.32)]">
                    {badgeLabel}
                  </span>
                </div>

                <div className="p-7">
                  <h3 className="mt-2 line-clamp-2 text-lg font-bold font-display leading-snug text-white transition-colors group-hover:text-[var(--color-accent-300)]">
                    {post.title}
                  </h3>
                  <p className="mt-5 text-base font-body font-normal leading-[1.75] text-[rgba(203,213,225,0.82)] md:text-lg">
                    {post.excerpt || "Clear, practical guidance from the AlphaGate team on execution, strategy, and digital growth."}
                  </p>

                  <div className="mt-8 border-t border-white/10 pt-6">
                    <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[var(--color-primary-600)] shadow-[0_6px_18px_rgba(15,23,42,0.16)]">
                          <span className="text-sm font-bold font-display">A</span>
                        </div>
                        <div>
                          <span className="text-sm font-body font-normal leading-[1.6] text-white">By AlphaGate Team</span>
                          <p className="text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                            Strategy & Delivery
                          </p>
                        </div>
                      </div>

                      <div className="border-white/10 sm:border-l sm:pl-6">
                        <span className="text-sm font-body font-normal leading-[1.6] text-white">Date</span>
                        <p className="mt-1 text-sm font-body font-normal leading-[1.6] text-[var(--color-neutral-400)]">
                          {post.publishedAt ? formatDate(post.publishedAt) : "Mar 21, 2026"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <motion.div
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold font-display text-[var(--color-accent-300)]"
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                  >
                    <span>Read article</span>
                    <span>→</span>
                  </motion.div>
                </div>
              </a>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
