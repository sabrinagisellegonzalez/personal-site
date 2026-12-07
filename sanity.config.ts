import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { projectId, dataset } from "./sanity/env"
import { schemaTypes } from "./sanity/schema"

export default defineConfig({
  basePath: "/studio",
  title: "Sabrina Giselle Portfolio",
  projectId,
  dataset,
  schema: {
    types: schemaTypes,
    templates: (t) => t.filter(({ schemaType }) => schemaType !== "siteSettings"),
  },
  plugins: [
    structureTool({
      structure: (S) =>
        S.list().title("Content").items([
          S.listItem().title("Site Settings").id("siteSettings")
            .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
          S.documentTypeListItem("project").title("Projects"),
        ]),
    }),
  ],
})
