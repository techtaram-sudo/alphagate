export const demoAssetUrls = {
  blockchain: "/images/demo/blockchain-infrastructure.svg",
  growth: "/images/demo/growth-command-center.svg",
  ai: "/images/demo/ai-ops-workflow.svg",
} as const;

export function renderRichText(
  sections: Array<{
    heading: string;
    paragraphs?: string[];
    bullets?: string[];
  }>,
) {
  return sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? [])
        .map((paragraph) => `<p>${paragraph}</p>`)
        .join("");
      const bullets =
        section.bullets && section.bullets.length > 0
          ? `<ul>${section.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>`
          : "";

      return `<section><h2>${section.heading}</h2>${paragraphs}${bullets}</section>`;
    })
    .join("");
}
