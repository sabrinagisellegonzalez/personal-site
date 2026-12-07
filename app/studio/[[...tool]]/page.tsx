"use client"

import { NextStudio } from "next-sanity/studio"
import config from "@/sanity.config"

export default function StudioPage() {
  if (!config.projectId) {
    return <p className="p-32 text-center">Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local to use the Studio.</p>
  }
  return (
    <div className="fixed inset-0 z-[200]">
      <NextStudio config={config} />
    </div>
  )
}
