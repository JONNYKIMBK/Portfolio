import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";
import { getDictionary } from "@/i18n/dictionaries";
import { DEFAULT_LANG } from "@/lib/preferences";
import { OG_FEATURED_STACK, SITE_HOST } from "@/lib/seo";

const defaultDict = getDictionary(DEFAULT_LANG);

export const alt = `${PROFILE.name} — ${defaultDict.hero.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#090d16",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(56, 189, 248, 0.18), transparent 44%), radial-gradient(circle at 12% 92%, rgba(56, 189, 248, 0.08), transparent 42%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          border: "1px solid #1e293b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "#111827",
                border: "1px solid #334155",
                color: "#38bdf8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              JK
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "2px",
              }}
            >
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 600,
                  color: "#38bdf8",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                }}
              >
                Portfolio
              </span>
              <span
                style={{
                  fontSize: "16px",
                  color: "#94a3b8",
                }}
              >
                {PROFILE.location}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 18px",
              borderRadius: "9999px",
              backgroundColor: "#111827",
              border: "1px solid #1e293b",
              fontSize: "17px",
              color: "#94a3b8",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#38bdf8",
              }}
            />
            <span>{SITE_HOST}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: "74px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: "#f8fafc",
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#38bdf8",
              letterSpacing: "-0.01em",
            }}
          >
            {defaultDict.hero.role}
          </div>
          <div
            style={{
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#94a3b8",
            }}
          >
            {defaultDict.meta.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {OG_FEATURED_STACK.map((skill) => (
              <div
                key={skill}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 18px",
                  borderRadius: "10px",
                  backgroundColor: "#111827",
                  border: "1px solid #334155",
                  color: "#f8fafc",
                  fontSize: "19px",
                  fontWeight: 500,
                }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
