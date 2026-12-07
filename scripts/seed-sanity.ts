// One-time import of lib/projects.ts + lib/self.ts into Sanity.
// Run: npx sanity login && npx sanity exec scripts/seed-sanity.ts --with-user-token
// Safe to re-run: documents are replaced, and identical images are deduped by Sanity.
import { createReadStream } from "node:fs"
import { basename } from "node:path"
import { getCliClient } from "sanity/cli"
import { featuredProjects } from "../lib/projects"
import { branding, resume } from "../lib/self"
import { apiVersion } from "../sanity/env"

const client = getCliClient({ apiVersion })

async function main() {
  const pdf = await client.assets.upload("file", createReadStream(`public${resume.pdfUrl}`), { filename: basename(resume.pdfUrl) })
  const img = await client.assets.upload("image", createReadStream(`public${resume.imageUrl}`), { filename: basename(resume.imageUrl) })
  await client.createOrReplace({
    _id: "siteSettings",
    _type: "siteSettings",
    ...branding,
    resumePdf: { _type: "file", asset: { _type: "reference", _ref: pdf._id } },
    resumeImage: { _type: "image", asset: { _type: "reference", _ref: img._id } },
    resumeUpdated: resume.updated,
  })
  console.log("✓ Site Settings")

  for (const p of featuredProjects) {
    const images = []
    for (const [i, path] of p.images.entries()) {
      const asset = await client.assets.upload("image", createReadStream(`public${path}`), { filename: basename(path) })
      images.push({ _type: "image", _key: `img${i}`, asset: { _type: "reference", _ref: asset._id } })
    }
    const { name, description, completedMonth, completedYear } = p
    await client.createOrReplace({ _id: p.id, _type: "project", name, description, completedMonth, completedYear, images })
    console.log(`✓ ${p.name} (${images.length} images)`)
  }
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
