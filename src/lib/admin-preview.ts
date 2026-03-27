export const previewCollections = [
  "pages",
  "posts",
  "services",
  "case-studies",
  "authors",
] as const;

export type PreviewCollection = (typeof previewCollections)[number];

export function buildAdminPreviewHref(
  collection: PreviewCollection,
  id: string,
) {
  return `/admin/preview/${collection}/${id}`;
}
