import type { NextRequest } from "next/server";
import { z } from "zod";

import { auth } from "@/lib/auth";
import { getAdminCollection } from "@/lib/admin-collections";
import { err, ok } from "@/lib/api-response";
import { prisma } from "@/lib/db";
import { updateSettingSchema } from "@/lib/validations/setting";
import type { PaginatedResponse } from "@/types";

type RouteContext = {
  params: Promise<{ collection: string }>;
};

export async function GET(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection } = await params;
  const config = getAdminCollection(collection);
  if (!config) return err("Not found", 404);

  const { searchParams } = new URL(request.url);
  const page = Math.max(
    1,
    Number.parseInt(searchParams.get("page") || "1", 10),
  );
  const limit = Math.min(
    100,
    Math.max(1, Number.parseInt(searchParams.get("limit") || "10", 10)),
  );

  const result = await config.list({
    page,
    limit,
    status: searchParams.get("status") || undefined,
    search: searchParams.get("search") || undefined,
    category: searchParams.get("category") || undefined,
  });

  return ok<PaginatedResponse<unknown>>({
    items: result.items,
    total: result.total,
    page,
    limit,
    pages: Math.ceil(result.total / limit),
  });
}

export async function POST(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection } = await params;
  const config = getAdminCollection(collection);
  if (!config) return err("Not found", 404);

  const body = await request.json();
  const validated = config.createSchema.safeParse(body);
  if (!validated.success) {
    return err(validated.error.issues[0]?.message || "Invalid request.");
  }

  const item = await config.create(validated.data);
  return ok(item, 201);
}

const settingsBulkSchema = z.object({
  items: z.array(
    updateSettingSchema.extend({
      id: z.string().optional(),
      key: z.string().min(1),
      value: z.string(),
      group: z.string().min(1),
      type: z.string().min(1),
      label: z.string().optional().nullable(),
    }),
  ),
});

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection } = await params;
  if (collection !== "settings") {
    return err("Method not allowed.", 405);
  }

  const body = await request.json();
  const validated = settingsBulkSchema.safeParse(body);
  if (!validated.success) {
    return err(validated.error.issues[0]?.message || "Invalid request.");
  }

  const items = await prisma.$transaction(
    validated.data.items.map((item) =>
      item.id
        ? prisma.setting.update({
            where: { id: item.id },
            data: {
              key: item.key,
              value: item.value,
              group: item.group,
              label: item.label ?? null,
              type: item.type,
            },
          })
        : prisma.setting.upsert({
            where: { key: item.key },
            update: {
              value: item.value,
              group: item.group,
              label: item.label ?? null,
              type: item.type,
            },
            create: {
              key: item.key,
              value: item.value,
              group: item.group,
              label: item.label ?? null,
              type: item.type,
            },
          }),
    ),
  );

  return ok(items);
}
