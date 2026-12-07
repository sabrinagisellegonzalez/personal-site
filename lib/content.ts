import { createClient } from "next-sanity"
import { projectId, dataset, apiVersion } from "@/sanity/env"
import { featuredProjects } from "@/lib/projects"
import { branding, resume } from "@/lib/self"
import type { Project } from "@/types/project"

// fall back to local files if no project ID
const client = projectId ? createClient({ projectId, dataset, apiVersion, useCdn: true }) : null
const opts = { next: { revalidate: 60 } } 

export async function getProjects(): Promise<Project[]> {
  if (!client) return featuredProjects
  return client.fetch(
    `*[_type == "project"] | order(completedYear desc, completedMonth desc) {
      "id": _id, name, description, completedMonth, completedYear, "images": images[].asset->url
    }`,
    {},
    opts,
  )
}

export async function getBranding(): Promise<typeof branding> {
  if (!client) return branding
  const data = await client.fetch(`*[_id == "siteSettings"][0]{ aboutMe, oneLiner, linkedInUrl, instagramUrl }`, {}, opts)
  return data ?? branding
}

export async function getResume(): Promise<typeof resume> {
  if (!client) return resume
  const data = await client.fetch(
    `*[_id == "siteSettings"][0]{
      "pdfUrl": resumePdf.asset->url,
      "imageUrl": resumeImage.asset->url,
      "width": resumeImage.asset->metadata.dimensions.width,
      "height": resumeImage.asset->metadata.dimensions.height,
      "updated": coalesce(resumeUpdated, resumePdf.asset->_createdAt)
    }`,
    {},
    opts,
  )
  return data?.pdfUrl && data?.imageUrl ? data : resume
}
