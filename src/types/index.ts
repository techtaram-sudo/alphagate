export type ContentStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export type UserRole = "SUPER_ADMIN" | "ADMIN" | "EDITOR" | "VIEWER";

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  pages: number;
}

export interface MediaAsset {
  id: string;
  url: string;
  filename: string;
  alt?: string | null;
  width?: number | null;
  height?: number | null;
  mimeType: string;
  size: number;
}

export interface SeoFields {
  metaTitle?: string | null;
  metaDescription?: string | null;
  ogTitle?: string | null;
  ogImage?: string | null;
}
