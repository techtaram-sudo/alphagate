import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

import { prisma } from "@/lib/db";
import { contactSchema } from "@/lib/validations/contact";
import type { ApiResponse } from "@/types";

const resend = new Resend(process.env.RESEND_API_KEY);
const rateLimiter = new Map<string, { count: number; resetAt: number }>();

function errorResponse(message: string, status: number) {
  return NextResponse.json<ApiResponse>(
    { success: false, error: message },
    { status },
  );
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  const now = Date.now();
  const limit = rateLimiter.get(ip);

  if (limit && now < limit.resetAt) {
    if (limit.count >= 3) {
      return errorResponse("Too many requests. Please try again later.", 429);
    }

    limit.count += 1;
  } else {
    rateLimiter.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
  }

  const body = await request.json();
  const validated = contactSchema.safeParse(body);

  if (!validated.success) {
    return errorResponse(
      validated.error.issues[0]?.message || "Invalid request.",
      400,
    );
  }

  const data = validated.data;

  await prisma.contactSubmission.create({
    data: {
      ...data,
      ipAddress: ip,
      userAgent: request.headers.get("user-agent") || undefined,
    },
  });

  if (process.env.RESEND_API_KEY) {
    await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || "noreply@alphagate.in",
      to: process.env.CONTACT_TO_EMAIL || "info@alphagate.in",
      replyTo: data.email,
      subject: `New inquiry: ${data.name} - ${data.service}`,
      html: `
        <h2 style="font-family:sans-serif">New Contact Form Submission</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse">
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Name</td><td>${data.name}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Email</td><td>${data.email}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Phone</td><td>${data.phone || "-"}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Company</td><td>${data.company || "-"}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Service</td><td>${data.service}</td></tr>
          <tr><td style="padding:4px 12px 4px 0;color:#64748b">Budget</td><td>${data.budget}</td></tr>
        </table>
        <p style="font-family:sans-serif;font-size:14px;margin-top:16px"><strong>Message:</strong><br>${data.message}</p>
      `,
    });
  }

  return NextResponse.json<ApiResponse>({
    success: true,
    data: { submitted: true },
  });
}
