import { siteTemplates } from "../../tina/site-templates";
import type { TinaField } from "tinacms";
import type { Section } from "@/config/landing-content";

function selection(fields: TinaField[]): string {
  return fields.map((field) => {
    if (field.type === "object" && field.fields) {
      return `${field.name} { __typename ${selection(field.fields)} }`;
    }
    return field.name;
  }).join("\n");
}

export function previewQuery(section: Section) {
  const template = siteTemplates.find(({ name }) => name === section);
  if (!template) throw new Error(`Missing Tina template: ${section}`);
  const typename = `Site${section[0].toUpperCase()}${section.slice(1)}`;
  return {
    typename,
    variables: { relativePath: `${section}.json` },
    query: `query LandingPreview($relativePath: String!) {
      site(relativePath: $relativePath) {
        __typename
        ... on ${typename} {
          id
          _sys { filename relativePath }
          ${selection(template.fields)}
        }
      }
    }`,
  };
}

// Incomplete controls may send nulls while the editor is typing. Keep public
// defaults for missing required values without losing edits such as 0 or "".
export function previewValues(original: unknown, update: unknown): unknown {
  if (Array.isArray(original)) {
    if (!Array.isArray(update)) return original;
    return update.filter((item) => item != null).map((item, index) =>
      previewValues(original[index] ?? original[0], item),
    );
  }
  if (original && typeof original === "object") {
    if (!update || typeof update !== "object") return original;
    const values = update as Record<string, unknown>;
    return Object.fromEntries(Object.entries(original).map(([key, value]) =>
      [key, previewValues(value, values[key])],
    ));
  }
  return update != null && (original === undefined || typeof update === typeof original)
    ? update
    : original;
}
