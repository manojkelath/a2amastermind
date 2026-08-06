"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

// A client component so Studio's browser-only dependency graph (which
// calls React.createContext internally) never gets evaluated under
// Next's server/RSC module graph during the build's page-data pass.
// Metadata can't be exported from a client component, so the studio
// route just falls back to the root layout's default title/description.
export default function StudioPage() {
  return <NextStudio config={config} />;
}
