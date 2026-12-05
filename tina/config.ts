import { defineConfig } from "tinacms";
import { siteTemplates } from "./site-templates";

export default defineConfig({
  branch:
    process.env.NEXT_PUBLIC_TINA_BRANCH?.trim() ||
    process.env.HEAD ||
    process.env.BRANCH ||
    "main",
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID?.trim() || null,
  token: process.env.TINA_TOKEN?.trim() || null,
  client: { skip: true },
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  telemetry: "disabled",
  schema: {
    collections: [
      {
        label: "Site content",
        name: "site",
        path: "content/site",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false, createFolder: false, createNestedFolder: false },
          router: ({ document }) => `/preview/site/${document._sys.filename}`,
        },
        templates: siteTemplates,
      },
    ],
  },
});
