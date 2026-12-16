import type { z } from "zod";
import type {
  committeeSchema,
  documentSchema,
  eventSchema,
  formerPresidentSchema,
  galleryAlbumSchema,
  memberSchema,
  resourceSchema,
} from "@/schemas/content";

export type Member = z.infer<typeof memberSchema>;
export type Committee = z.infer<typeof committeeSchema>;
export type CommitteeMember = Committee["members"][number];
export type FormerPresident = z.infer<typeof formerPresidentSchema>;
export type OrgDocument = z.infer<typeof documentSchema>;
export type OrgEvent = z.infer<typeof eventSchema>;
export type GalleryAlbum = z.infer<typeof galleryAlbumSchema>;
export type CommunityResource = z.infer<typeof resourceSchema>;

export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  translationStatus: string;
  body: string;
};
