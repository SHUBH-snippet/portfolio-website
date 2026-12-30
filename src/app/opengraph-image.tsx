import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { config } from "@/data/config";
import { SKILLS } from "@/data/constants";

export const alt = `${config.author}, ${config.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const keys = await Promise.all(
    Object.values(SKILLS)
      .slice(0, 16)
      .map(async (skill) => ({
        color: skill.keyboardColor,
        src: `data:image/svg+xml;base64,${(
          await readFile(path.join(process.cwd(), "public", skill.keyboardIcon))
        ).toString("base64")}`,
      })),
  );
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 70px", background: "#020817", color: "#f8fafc" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, display: "flex", flexDirection: "column" }}>
            {config.author.split(" ").map((word) => <span key={word}>{word}</span>)}
          </div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#94a3b8" }}>{config.tagline}</div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", width: 500, gap: 14, padding: 20, borderRadius: 34, background: "#171819", border: "2px solid #2a2d31" }}>
          {keys.map((key) => (
            <div key={key.src} style={{ width: 103, height: 103, borderRadius: 22, background: key.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={key.src} width={54} height={54} alt="" />
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
