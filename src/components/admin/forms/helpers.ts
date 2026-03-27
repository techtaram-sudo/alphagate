"use client";

import type { ApiResponse } from "@/types";

export async function saveCollectionItem<TResponse>(
  url: string,
  method: "POST" | "PUT",
  body: unknown,
) {
  const response = await fetch(url, {
    method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const payload = (await response.json()) as ApiResponse<TResponse>;

  if (!response.ok || !payload.success) {
    throw new Error(payload.error || "Request failed.");
  }

  return payload.data as TResponse;
}

export function toTagList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

export function toCommaList(value: string[]) {
  return value.join(", ");
}

export function htmlOrEmpty(value?: string | null) {
  return value || "<p></p>";
}
