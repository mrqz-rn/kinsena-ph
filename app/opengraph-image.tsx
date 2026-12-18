import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kinsena: Philippine payroll software, timekeeping & BIR 2316";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The card shown when the site is shared: logo, name and the headline, on white with a jade rule. */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/kinsena-mark-512.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fcfdfe", padding: "72px 80px", borderBottom: "14px solid #1a9e74" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <img src={logoSrc} width={72} height={72} style={{ borderRadius: 16 }} alt="" />
          <div style={{ fontSize: 44, fontWeight: 600, color: "#193250" }}>Kinsena</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 64, fontWeight: 600, color: "#1b2230", lineHeight: 1.08, maxWidth: 940 }}>
            Philippine payroll, from biometric logs to BIR 2316.
          </div>
          <div style={{ fontSize: 28, color: "#535c6b" }}>Timekeeping, payroll, 13th month, last pay and government reports.</div>
        </div>
      </div>
    ),
    size,
  );
}
