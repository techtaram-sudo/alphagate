-- CreateEnum
CREATE TYPE "PageType" AS ENUM ('HOME', 'SERVICE');

-- AlterTable
ALTER TABLE "services"
ADD COLUMN     "answerCapsule" TEXT,
ADD COLUMN     "certifications" TEXT[],
ADD COLUMN     "engagementModels" JSONB,
ADD COLUMN     "heroHeadline" TEXT,
ADD COLUMN     "heroStats" JSONB,
ADD COLUMN     "marketStat" TEXT,
ADD COLUMN     "painPoints" JSONB,
ADD COLUMN     "partnerships" TEXT[],
ADD COLUMN     "targetAudiences" TEXT[],
ADD COLUMN     "whatIsContent" TEXT,
ADD COLUMN     "whatIsTitle" TEXT,
ADD COLUMN     "whyChooseUs" JSONB;

-- AlterTable
ALTER TABLE "team_members"
ADD COLUMN     "expertise" TEXT[],
ADD COLUMN     "serviceIds" TEXT[];

-- AlterTable
ALTER TABLE "testimonials"
ADD COLUMN     "authorCountry" TEXT,
ADD COLUMN     "serviceId" TEXT;

-- CreateTable
CREATE TABLE "section_visibility" (
    "id" TEXT NOT NULL,
    "pageType" "PageType" NOT NULL,
    "pageSlug" TEXT NOT NULL DEFAULT '',
    "section" TEXT NOT NULL,
    "isVisible" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,

    CONSTRAINT "section_visibility_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "section_visibility_pageType_pageSlug_section_key" ON "section_visibility"("pageType", "pageSlug", "section");

-- AddForeignKey
ALTER TABLE "testimonials" ADD CONSTRAINT "testimonials_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "services"("id") ON DELETE SET NULL ON UPDATE CASCADE;
