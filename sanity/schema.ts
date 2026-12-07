import { defineField, defineType } from "sanity"

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    defineField({ name: "completedMonth", title: "Completed month (1–12)", type: "number", validation: (r) => r.required().integer().min(1).max(12) }),
    defineField({ name: "completedYear", title: "Completed year", type: "number", validation: (r) => r.required().integer().min(2000) }),
    defineField({
      name: "images",
      description: "First image is the thumbnail. Drag to reorder.",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
      options: { layout: "grid" },
      validation: (r) => r.required().min(1),
    }),
  ],
  orderings: [{ title: "Newest first", name: "newest", by: [{ field: "completedYear", direction: "desc" }, { field: "completedMonth", direction: "desc" }] }],
  preview: { select: { title: "name", subtitle: "completedYear", media: "images.0" } },
})

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "oneLiner", type: "string" }),
    defineField({ name: "aboutMe", title: "About me", type: "text", rows: 4 }),
    defineField({ name: "linkedInUrl", title: "LinkedIn URL", type: "url" }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({ name: "resumePdf", title: "Resume PDF", type: "file", options: { accept: "application/pdf" } }),
    defineField({ name: "resumeImage", title: "Resume preview image", description: "A JPG/PNG export of the PDF, shown on the Resume page.", type: "image" }),
    defineField({ name: "resumeUpdated", title: "Resume updated", description: "Leave blank to use the date the PDF was uploaded.", type: "date" }),
  ],
})

export const schemaTypes = [project, siteSettings]
