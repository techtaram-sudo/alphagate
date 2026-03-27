import bcrypt from "bcryptjs";
import { Prisma, type CareerStatus, type ContentStatus } from "@prisma/client";
import type { ZodType } from "zod";

import { prisma } from "@/lib/db";
import {
  createAuthorSchema,
  updateAuthorSchema,
  type CreateAuthorInput,
  type UpdateAuthorInput,
} from "@/lib/validations/author";
import {
  createCareerSchema,
  updateCareerSchema,
  type CreateCareerInput,
  type UpdateCareerInput,
} from "@/lib/validations/career";
import {
  createCaseStudySchema,
  updateCaseStudySchema,
  type CreateCaseStudyInput,
  type UpdateCaseStudyInput,
} from "@/lib/validations/caseStudy";
import {
  createCategorySchema,
  updateCategorySchema,
  type CreateCategoryInput,
  type UpdateCategoryInput,
} from "@/lib/validations/category";
import {
  createMediaSchema,
  updateMediaSchema,
  type CreateMediaInput,
  type UpdateMediaInput,
} from "@/lib/validations/media";
import {
  createPageSchema,
  updatePageSchema,
  type CreatePageInput,
  type UpdatePageInput,
} from "@/lib/validations/page";
import {
  createPostSchema,
  updatePostSchema,
  type CreatePostInput,
  type UpdatePostInput,
} from "@/lib/validations/post";
import {
  createRedirectSchema,
  updateRedirectSchema,
  type CreateRedirectInput,
  type UpdateRedirectInput,
} from "@/lib/validations/redirect";
import {
  createServiceSchema,
  updateServiceSchema,
  type CreateServiceInput,
  type UpdateServiceInput,
} from "@/lib/validations/service";
import {
  createSettingSchema,
  updateSettingSchema,
  type CreateSettingInput,
  type UpdateSettingInput,
} from "@/lib/validations/setting";
import {
  createTeamMemberSchema,
  updateTeamMemberSchema,
  type CreateTeamMemberInput,
  type UpdateTeamMemberInput,
} from "@/lib/validations/teamMember";
import {
  createTestimonialSchema,
  updateTestimonialSchema,
  type CreateTestimonialInput,
  type UpdateTestimonialInput,
} from "@/lib/validations/testimonial";
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserInput,
  type UpdateUserInput,
} from "@/lib/validations/user";

const queryMode = Prisma.QueryMode.insensitive;
const contentStatuses = [
  "DRAFT",
  "PUBLISHED",
  "ARCHIVED",
] as const satisfies readonly ContentStatus[];
const careerStatuses = [
  "OPEN",
  "CLOSED",
  "DRAFT",
] as const satisfies readonly CareerStatus[];

type ListContext = {
  page: number;
  limit: number;
  status?: string;
  search?: string;
  category?: string;
};

type CollectionConfig<TCreate, TUpdate> = {
  label: string;
  createSchema: ZodType<TCreate>;
  updateSchema: ZodType<TUpdate>;
  list: (context: ListContext) => Promise<{ items: unknown[]; total: number }>;
  create: (data: TCreate) => Promise<unknown>;
  get: (id: string) => Promise<unknown | null>;
  update: (id: string, data: TUpdate) => Promise<unknown>;
  remove: (id: string) => Promise<unknown>;
};

export type AdminCollectionConfig = CollectionConfig<unknown, unknown>;

function getPagination(context: ListContext) {
  return {
    take: context.limit,
    skip: (context.page - 1) * context.limit,
  };
}

function getContentStatus(value?: string) {
  return contentStatuses.find((status) => status === value);
}

function getCareerStatus(value?: string) {
  return careerStatuses.find((status) => status === value);
}

function toNullableJsonInput(value: Prisma.InputJsonValue | null | undefined) {
  if (value === null) return Prisma.DbNull;

  return value;
}

