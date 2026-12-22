import { ImageResponse } from "next/og";
import { SITE_URL, dictionaries } from "@/lib/seo";

export const alt = "Ali Ayman — Full-Stack Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// Text-based card in the site palette (--color-paper / --color-ink /
// --color-accent). Latin text only: the default ImageResponse font has no
// Arabic glyphs, so the name/role stay in English on both locales. Tech
// names (Next.js, TypeScript, ...) are Latin in both dictionaries too.
export default async function Image({ params }) {
  const { locale } = await params;
  const dict = dictionaries[locale] ?? dictionaries.en;
  const techs = dict?.hero?.techs ?? [];
  const domain = SITE_URL.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "72px 88px",
          backgroundColor: "#FAF6F0",
          color: "#2C2C2C",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 120,
            height: 10,
            borderRadius: 999,
            backgroundColor: "#D4A373",
            marginBottom: 36,
          }}
        />
        <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1.05 }}>
          Ali Ayman
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 46,
            fontWeight: 600,
            color: "#A9743F",
            marginTop: 18,
          }}
        >
          Full-Stack Developer
        </div>
        <div style={{ display: "flex", marginTop: 44 }}>
          {techs.slice(0, 4).map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                fontSize: 26,
                fontWeight: 600,
                color: "#2C2C2C",
                border: "2px solid #D8CBB9",
                borderRadius: 999,
                padding: "10px 22px",
                marginRight: 14,
                backgroundColor: "#FFFFFF",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 28,
            color: "#888888",
            marginTop: 40,
          }}
        >
          {domain}
        </div>
      </div>
    ),
    { ...size },
  );
}
