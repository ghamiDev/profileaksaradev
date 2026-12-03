"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/language-context";
import type { Language } from "@/lib/translations";

const LANG_OPTIONS: Array<{ code: Language; label: string; title: string }> = [
  { code: "id", label: "ID", title: "Bahasa Indonesia" },
  { code: "en", label: "EN", title: "English" },
  { code: "ja", label: "JP", title: "日本語" },
];

export default function Home() {
  const { lang, setLang, t } = useLanguage();
  const [formData, setFormData] = useState({
    nama: "",
    usaha: "",
    email: "",
    jenisIndex: 0,
    cerita: "",
  });

  const selectedJenis =
    t.contact.appTypes[formData.jenisIndex] ?? t.contact.appTypes[0];

  const getWaLink = () => {
    const msg = t.contact.waGreeting({
      nama: formData.nama,
      usaha: formData.usaha,
      email: formData.email,
      jenis: selectedJenis,
      cerita: formData.cerita,
    });
    return "https://wa.me/6285725531089?text=" + encodeURIComponent(msg);
  };

  return (
    <div
      id="top"
      style={{
        ["--primary" as string]: "#2B3990",
        ["--ink" as string]: "#0F1535",
        ["--muted" as string]: "#4A5170",
        ["--line" as string]: "#DADDEB",
        ["--soft" as string]: "#EEF0FA",
        ["--accent" as string]: "#C2410C",
        width: "100%",
        background: "#F7F7F4",
        color: "var(--ink)",
        fontFamily: "Inter, 'Noto Sans JP', system-ui, sans-serif",
        fontSize: "16px",
        lineHeight: "1.6",
      }}
    >
      {/* NAVBAR */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          background: "rgba(247,247,244,0.94)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px 24px",
          }}
        >
          <a
            className="brand"
            href="#top"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              textDecoration: "none",
              color: "var(--ink)",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "9px",
                background: "var(--primary)",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontWeight: 700,
                fontSize: "20px",
              }}
            >
              A
            </div>
            <div
              style={{
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontWeight: 700,
                fontSize: "20px",
                letterSpacing: "0.02em",
              }}
            >
              AKSARA DEV
            </div>
          </a>
          <nav
            className="nav-links"
            aria-label={t.nav.menuAria}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 22px",
              fontSize: "15px",
            }}
          >
            <a href="#layanan" style={{ textDecoration: "none", color: "var(--muted)" }}>
              {t.nav.services}
            </a>
            <a href="#proses" style={{ textDecoration: "none", color: "var(--muted)" }}>
              {t.nav.process}
            </a>
            <a href="#teknologi" style={{ textDecoration: "none", color: "var(--muted)" }}>
              {t.nav.tech}
            </a>
            <a href="#industri" style={{ textDecoration: "none", color: "var(--muted)" }}>
              {t.nav.industries}
            </a>
            <a href="#portofolio" style={{ textDecoration: "none", color: "var(--muted)" }}>
              {t.nav.portfolio}
            </a>
          </nav>
          <div
            className="nav-cta"
            style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "10px" }}
          >
            <div className="lang-switcher" role="group" aria-label={t.nav.langAria}>
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  title={opt.title}
                  aria-pressed={lang === opt.code}
                  onClick={() => setLang(opt.code)}
                  className={lang === opt.code ? "lang-btn active" : "lang-btn"}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <a
              className="hide-m"
              href="#layanan"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "0 18px",
                borderRadius: "10px",
                border: "1.5px solid var(--primary)",
                color: "var(--primary)",
                fontWeight: 600,
                fontSize: "15px",
                textDecoration: "none",
              }}
            >
              {t.nav.viewServices}
            </a>
            <a
              href="#kontak"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                padding: "0 18px",
                borderRadius: "10px",
                background: "var(--primary)",
                color: "#fff",
                fontWeight: 600,
                fontSize: "15px",
                textDecoration: "none",
              }}
            >
              {t.nav.consultShort}
              {t.nav.consultExtra ? (
                <span className="hide-xs">{t.nav.consultExtra}</span>
              ) : null}
            </a>
          </div>
        </div>
      </div>

      {/* HERO */}
      <div style={{ padding: "80px 24px 96px" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "56px",
          }}
        >
          <div style={{ flex: "1 1 480px", minWidth: 0 }}>
            <p
              style={{
                fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
                fontSize: "13px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--primary)",
                fontWeight: 500,
                margin: "0 0 20px",
              }}
            >
              {t.hero.eyebrow}
            </p>
            <h1
              style={{
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontSize: "clamp(36px, 5.5vw, 60px)",
                lineHeight: 1.08,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                margin: "0 0 24px",
              }}
            >
              {t.hero.title}
            </h1>
            <p
              style={{
                fontSize: "19px",
                color: "var(--muted)",
                margin: "0 0 32px",
                maxWidth: "560px",
              }}
            >
              {t.hero.subtitle}
            </p>
            <div
              className="hero-cta"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "36px",
              }}
            >
              <a
                href="#kontak"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "52px",
                  padding: "0 28px",
                  borderRadius: "10px",
                  background: "var(--primary)",
                  color: "#fff",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {t.hero.ctaPrimary}
              </a>
              <a
                href="#proses"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: "52px",
                  padding: "0 28px",
                  borderRadius: "10px",
                  border: "1.5px solid var(--primary)",
                  color: "var(--primary)",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {t.hero.pills.map((pill) => (
                <span
                  key={pill}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "999px",
                    background: "var(--soft)",
                    color: "var(--primary)",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          {/* hero mockup */}
          <div
            className="hero-visual"
            style={{
              flex: "1 1 440px",
              minWidth: 0,
              position: "relative",
              padding: "0 0 56px",
            }}
          >
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: "16px",
                boxShadow: "0 24px 60px rgba(15,21,53,0.12)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 16px",
                  borderBottom: "1px solid var(--line)",
                  background: "#FAFAFC",
                }}
              >
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#D5D8E6",
                  }}
                />
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#D5D8E6",
                  }}
                />
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#D5D8E6",
                  }}
                />
                <div
                  style={{
                    marginLeft: "10px",
                    padding: "3px 14px",
                    borderRadius: "999px",
                    background: "#fff",
                    border: "1px solid var(--line)",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    color: "var(--muted)",
                  }}
                >
                  {t.hero.mockupUrl}
                </div>
              </div>
              <div style={{ padding: "22px" }}>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                    }}
                  >
                    {t.hero.mockupTitle}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                    {t.hero.mockupSample}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      flex: "1 1 90px",
                      background: "var(--soft)",
                      borderRadius: "12px",
                      padding: "12px 14px",
                    }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {t.hero.statToday}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "26px",
                      }}
                    >
                      128
                    </div>
                  </div>
                  <div
                    style={{
                      flex: "1 1 90px",
                      background: "var(--soft)",
                      borderRadius: "12px",
                      padding: "12px 14px",
                    }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {t.hero.statPending}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "26px",
                      }}
                    >
                      14
                    </div>
                  </div>
                  <div
                    style={{
                      flex: "1 1 90px",
                      background: "var(--soft)",
                      borderRadius: "12px",
                      padding: "12px 14px",
                    }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>
                      {t.hero.statDone}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 700,
                        fontSize: "26px",
                      }}
                    >
                      114
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      padding: "10px 14px",
                      border: "1px solid var(--line)",
                      borderRadius: "10px",
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "13px",
                      }}
                    >
                      ORD-2026-0128
                    </span>
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: "999px",
                        background: "#E5E9FF",
                        color: "#2B3990",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {t.hero.statusNew}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      padding: "10px 14px",
                      border: "1px solid var(--line)",
                      borderRadius: "10px",
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "13px",
                      }}
                    >
                      ORD-2026-0127
                    </span>
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: "999px",
                        background: "#FFEFD5",
                        color: "#8A4B00",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {t.hero.statusProcessing}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "8px",
                      padding: "10px 14px",
                      border: "1px solid var(--line)",
                      borderRadius: "10px",
                      fontSize: "14px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "13px",
                      }}
                    >
                      ORD-2026-0126
                    </span>
                    <span
                      style={{
                        padding: "2px 10px",
                        borderRadius: "999px",
                        background: "#DDF5E6",
                        color: "#14633A",
                        fontSize: "12px",
                        fontWeight: 600,
                      }}
                    >
                      {t.hero.statusCompleted}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {/* phone overlay */}
            <div
              className="phone"
              style={{
                position: "absolute",
                right: "12px",
                bottom: 0,
                width: "150px",
                background: "var(--ink)",
                borderRadius: "22px",
                padding: "8px",
                boxShadow: "0 18px 40px rgba(15,21,53,0.28)",
              }}
            >
              <div
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "14px 12px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                  }}
                >
                  {t.hero.phoneTitle}
                </div>
                <div
                  style={{
                    height: "8px",
                    borderRadius: "4px",
                    background: "var(--soft)",
                  }}
                />
                <div
                  style={{
                    height: "8px",
                    width: "70%",
                    borderRadius: "4px",
                    background: "var(--soft)",
                  }}
                />
                <div
                  style={{
                    marginTop: "4px",
                    padding: "8px 0",
                    borderRadius: "8px",
                    background: "var(--primary)",
                    color: "#fff",
                    textAlign: "center",
                    fontSize: "12px",
                    fontWeight: 600,
                  }}
                >
                  {t.hero.phoneBtn}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STATS */}
      <div style={{ background: "var(--soft)", padding: "48px 24px" }}>
        <div
          className="stats"
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "32px",
          }}
        >
          {t.stats.map((stat) => (
            <div key={stat.label} style={{ flex: "1 1 200px" }}>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "44px",
                  lineHeight: 1.1,
                  color: "var(--primary)",
                }}
              >
                {stat.value}
              </div>
              <div style={{ color: "var(--muted)", fontSize: "15px" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* KENAPA */}
      <div style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.whyUs.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              maxWidth: "760px",
            }}
          >
            {t.whyUs.title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "var(--muted)",
              margin: "0 0 48px",
              maxWidth: "680px",
            }}
          >
            {t.whyUs.subtitle}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {t.whyUs.items.map((item) => (
              <div
                key={item.number}
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "16px",
                  padding: "28px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--accent)",
                    marginBottom: "14px",
                  }}
                >
                  {item.number}
                </div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontSize: "21px",
                    lineHeight: 1.25,
                    margin: "0 0 10px",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "15px" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LAYANAN */}
      <div
        id="layanan"
        style={{
          padding: "96px 24px",
          background: "#fff",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.services.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              maxWidth: "760px",
            }}
          >
            {t.services.title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "var(--muted)",
              margin: "0 0 48px",
              maxWidth: "680px",
            }}
          >
            {t.services.subtitle}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {t.services.items.map((svc) => (
              <div
                key={svc.badge}
                style={{
                  background: "#F7F7F4",
                  border: "1px solid var(--line)",
                  borderRadius: "16px",
                  padding: "28px",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    padding: "3px 10px",
                    borderRadius: "6px",
                    background: "var(--primary)",
                    color: "#fff",
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "12px",
                    fontWeight: 500,
                    letterSpacing: "0.06em",
                    marginBottom: "16px",
                  }}
                >
                  {svc.badge}
                </div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontSize: "21px",
                    lineHeight: 1.25,
                    margin: "0 0 10px",
                  }}
                >
                  {svc.title}
                </h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "15px" }}>
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>

          <div
            className="cta-band"
            style={{
              marginTop: "32px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "20px",
              background: "var(--soft)",
              borderRadius: "16px",
              padding: "28px 32px",
            }}
          >
            <div style={{ flex: "1 1 320px" }}>
              <h3
                style={{
                  fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                  fontSize: "22px",
                  margin: "0 0 6px",
                }}
              >
                {t.services.ctaTitle}
              </h3>
              <p style={{ margin: 0, color: "var(--muted)" }}>
                {t.services.ctaDesc}
              </p>
            </div>
            <a
              href="#kontak"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "48px",
                padding: "0 24px",
                borderRadius: "10px",
                background: "var(--primary)",
                color: "#fff",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {t.services.ctaBtn}
            </a>
          </div>
        </div>
      </div>

      {/* PROSES */}
      <div
        id="proses"
        style={{
          padding: "96px 24px",
          background: "var(--ink)",
          color: "#E7E9F8",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#9FB0FF",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.process.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              maxWidth: "760px",
              color: "#fff",
            }}
          >
            {t.process.title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "#AEB4D6",
              margin: "0 0 48px",
              maxWidth: "680px",
            }}
          >
            {t.process.subtitle}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {t.process.steps.map((step) => (
              <div
                key={step.number}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  borderRadius: "16px",
                  padding: "28px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#9FB0FF",
                    marginBottom: "12px",
                  }}
                >
                  {step.number}
                </div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontSize: "21px",
                    lineHeight: 1.25,
                    margin: "0 0 10px",
                    color: "#fff",
                  }}
                >
                  {step.title}
                </h3>
                <p style={{ margin: 0, color: "#AEB4D6", fontSize: "15px" }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: "32px",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.14)",
              borderRadius: "16px",
              padding: "32px",
            }}
          >
            <h3
              style={{
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontSize: "22px",
                margin: "0 0 16px",
                color: "#fff",
              }}
            >
              {t.process.handoverTitle}
            </h3>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "14px 40px",
                color: "#E7E9F8",
              }}
            >
              {t.process.handoverItems.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flex: "1 1 240px",
                  }}
                >
                  <span
                    style={{
                      width: "8px",
                      height: "8px",
                      background: "#9FB0FF",
                      borderRadius: "2px",
                    }}
                  />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* TEKNOLOGI */}
      <div id="teknologi" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.tech.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              maxWidth: "760px",
            }}
          >
            {t.tech.title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "var(--muted)",
              margin: "0 0 48px",
              maxWidth: "680px",
            }}
          >
            {t.tech.subtitle}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "32px" }}>
            <div
              style={{
                flex: "1 1 440px",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {t.tech.categories.map((cat) => (
                <div
                  key={cat.title}
                  style={{
                    background: "#fff",
                    border: "1px solid var(--line)",
                    borderRadius: "16px",
                    padding: "22px 24px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                      fontWeight: 700,
                      fontSize: "17px",
                      marginBottom: "12px",
                    }}
                  >
                    {cat.title}
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {cat.items.map((techName) => (
                      <span
                        key={techName}
                        style={{
                          padding: "5px 12px",
                          borderRadius: "8px",
                          background: "var(--soft)",
                          color: "var(--primary)",
                          fontFamily: "'JetBrains Mono', monospace",
                          fontSize: "13px",
                          fontWeight: 500,
                        }}
                      >
                        {techName}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ flex: "1 1 440px", minWidth: 0 }}>
              <div
                style={{
                  background: "var(--ink)",
                  borderRadius: "16px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    gap: "10px",
                    padding: "14px 20px",
                    borderBottom: "1px solid rgba(255,255,255,0.12)",
                  }}
                >
                  <span
                    style={{
                      padding: "2px 10px",
                      borderRadius: "6px",
                      background: "#9FB0FF",
                      color: "var(--ink)",
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "12px",
                      fontWeight: 500,
                    }}
                  >
                    POST
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "13px",
                      color: "#E7E9F8",
                    }}
                  >
                    /api/v1/orders
                  </span>
                </div>
                <pre
                  style={{
                    margin: 0,
                    padding: "20px",
                    overflowX: "auto",
                    fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
                    fontSize: "13px",
                    lineHeight: 1.7,
                    color: "#E7E9F8",
                  }}
                >
                  {t.tech.codeSample}
                </pre>
              </div>
              <p
                style={{
                  margin: "16px 0 0",
                  color: "var(--muted)",
                  fontSize: "15px",
                }}
              >
                {t.tech.apiNote}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* INDUSTRI */}
      <div
        id="industri"
        style={{
          padding: "96px 24px",
          background: "#fff",
          borderTop: "1px solid var(--line)",
          borderBottom: "1px solid var(--line)",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.industries.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 16px",
              maxWidth: "760px",
            }}
          >
            {t.industries.title}
          </h2>
          <p
            style={{
              fontSize: "18px",
              color: "var(--muted)",
              margin: "0 0 48px",
              maxWidth: "680px",
            }}
          >
            {t.industries.subtitle}
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "20px",
            }}
          >
            {t.industries.items.map((ind) => (
              <div
                key={ind.title}
                style={{
                  background: "#F7F7F4",
                  border: "1px solid var(--line)",
                  borderRadius: "16px",
                  padding: "28px",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontSize: "21px",
                    lineHeight: 1.25,
                    margin: "0 0 10px",
                  }}
                >
                  {ind.title}
                </h3>
                <p style={{ margin: 0, color: "var(--muted)", fontSize: "15px" }}>
                  {ind.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PORTOFOLIO */}
      <div id="portofolio" style={{ padding: "96px 24px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--primary)",
              fontWeight: 500,
              margin: "0 0 16px",
            }}
          >
            {t.portfolio.eyebrow}
          </p>
          <h2
            style={{
              fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
              fontSize: "clamp(30px, 4vw, 44px)",
              lineHeight: 1.15,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              margin: "0 0 48px",
              maxWidth: "760px",
            }}
          >
            {t.portfolio.title}
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "20px",
            }}
          >
            {t.portfolio.projects.map((proj) => (
              <div
                key={proj.title}
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: "16px",
                  padding: "26px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                    fontSize: "21px",
                    lineHeight: 1.25,
                    margin: 0,
                  }}
                >
                  {proj.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    color: "var(--muted)",
                    fontSize: "15px",
                    flex: 1,
                  }}
                >
                  {proj.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "4px 10px",
                        borderRadius: "6px",
                        background: "var(--soft)",
                        color: "var(--primary)",
                        fontFamily: "'JetBrains Mono', 'Noto Sans JP', monospace",
                        fontSize: "12px",
                        fontWeight: 500,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={proj.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    minHeight: "44px",
                    padding: "0 20px",
                    borderRadius: "10px",
                    border: "1.5px solid var(--primary)",
                    color: "var(--primary)",
                    fontWeight: 600,
                    fontSize: "15px",
                    textDecoration: "none",
                  }}
                >
                  {t.portfolio.openDemo}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* KONTAK */}
      <div
        id="kontak"
        style={{
          padding: "96px 24px",
          background: "var(--primary)",
          color: "#fff",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "56px",
          }}
        >
          <div style={{ flex: "1 1 420px", minWidth: 0 }}>
            <h2
              style={{
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontSize: "clamp(30px, 4vw, 44px)",
                lineHeight: 1.15,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                margin: "0 0 16px",
                color: "#fff",
              }}
            >
              {t.contact.title}
            </h2>
            <p
              style={{
                fontSize: "18px",
                margin: "0 0 32px",
                color: "#E7E9F8",
                maxWidth: "520px",
              }}
            >
              {t.contact.subtitle}
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "16px",
              }}
            >
              <div>
                <a
                  href="mailto:pm@aksaradev.com"
                  style={{ color: "#fff", textDecoration: "none" }}
                >
                  pm@aksaradev.com
                </a>
              </div>
              <div>
                <a
                  href="https://wa.me/6285725531089"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff", textDecoration: "none" }}
                >
                  +62 857 2553 1089 (WhatsApp)
                </a>
              </div>
              <div>{t.contact.location}</div>
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(getWaLink(), "_blank", "noopener,noreferrer");
            }}
            style={{
              flex: "1 1 420px",
              minWidth: 0,
              background: "#fff",
              color: "var(--ink)",
              borderRadius: "16px",
              padding: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            <div
              style={{
                fontFamily: "'Space Grotesk', 'Noto Sans JP', sans-serif",
                fontWeight: 700,
                fontSize: "22px",
              }}
            >
              {t.contact.formTitle}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="f-nama" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t.contact.labelName}
              </label>
              <input
                id="f-nama"
                type="text"
                value={formData.nama}
                onChange={(e) =>
                  setFormData({ ...formData, nama: e.target.value })
                }
                style={{
                  minHeight: "46px",
                  padding: "0 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  color: "var(--ink)",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="f-usaha" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t.contact.labelCompany}
              </label>
              <input
                id="f-usaha"
                type="text"
                value={formData.usaha}
                onChange={(e) =>
                  setFormData({ ...formData, usaha: e.target.value })
                }
                style={{
                  minHeight: "46px",
                  padding: "0 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  color: "var(--ink)",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="f-email" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t.contact.labelEmail}
              </label>
              <input
                id="f-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                style={{
                  minHeight: "46px",
                  padding: "0 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  color: "var(--ink)",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="f-jenis" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t.contact.labelType}
              </label>
              <select
                id="f-jenis"
                value={formData.jenisIndex}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    jenisIndex: Number(e.target.value),
                  })
                }
                style={{
                  minHeight: "46px",
                  padding: "0 12px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  color: "var(--ink)",
                  background: "#fff",
                }}
              >
                {t.contact.appTypes.map((opt, idx) => (
                  <option key={idx} value={idx}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <label htmlFor="f-cerita" style={{ fontSize: "14px", fontWeight: 500 }}>
                {t.contact.labelMessage}
              </label>
              <textarea
                id="f-cerita"
                rows={3}
                value={formData.cerita}
                onChange={(e) =>
                  setFormData({ ...formData, cerita: e.target.value })
                }
                style={{
                  padding: "12px 14px",
                  border: "1.5px solid var(--line)",
                  borderRadius: "10px",
                  fontFamily: "inherit",
                  fontSize: "16px",
                  color: "var(--ink)",
                  resize: "vertical",
                }}
              />
            </div>
            <a
              href={getWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: "50px",
                borderRadius: "10px",
                background: "var(--primary)",
                color: "#fff",
                fontSize: "16px",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              {t.contact.submitBtn}
            </a>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <div
        style={{
          padding: "56px 24px 40px",
          background: "var(--ink)",
          color: "#AEB4D6",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "40px",
              marginBottom: "40px",
            }}
          >
            <div style={{ flex: "2 1 280px", minWidth: 0 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "9px",
                    background: "#fff",
                    color: "var(--ink)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                  }}
                >
                  A
                </div>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#fff",
                    letterSpacing: "0.02em",
                  }}
                >
                  AKSARA DEV
                </div>
              </div>
              <p style={{ margin: 0, fontSize: "15px", maxWidth: "360px" }}>
                {t.footer.tagline}
              </p>
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <div style={{ color: "#fff", fontWeight: 600, marginBottom: "12px" }}>
                {t.footer.colServices}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "15px",
                }}
              >
                <a
                  href="#layanan"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.allServices}
                </a>
                <a
                  href="#proses"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.workProcess}
                </a>
                <a
                  href="#teknologi"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.tech}
                </a>
              </div>
            </div>
            <div style={{ flex: "1 1 160px" }}>
              <div style={{ color: "#fff", fontWeight: 600, marginBottom: "12px" }}>
                {t.footer.colCompany}
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  fontSize: "15px",
                }}
              >
                <a
                  href="#industri"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.industries}
                </a>
                <a
                  href="#portofolio"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.portfolio}
                </a>
                <a
                  href="#kontak"
                  style={{ color: "#AEB4D6", textDecoration: "none" }}
                >
                  {t.footer.contact}
                </a>
              </div>
            </div>
          </div>
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.14)",
              paddingTop: "24px",
              fontSize: "14px",
            }}
          >
            {t.footer.copyright}
          </div>
        </div>
      </div>

      {/* FLOATING WHATSAPP */}
      <a
        className="wa-float"
        href="https://wa.me/6285725531089"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.footer.waFloatAria}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.7-5.4A8.4 8.4 0 1 1 21 11.5z" />
        </svg>
        <span>{t.footer.waFloatLabel}</span>
      </a>
    </div>
  );
}
