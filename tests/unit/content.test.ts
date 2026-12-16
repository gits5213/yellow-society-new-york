import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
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
import committees from "@/data/committees.json";
import documents from "@/data/documents.json";
import events from "@/data/events.json";
import former from "@/data/former-presidents.json";
import gallery from "@/data/gallery.json";
import members from "@/data/members.json";
import organization from "@/data/organization.json";
import resources from "@/data/resources.json";
import social from "@/data/social-links.json";

const root = path.resolve(__dirname, "../..");

function publicFile(urlPath: string) {
  return path.join(root, "public", urlPath);
}

describe("published content", () => {
  const memberFile = membersFileSchema.parse(members);
  const committeeFile = committeesFileSchema.parse(committees);
  const formerFile = formerPresidentsFileSchema.parse(former);
  const documentFile = documentsFileSchema.parse(documents);
  const eventFile = eventsFileSchema.parse(events);
  const galleryFile = galleryFileSchema.parse(gallery);

  it("accepts the organization, resources, and social files", () => {
    expect(organizationSchema.parse(organization).established).toBe(1994);
    expect(resourcesFileSchema.parse(resources).resources.length).toBeGreaterThan(0);
    expect(socialLinksFileSchema.parse(social).links).toEqual([]);
  });

  it("keeps registration numbers unique", () => {
    const numbers = memberFile.members.map((member) => member.registrationNumber);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it("does not include template placeholder names", () => {
    const blob = JSON.stringify({ members, committees, former });
    expect(blob).not.toMatch(/Alexandra Monroe|Michael Tran|Sofia Delgado|Jamal Roberts/);
  });

  it("points published images and documents at local files", () => {
    const paths = [
      ...memberFile.members.map((member) => member.photo),
      ...committeeFile.committees.flatMap((committee) => [
        committee.poster,
        ...committee.members.map((member) => member.photo),
      ]),
      formerFile.poster,
      ...formerFile.people.map((person) => person.photo),
      ...documentFile.documents.map((document) => document.file),
      ...eventFile.events.flatMap((event) => [event.image, event.video]),
      ...galleryFile.albums.flatMap((album) => [
        album.cover,
        ...album.images.map((image) => image.src),
      ]),
    ].filter((item): item is string => Boolean(item));

    const missing = paths.filter((item) => !fs.existsSync(publicFile(item)));
    expect(missing).toEqual([]);
  });
});
