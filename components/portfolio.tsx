"use client";

import { useLanguage } from "@/lib/language-context";

export function Portfolio() {
  const { t } = useLanguage();

  return (
    <div id="portofolio" className="pad-section py-24 px-6">
      <div className="max-w-[1200px] mx-auto">
        <p className="font-mono-code text-[13px] tracking-[0.08em] uppercase text-[var(--primary)] font-medium mb-4">
          {t.portfolio.eyebrow}
        </p>
        <h2 className="font-space text-[clamp(30px,4vw,44px)] leading-[1.15] font-bold tracking-[-0.02em] mb-12 max-w-[760px]">
          {t.portfolio.title}
        </h2>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {t.portfolio.projects.map((proj) => (
            <div
              key={proj.title}
              className="bg-white border border-[var(--line)] rounded-[16px] p-[26px] flex flex-col gap-3"
            >
              <h3 className="font-space text-[21px] leading-[1.25] m-0">
                {proj.title}
              </h3>
              <p className="m-0 text-[var(--muted)] text-[15px] flex-1">
                {proj.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {proj.tags.map((tag) => (
                  <span
                    key={tag}
                    className="py-1 px-[10px] rounded-[6px] bg-[var(--soft)] text-[var(--primary)] font-mono-code text-[12px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-[10px] border-[1.5px] border-[var(--primary)] text-[var(--primary)] font-semibold text-[15px] no-underline hover:bg-[var(--soft)] transition-colors mt-1"
              >
                {t.portfolio.openDemo}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
