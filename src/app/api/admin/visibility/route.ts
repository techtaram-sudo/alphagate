import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { z } from 'zod'

function ok<T>(data: T) {
  return NextResponse.json({ success: true, data })
}
function err(error: string, status = 400) {
  return NextResponse.json({ success: false, error }, { status })
}

const putSchema = z.object({
  pageType: z.enum(['HOME', 'SERVICE']),
  pageSlug: z.string().nullable(),
  section:  z.string().min(1),
  isVisible: z.boolean(),
})

// GET /api/admin/visibility?pageType=SERVICE&slug=blockchain-development
export async function GET(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const { searchParams } = new URL(request.url)
  const pageType = searchParams.get('pageType') as 'HOME' | 'SERVICE' | null
  const slug     = searchParams.get('slug') || ''

  if (!pageType) return err('pageType is required')

  const records = await prisma.sectionVisibility.findMany({
    where: { pageType, pageSlug: slug },
  })

  // Return as flat map: { sectionKey: boolean }
  const map = Object.fromEntries(records.map((r) => [r.section, r.isVisible]))
  return ok(map)
}

// PUT /api/admin/visibility — toggle a single section
export async function PUT(request: NextRequest) {
  const session = await auth()
  if (!session) return err('Unauthorized', 401)

  const body = await request.json()
  const validated = putSchema.safeParse(body)
  if (!validated.success) return err(validated.error.issues[0].message)

  const { pageType, pageSlug, section, isVisible } = validated.data
  const slug = pageSlug || ''

  const record = await prisma.sectionVisibility.upsert({
    where: {
      pageType_pageSlug_section: { pageType, pageSlug: slug, section },
    },
    update: { isVisible, updatedBy: session.user.id },
    create: { pageType, pageSlug: slug, section, isVisible, updatedBy: session.user.id },
  })

  return ok(record)
}
