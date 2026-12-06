import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { site } from "@/config/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // ImageResponse has its own renderer; read the same palette as the page.
  const css = await readFile("src/app/globals.css", "utf8");
  const token = (name: string) => {
    const match = css.match(new RegExp(`--${name}:\\s*(#[\\da-fA-F]+);`));
    if (!match) throw new Error(`Missing Open Graph color: ${name}`);
    return match[1];
  };

  return new ImageResponse(
    <div style={{
      display: "flex", flexDirection: "column", justifyContent: "center",
      width: "100%", height: "100%", padding: "100px",
      background: token("ink"), color: token("dark-ink"),
    }}>
      <div style={{ width: 92, height: 2, background: token("champagne"), marginBottom: 40 }} />
      <div style={{ fontSize: 90, fontWeight: 600, letterSpacing: -4 }}>{site.name}</div>
      <div style={{ fontSize: 34, marginTop: 24, color: token("dark-muted") }}>{site.tagline}</div>
    </div>,
    size,
  );
}