const collectionConfigs: Record<string, AdminCollectionConfig> = {
  posts: {
    label: "Post",
    createSchema: createPostSchema,
    updateSchema: updatePostSchema,
    async list(context) {
      const status = getContentStatus(context.status);
      const where: Prisma.PostWhereInput = {
        deletedAt: null,
        ...(status ? { status } : {}),
        ...(context.category ? { categoryId: context.category } : {}),
        ...(context.search
          ? {
              OR: [
                { title: { contains: context.search, mode: queryMode } },
                { excerpt: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.post.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          include: {
            author: { select: { name: true, avatar: true } },
            category: { select: { name: true } },
          },
          ...getPagination(context),
        }),
        prisma.post.count({ where }),
      ]);

      return { items, total };
    },
    async create(data) {
      const input = data as CreatePostInput;

      return prisma.post.create({
        data: {
          ...input,
          publishedAt: input.status === "PUBLISHED" ? new Date() : null,
        },
      });
    },
    get(id) {
      return prisma.post.findFirst({
        where: { id, deletedAt: null },
        include: {
          author: true,
          category: true,
        },
      });
    },
    async update(id, data) {
      const input = data as UpdatePostInput;
      const existing = await prisma.post.findUnique({ where: { id } });

      return prisma.post.update({
        where: { id },
        data: {
          ...input,
          publishedAt:
            input.status === "PUBLISHED"
              ? (existing?.publishedAt ?? new Date())
              : input.status
                ? null
                : existing?.publishedAt,
        },
      });
    },
    remove(id) {
      return prisma.post.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  pages: {
    label: "Page",
    createSchema: createPageSchema,
    updateSchema: updatePageSchema,
    async list(context) {
      const status = getContentStatus(context.status);
      const where: Prisma.PageWhereInput = {
        deletedAt: null,
        ...(status ? { status } : {}),
        ...(context.search
          ? {
              OR: [
                { title: { contains: context.search, mode: queryMode } },
                { excerpt: { contains: context.search, mode: queryMode } },
                { path: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.page.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          ...getPagination(context),
        }),
        prisma.page.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.page.create({ data: data as CreatePageInput });
    },
    get(id) {
      return prisma.page.findFirst({ where: { id, deletedAt: null } });
    },
    update(id, data) {
      return prisma.page.update({
        where: { id },
        data: data as UpdatePageInput,
      });
    },
    remove(id) {
      return prisma.page.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  services: {
    label: "Service",
    createSchema: createServiceSchema,
    updateSchema: updateServiceSchema,
    async list(context) {
      const status = getContentStatus(context.status);
      const where: Prisma.ServiceWhereInput = {
        deletedAt: null,
        ...(status ? { status } : {}),
        ...(context.search
          ? {
              OR: [
                { title: { contains: context.search, mode: queryMode } },
                {
                  shortDescription: {
                    contains: context.search,
                    mode: queryMode,
                  },
                },
                {
                  categoryLabel: { contains: context.search, mode: queryMode },
                },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.service.findMany({
          where,
          orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
          include: {
            subServices: true,
            faqs: true,
          },
          ...getPagination(context),
        }),
        prisma.service.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      const input = data as CreateServiceInput;
      const { subServices, faqs, ...rest } = input;

      return prisma.service.create({
        data: {
          ...rest,
          heroStats: toNullableJsonInput(
            rest.heroStats as Prisma.InputJsonValue | null | undefined,
          ),
          painPoints: toNullableJsonInput(
            rest.painPoints as Prisma.InputJsonValue | null | undefined,
          ),
          capabilities: toNullableJsonInput(
            rest.capabilities as Prisma.InputJsonValue | null | undefined,
          ),
          whyChooseUs: toNullableJsonInput(
            rest.whyChooseUs as Prisma.InputJsonValue | null | undefined,
          ),
          techStack: toNullableJsonInput(
            rest.techStack as Prisma.InputJsonValue | null | undefined,
          ),
          engagementModels: toNullableJsonInput(
            rest.engagementModels as Prisma.InputJsonValue | null | undefined,
          ),
          subServices: {
            create: (subServices ?? []).map((subService, index) => ({
              ...subService,
              displayOrder: index,
            })),
          },
          faqs: {
            create: (faqs ?? []).map((faq, index) => ({
              ...faq,
              order: index,
            })),
          },
        },
      });
    },
    get(id) {
      return prisma.service.findFirst({
        where: { id, deletedAt: null },
        include: {
          subServices: true,
          faqs: true,
          caseStudies: true,
        },
      });
    },
    update(id, data) {
      const input = data as UpdateServiceInput;
      const { subServices, faqs, ...rest } = input;

      return prisma.service.update({
        where: { id },
        data: {
          ...rest,
          heroStats: toNullableJsonInput(
            rest.heroStats as Prisma.InputJsonValue | null | undefined,
          ),
          painPoints: toNullableJsonInput(
            rest.painPoints as Prisma.InputJsonValue | null | undefined,
          ),
          capabilities: toNullableJsonInput(
            rest.capabilities as Prisma.InputJsonValue | null | undefined,
          ),
          whyChooseUs: toNullableJsonInput(
            rest.whyChooseUs as Prisma.InputJsonValue | null | undefined,
          ),
          techStack: toNullableJsonInput(
            rest.techStack as Prisma.InputJsonValue | null | undefined,
          ),
          engagementModels: toNullableJsonInput(
            rest.engagementModels as Prisma.InputJsonValue | null | undefined,
          ),
          ...(subServices
            ? {
                subServices: {
                  deleteMany: {},
                  create: subServices.map((subService, index) => ({
                    ...subService,
                    displayOrder: index,
                  })),
                },
              }
            : {}),
          ...(faqs
            ? {
                faqs: {
                  deleteMany: {},
                  create: faqs.map((faq, index) => ({
                    ...faq,
                    order: index,
                  })),
                },
              }
            : {}),
        },
      });
    },
    remove(id) {
      return prisma.service.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  "case-studies": {
    label: "Case study",
    createSchema: createCaseStudySchema,
    updateSchema: updateCaseStudySchema,
    async list(context) {
      const status = getContentStatus(context.status);
      const where: Prisma.CaseStudyWhereInput = {
        deletedAt: null,
        ...(status ? { status } : {}),
        ...(context.category ? { categoryId: context.category } : {}),
        ...(context.search
          ? {
              OR: [
                { title: { contains: context.search, mode: queryMode } },
                { description: { contains: context.search, mode: queryMode } },
                { clientName: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.caseStudy.findMany({
          where,
          orderBy: [{ isFeatured: "desc" }, { updatedAt: "desc" }],
          include: {
            category: { select: { name: true } },
            service: { select: { title: true } },
            testimonial: true,
          },
          ...getPagination(context),
        }),
        prisma.caseStudy.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      const input = data as CreateCaseStudyInput;

      return prisma.caseStudy.create({
        data: {
          ...input,
          resultMetrics: toNullableJsonInput(
            input.resultMetrics as Prisma.InputJsonValue | null | undefined,
          ),
        },
      });
    },
    get(id) {
      return prisma.caseStudy.findFirst({
        where: { id, deletedAt: null },
        include: {
          category: true,
          service: true,
          testimonial: true,
        },
      });
    },
    update(id, data) {
      const input = data as UpdateCaseStudyInput;

      return prisma.caseStudy.update({
        where: { id },
        data: {
          ...input,
          resultMetrics: toNullableJsonInput(
            input.resultMetrics as Prisma.InputJsonValue | null | undefined,
          ),
        },
      });
    },
    remove(id) {
      return prisma.caseStudy.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  authors: {
    label: "Author",
    createSchema: createAuthorSchema,
    updateSchema: updateAuthorSchema,
    async list(context) {
      const where: Prisma.AuthorWhereInput = {
        deletedAt: null,
        ...(context.search
          ? {
              OR: [
                { name: { contains: context.search, mode: queryMode } },
                { role: { contains: context.search, mode: queryMode } },
                { bio: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.author.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          include: {
            _count: { select: { posts: true } },
          },
          ...getPagination(context),
        }),
        prisma.author.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.author.create({ data: data as CreateAuthorInput });
    },
    get(id) {
      return prisma.author.findFirst({
        where: { id, deletedAt: null },
        include: {
          posts: {
            where: { deletedAt: null },
            orderBy: { updatedAt: "desc" },
          },
        },
      });
    },
    update(id, data) {
      return prisma.author.update({
        where: { id },
        data: data as UpdateAuthorInput,
      });
    },
    remove(id) {
      return prisma.author.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  categories: {
    label: "Category",
    createSchema: createCategorySchema,
    updateSchema: updateCategorySchema,
    async list(context) {
      const where: Prisma.CategoryWhereInput = {
        ...(context.search
          ? {
              OR: [
                { name: { contains: context.search, mode: queryMode } },
                { description: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.category.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          include: {
            _count: {
              select: {
                posts: true,
                caseStudies: true,
              },
            },
          },
          ...getPagination(context),
        }),
        prisma.category.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.category.create({ data: data as CreateCategoryInput });
    },
    get(id) {
      return prisma.category.findUnique({
        where: { id },
        include: {
          posts: {
            where: { deletedAt: null },
            orderBy: { updatedAt: "desc" },
          },
          caseStudies: {
            where: { deletedAt: null },
            orderBy: { updatedAt: "desc" },
          },
        },
      });
    },
    update(id, data) {
      return prisma.category.update({
        where: { id },
        data: data as UpdateCategoryInput,
      });
    },
    remove(id) {
      return prisma.category.delete({ where: { id } });
    },
  },
  team: {
    label: "Team member",
    createSchema: createTeamMemberSchema,
    updateSchema: updateTeamMemberSchema,
    async list(context) {
      const where: Prisma.TeamMemberWhereInput = {
        deletedAt: null,
        ...(context.search
          ? {
              OR: [
                { name: { contains: context.search, mode: queryMode } },
                { role: { contains: context.search, mode: queryMode } },
                { bio: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.teamMember.findMany({
          where,
          orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
          ...getPagination(context),
        }),
        prisma.teamMember.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.teamMember.create({ data: data as CreateTeamMemberInput });
    },
    get(id) {
      return prisma.teamMember.findFirst({ where: { id, deletedAt: null } });
    },
    update(id, data) {
      return prisma.teamMember.update({
        where: { id },
        data: data as UpdateTeamMemberInput,
      });
    },
    remove(id) {
      return prisma.teamMember.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  careers: {
    label: "Career",
    createSchema: createCareerSchema,
    updateSchema: updateCareerSchema,
    async list(context) {
      const status = getCareerStatus(context.status);
      const where: Prisma.CareerWhereInput = {
        deletedAt: null,
        ...(status ? { status } : {}),
        ...(context.search
          ? {
              OR: [
                { title: { contains: context.search, mode: queryMode } },
                { department: { contains: context.search, mode: queryMode } },
                { location: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.career.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          ...getPagination(context),
        }),
        prisma.career.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.career.create({ data: data as CreateCareerInput });
    },
    get(id) {
      return prisma.career.findFirst({ where: { id, deletedAt: null } });
    },
    update(id, data) {
      return prisma.career.update({
        where: { id },
        data: data as UpdateCareerInput,
      });
    },
    remove(id) {
      return prisma.career.update({
        where: { id },
        data: { deletedAt: new Date() },
      });
    },
  },
  media: {
    label: "Media item",
    createSchema: createMediaSchema,
    updateSchema: updateMediaSchema,
    async list(context) {
      const where: Prisma.MediaWhereInput = {
        ...(context.search
          ? {
              OR: [
                { filename: { contains: context.search, mode: queryMode } },
                { alt: { contains: context.search, mode: queryMode } },
                { title: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.media.findMany({
          where,
          orderBy: { createdAt: "desc" },
          ...getPagination(context),
        }),
        prisma.media.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.media.create({ data: data as CreateMediaInput });
    },
    get(id) {
      return prisma.media.findUnique({ where: { id } });
    },
    update(id, data) {
      return prisma.media.update({
        where: { id },
        data: data as UpdateMediaInput,
      });
    },
    remove(id) {
      return prisma.media.delete({ where: { id } });
    },
  },
  redirects: {
    label: "Redirect",
    createSchema: createRedirectSchema,
    updateSchema: updateRedirectSchema,
    async list(context) {
      const where: Prisma.RedirectWhereInput = {
        ...(context.search
          ? {
              OR: [
                { from: { contains: context.search, mode: queryMode } },
                { to: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.redirect.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          ...getPagination(context),
        }),
        prisma.redirect.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.redirect.create({ data: data as CreateRedirectInput });
    },
    get(id) {
      return prisma.redirect.findUnique({ where: { id } });
    },
    update(id, data) {
      return prisma.redirect.update({
        where: { id },
        data: data as UpdateRedirectInput,
      });
    },
    remove(id) {
      return prisma.redirect.delete({ where: { id } });
    },
  },
  testimonials: {
    label: "Testimonial",
    createSchema: createTestimonialSchema,
    updateSchema: updateTestimonialSchema,
    async list(context) {
      const where: Prisma.TestimonialWhereInput = {
        ...(context.search
          ? {
              OR: [
                { quote: { contains: context.search, mode: queryMode } },
                { authorName: { contains: context.search, mode: queryMode } },
                {
                  authorCompany: {
                    contains: context.search,
                    mode: queryMode,
                  },
                },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.testimonial.findMany({
          where,
          orderBy: [{ displayOrder: "asc" }, { updatedAt: "desc" }],
          include: {
            caseStudy: { select: { title: true, slug: true } },
          },
          ...getPagination(context),
        }),
        prisma.testimonial.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.testimonial.create({
        data: data as CreateTestimonialInput,
      });
    },
    get(id) {
      return prisma.testimonial.findUnique({
        where: { id },
        include: {
          caseStudy: true,
        },
      });
    },
    update(id, data) {
      return prisma.testimonial.update({
        where: { id },
        data: data as UpdateTestimonialInput,
      });
    },
    remove(id) {
      return prisma.testimonial.delete({ where: { id } });
    },
  },
  settings: {
    label: "Setting",
    createSchema: createSettingSchema,
    updateSchema: updateSettingSchema,
    async list(context) {
      const where: Prisma.SettingWhereInput = {
        ...(context.category ? { group: context.category } : {}),
        ...(context.search
          ? {
              OR: [
                { key: { contains: context.search, mode: queryMode } },
                { label: { contains: context.search, mode: queryMode } },
                { value: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.setting.findMany({
          where,
          orderBy: [{ group: "asc" }, { key: "asc" }],
          ...getPagination(context),
        }),
        prisma.setting.count({ where }),
      ]);

      return { items, total };
    },
    create(data) {
      return prisma.setting.create({ data: data as CreateSettingInput });
    },
    get(id) {
      return prisma.setting.findUnique({ where: { id } });
    },
    update(id, data) {
      return prisma.setting.update({
        where: { id },
        data: data as UpdateSettingInput,
      });
    },
    remove(id) {
      return prisma.setting.delete({ where: { id } });
    },
  },
  users: {
    label: "User",
    createSchema: createUserSchema,
    updateSchema: updateUserSchema,
    async list(context) {
      const where: Prisma.UserWhereInput = {
        ...(context.search
          ? {
              OR: [
                { email: { contains: context.search, mode: queryMode } },
                { name: { contains: context.search, mode: queryMode } },
              ],
            }
          : {}),
      };

      const [items, total] = await Promise.all([
        prisma.user.findMany({
          where,
          orderBy: { updatedAt: "desc" },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isActive: true,
            lastLoginAt: true,
            createdAt: true,
            updatedAt: true,
          },
          ...getPagination(context),
        }),
        prisma.user.count({ where }),
      ]);

      return { items, total };
    },
    async create(data) {
      const input = data as CreateUserInput;

      return prisma.user.create({
        data: {
          ...input,
          password: await bcrypt.hash(input.password, 12),
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    },
    get(id) {
      return prisma.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    },
    async update(id, data) {
      const input = data as UpdateUserInput;
      const { password, ...rest } = input;

      return prisma.user.update({
        where: { id },
        data: {
          ...rest,
          ...(password ? { password: await bcrypt.hash(password, 12) } : {}),
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    },
    remove(id) {
      return prisma.user.update({
        where: { id },
        data: { isActive: false },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          lastLoginAt: true,
          createdAt: true,
          updatedAt: true,
        },
      });
    },
  },
};

export function getAdminCollection(collection: string) {
  return collectionConfigs[collection];
}
