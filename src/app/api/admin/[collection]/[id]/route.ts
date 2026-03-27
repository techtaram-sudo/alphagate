import type { NextRequest } from "next/server";

import { auth } from "@/lib/auth";
import { getAdminCollection } from "@/lib/admin-collections";
import { err, ok } from "@/lib/api-response";

type RouteContext = {
  params: Promise<{ collection: string; id: string }>;
};

export async function GET(_request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection, id } = await params;
  const config = getAdminCollection(collection);
  if (!config) return err("Not found", 404);

  const item = await config.get(id);
  if (!item) return err(`${config.label} not found.`, 404);

  return ok(item);
}

export async function PUT(request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection, id } = await params;
  const config = getAdminCollection(collection);
  if (!config) return err("Not found", 404);

  const body = await request.json();
  const validated = config.updateSchema.safeParse(body);
  if (!validated.success) {
    return err(validated.error.issues[0]?.message || "Invalid request.");
  }

  const item = await config.update(id, validated.data);
  return ok(item);
}

export async function DELETE(_request: NextRequest, { params }: RouteContext) {
  const session = await auth();
  if (!session?.user) return err("Unauthorized", 401);

  const { collection, id } = await params;
  const config = getAdminCollection(collection);
  if (!config) return err("Not found", 404);

  await config.remove(id);
  return ok({ deleted: true });
}
