import { AppError } from "../utils/app-error.js";

export function slugify(text) {
  const slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120)
    .replace(/-+$/g, "");
  return slug || "post";
}

function invalid(field, message) {
  return new AppError(400, "VALIDATION_ERROR", "One or more fields are invalid.", [
    { field, message },
  ]);
}

const blogStatuses = ["draft", "published", "archived"];
const adPlacements = ["home-hero", "sidebar", "blog-inline", "footer"];
const galleryCategories = ["campus", "classroom", "events", "students", "seminars"];

export const resourceDefinitions = {
  blogs: {
    label: "Blog",
    table: "blogs",
    searchFields: ["title", "slug", "category", "excerpt"],
    filterField: "status",
    listOmit: ["content"],
    uniqueField: { name: "slug", message: "This slug is already used by another post." },
    fields: [
      { name: "title", type: "string", required: true, max: 200 },
      {
        name: "slug",
        type: "string",
        max: 220,
        pattern: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
        patternMessage: "Use lowercase letters, numbers and hyphens only.",
      },
      { name: "excerpt", type: "text", max: 500, default: "" },
      { name: "content", type: "text", default: "" },
      { name: "coverImageUrl", type: "url", label: "Cover image" },
      { name: "coverImageAlt", type: "string", max: 200, label: "Cover image alt text" },
      { name: "category", type: "string", max: 80 },
      { name: "tags", type: "tags" },
      { name: "status", type: "enum", values: blogStatuses, default: "draft" },
      { name: "seoTitle", type: "string", max: 70, label: "SEO title" },
      { name: "seoDescription", type: "text", max: 170, label: "SEO description" },
      { name: "seoKeywords", type: "string", max: 300, label: "SEO keywords" },
      { name: "canonicalUrl", type: "url", label: "Canonical URL" },
      { name: "ogImageUrl", type: "url", label: "Social share image" },
      { name: "noIndex", type: "bool", default: false },
      { name: "authorId", type: "int", readOnly: true },
      { name: "readingMinutes", type: "int", readOnly: true },
      { name: "publishedAt", type: "datetime", readOnly: true },
    ],
    prepare(values, { existing, actor }) {
      if (values.status === "published" && !values.content?.trim()) {
        throw invalid("content", "Add content before publishing.");
      }

      const words = values.content.trim().split(/\s+/).filter(Boolean).length;
      const prepared = {
        slug: values.slug ?? existing?.slug ?? slugify(values.title),
        readingMinutes: Math.max(1, Math.ceil(words / 200)),
      };

      if (values.status === "published" && !existing?.publishedAt) {
        prepared.publishedAt = new Date().toISOString();
      }
      if (!existing) prepared.authorId = actor.id;

      return prepared;
    },
  },

  enquiries: {
    label: "Enquiry",
    table: "enquiries",
    searchFields: ["name", "email", "phone", "course", "city", "qualification"],
    fields: [
      { name: "name", type: "string", required: true, max: 120 },
      { name: "phone", type: "phone", required: true },
      { name: "email", type: "email", required: true },
      { name: "qualification", type: "string", required: true, max: 120 },
      { name: "course", type: "string", required: true, max: 160 },
      { name: "city", type: "string", max: 120 },
    ],
  },

  advertisements: {
    label: "Advertisement",
    table: "advertisements",
    searchFields: ["title", "placement"],
    filterField: "status",
    fields: [
      { name: "title", type: "string", required: true, max: 160 },
      { name: "imageUrl", type: "url", required: true, label: "Banner image" },
      { name: "linkUrl", type: "url", label: "Link" },
      { name: "placement", type: "enum", values: adPlacements, required: true },
      { name: "status", type: "enum", values: ["active", "inactive"], default: "active" },
      { name: "startsAt", type: "datetime" },
      { name: "endsAt", type: "datetime" },
    ],
    prepare(values) {
      if (values.startsAt && values.endsAt && values.endsAt < values.startsAt) {
        throw invalid("endsAt", "End date must be after the start date.");
      }
      return {};
    },
  },

  gallery: {
    label: "Gallery item",
    table: "gallery_items",
    searchFields: ["title", "caption"],
    filterField: "category",
    fields: [
      { name: "title", type: "string", required: true, max: 160 },
      { name: "imageUrl", type: "url", required: true, label: "Image" },
      { name: "caption", type: "text", max: 300 },
      { name: "category", type: "enum", values: galleryCategories, required: true },
      { name: "isFeatured", type: "bool", default: false },
    ],
  },

  testimonials: {
    label: "Testimonial",
    table: "testimonials",
    searchFields: ["name", "role", "text"],
    filterField: "status",
    orderBy: "display_order ASC, id ASC",
    fields: [
      { name: "name", type: "string", required: true, max: 120 },
      { name: "role", type: "string", required: true, max: 160 },
      { name: "rating", type: "int", required: true, min: 1, max: 5 },
      { name: "avatarUrl", type: "url", label: "Photo" },
      { name: "text", type: "text", required: true, max: 600, label: "Testimonial" },
      { name: "status", type: "enum", values: ["draft", "published"], default: "published" },
      { name: "displayOrder", type: "int", min: 0, max: 9999, default: 0 },
    ],
  },

  "video-testimonials": {
    label: "Video testimonial",
    table: "video_testimonials",
    searchFields: ["name", "role"],
    filterField: "status",
    orderBy: "display_order ASC, id ASC",
    fields: [
      { name: "name", type: "string", required: true, max: 120 },
      { name: "role", type: "string", required: true, max: 160 },
      {
        name: "videoUrl",
        type: "url",
        required: true,
        label: "Video link",
        allowedHosts: ["youtube.com", "youtu.be", "vimeo.com"],
        hostMessage: "Use a YouTube or Vimeo link.",
      },
      { name: "thumbnailUrl", type: "url", label: "Thumbnail" },
      { name: "status", type: "enum", values: ["draft", "published"], default: "published" },
      { name: "displayOrder", type: "int", min: 0, max: 9999, default: 0 },
    ],
  },

  activity: {
    label: "Activity",
    table: "activity_logs",
    readOnly: true,
    hasUpdatedAt: false,
    searchFields: ["actorEmail", "entity", "details"],
    filterField: "entity",
    fields: [
      { name: "actorEmail", type: "email", readOnly: true },
      { name: "action", type: "string", readOnly: true },
      { name: "entity", type: "string", readOnly: true },
      { name: "entityId", type: "string", readOnly: true },
      { name: "details", type: "string", readOnly: true },
    ],
  },
};
