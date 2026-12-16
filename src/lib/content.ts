import fs from "node:fs";
import path from "node:path";
import type { Locale } from "@/config/site";
import { parseFrontmatter } from "@/lib/markdown";
import {
  committeesFileSchema,
  documentsFileSchema,
  eventsFileSchema,
  formerPresidentsFileSchema,
  galleryFileSchema,
  membersFileSchema,
  organizationSchema,
  resourcesFileSchema,
  socialLinksFileSchema,
} from "@/schemas/content";
import type { NewsArticle } from "@/types/content";
import committeesJson from "@/data/committees.json";
import documentsJson from "@/data/documents.json";
import eventsJson from "@/data/events.json";
import formerJson from "@/data/former-presidents.json";
import galleryJson from "@/data/gallery.json";
import membersJson from "@/data/members.json";
import organizationJson from "@/data/organization.json";
import resourcesJson from "@/data/resources.json";
import socialJson from "@/data/social-links.json";

export const organization = organizationSchema.parse(organizationJson);
export const members = membersFileSchema.parse(membersJson).members;
export const committees = committeesFileSchema.parse(committeesJson).committees;
export const formerPresidents = formerPresidentsFileSchema.parse(formerJson);
export const documents = documentsFileSchema.parse(documentsJson).documents;
export const events = eventsFileSchema.parse(eventsJson).events;
export const albums = galleryFileSchema.parse(galleryJson).albums;
export const resources = resourcesFileSchema.parse(resourcesJson).resources;
export const socialLinks = socialLinksFileSchema.parse(socialJson);

export function getNews(locale: Locale): NewsArticle[] {
  const dir = path.join(process.cwd(), "src/content", locale, "news");
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(dir, file), "utf8");
      const { data, body } = parseFrontmatter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title ?? file,
        date: data.date ?? "",
        category: data.category ?? "announcement",
        summary: data.summary ?? "",
        translationStatus: data.translationStatus ?? "unknown",
        body,
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNewsArticle(locale: Locale, slug: string) {
  return getNews(locale).find((article) => article.slug === slug) ?? null;
}

export function getPageMarkdown(locale: Locale, name: string) {
  const file = path.join(process.cwd(), "src/content", locale, `${name}.md`);
  return parseFrontmatter(fs.readFileSync(file, "utf8"));
}

export function currentCommittee() {
  return committees.find((committee) => committee.id === "executive-2026") ?? committees[0];
}
