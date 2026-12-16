import { z } from "zod";

export const localized = z.object({
  en: z.string().min(1),
  bn: z.string().min(1),
});

export const memberSchema = z.object({
  id: z.string().min(1),
  registrationNumber: z.string().min(1),
  name: z.string().min(1),
  photo: z.string().startsWith("/images/"),
  sourceUrl: z.string().url(),
  notes: z.array(z.string()),
});

export const committeeMemberSchema = z.object({
  id: z.string().min(1),
  role: localized,
  name: z.string().min(1),
  photo: z.string().startsWith("/images/"),
  memberId: z.string().nullable(),
  notes: z.array(z.string()),
});

export const committeeSchema = z.object({
  id: z.string().min(1),
  year: z.number().int().nullable(),
  title: localized,
  summary: localized,
  sourceUrl: z.string().url(),
  poster: z.string().nullable(),
  members: z.array(committeeMemberSchema).min(1),
});

export const formerPresidentSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  photo: z.string().startsWith("/images/"),
  order: z.number().int(),
  memberId: z.string().nullable(),
  notes: z.array(z.string()),
});

export const documentSchema = z.object({
  id: z.string().min(1),
  title: localized,
  description: localized,
  category: z.enum(["constitution", "forms", "magazines", "meetings", "events"]),
  file: z.string().startsWith("/documents/"),
  language: z.enum(["bn", "en", "unknown"]),
  publishedOn: z.string().nullable(),
  official: z.boolean(),
  sourceUrl: z.string().url().nullable(),
});

export const eventSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: localized,
  summary: localized,
  date: z.string().nullable(),
  year: z.number().int(),
  datePrecision: z.enum(["day", "year"]),
  held: z.boolean(),
  location: localized.nullable(),
  image: z.string().nullable(),
  video: z.string().nullable(),
  sourceUrl: z.string().url(),
});

export const galleryImageSchema = z.object({
  id: z.string().min(1),
  src: z.string().startsWith("/images/"),
  alt: localized,
  caption: localized.nullable(),
});

export const galleryAlbumSchema = z.object({
  id: z.string().min(1),
  title: localized,
  description: localized,
  year: z.number().int().nullable(),
  cover: z.string().startsWith("/images/"),
  images: z.array(galleryImageSchema).min(1),
});

export const resourceSchema = z.object({
  id: z.string().min(1),
  title: localized,
  description: localized,
  href: z.string().min(1),
  external: z.boolean(),
  verifyBeforeUse: z.boolean(),
});

export const organizationSchema = z.object({
  legalName: z.string(),
  bengaliName: z.string(),
  established: z.number(),
  slogan: localized,
  motto: localized,
  logo: z.string(),
  welcome: localized,
  address: z.object({
    line1: z.string(),
    city: z.string(),
    state: z.string(),
    postalCode: z.string(),
  }),
  phone: z.null(),
  email: z.null(),
});

export const membersFileSchema = z.object({ members: z.array(memberSchema) });
export const committeesFileSchema = z.object({ committees: z.array(committeeSchema) });
export const formerPresidentsFileSchema = z.object({
  poster: z.string(),
  termYearsPublished: z.boolean(),
  people: z.array(formerPresidentSchema),
});
export const documentsFileSchema = z.object({ documents: z.array(documentSchema) });
export const eventsFileSchema = z.object({ events: z.array(eventSchema) });
export const galleryFileSchema = z.object({ albums: z.array(galleryAlbumSchema) });
export const resourcesFileSchema = z.object({ resources: z.array(resourceSchema) });
export const socialLinksFileSchema = z.object({
  links: z.array(z.object({ id: z.string(), label: z.string(), href: z.string().url() })),
  note: z.string(),
});
