"use client";

import { Fragment, type ReactNode } from "react";
import { PixelPortrait } from "@/components/portrait/portraits";
import { FadeIn, SectionTag } from "@/components/reveal";
import { VelocityMarquee } from "@/components/velocity-marquee";
import { stack } from "@/data/profile";
import { useApp } from "@/providers/app-provider";

function Corner({ className }: { className: string }) {
  return <span aria-hidden="true" className={`absolute size-3 border-fg/40 ${className}`} />;
}

export function About() {
  const { t } = useApp();
  const profile = t.about.profile;

  const rows: { indent: number; content: ReactNode }[] = [
    {
      indent: 0,
      content: (
        <>
          <span className="text-muted">export const</span> gui <span className="text-muted">=</span> {"{"}
        </>
      ),
    },
    ...(["role", "focus", "base"] as const).map((key) => ({
      indent: 1,
      content: (
        <>
          <span className="text-muted">{key}:</span> &quot;{profile[key]}&quot;,
        </>
      ),
    })),
    {
      indent: 1,
      content: (
        <>
          <span className="text-muted">stack:</span> [
        </>
      ),
    },
    {
      indent: 2,
      content: stack.map((item, i) => (
        <Fragment key={item}>
          <span className="whitespace-nowrap">
            &quot;{item}&quot;{i < stack.length - 1 ? "," : ""}
          </span>
          {i < stack.length - 1 ? " " : ""}
        </Fragment>
      )),
    },
    { indent: 1, content: "]," },
    {
      indent: 1,
      content: (
        <>
          <span className="text-muted">languages:</span> [
        </>
      ),
    },
    ...profile.languages.map((language) => ({ indent: 2, content: `"${language}",` })),
    { indent: 1, content: "]," },
    {
      indent: 1,
      content: (
        <>
          <span className="text-muted">available:</span> <span className="text-signal">true</span>,
        </>
      ),
    },
    { indent: 0, content: "};" },
  ];

  return (
    <div className="relative flex min-h-[100svh] flex-col pt-24 pb-28 md:pt-28 md:pb-24">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 px-5 md:px-8 lg:grid-cols-12 lg:gap-8 [&>*]:min-w-0">
        <FadeIn inView className="flex flex-col gap-5 lg:col-span-12">
          <SectionTag index="03">{t.about.eyebrow}</SectionTag>
        </FadeIn>

        <FadeIn inView delay={0.05} className="w-full md:mx-auto md:max-w-[520px] lg:col-span-5 lg:row-span-2 lg:mx-0 lg:max-w-none">
          <figure className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] border border-line bg-surface">
              <div
                aria-hidden="true"
                className="absolute inset-0 grid-backdrop [mask-image:linear-gradient(to_bottom,black,transparent_85%)] opacity-80 [--cell:32px]"
              />
              <div className="absolute inset-0 touch-pan-y">
                <PixelPortrait label="Guilherme Pureza" />
              </div>
              <Corner className="top-3 left-3 border-t border-l" />
              <Corner className="top-3 right-3 border-t border-r" />
              <Corner className="bottom-3 left-3 border-b border-l" />
              <Corner className="right-3 bottom-3 border-r border-b" />
              <span className="pointer-events-none absolute top-6 left-6 mono-label text-muted normal-case">gp_portrait.webp</span>
              <span className="pointer-events-none absolute top-6 right-6 mono-label text-muted">1122×1402</span>
            </div>
            <figcaption className="mt-3 flex items-center justify-between mono-label text-muted normal-case">
              <span className="text-faint">canvas 2d</span>
              <span className="text-faint">web · ios · android</span>
            </figcaption>
          </figure>
        </FadeIn>

        <div className="flex min-w-0 flex-col gap-10 lg:col-span-6 lg:col-start-7">
          <FadeIn inView delay={0.1}>
            <p className="text-[clamp(1.75rem,4.6vw,3.25rem)] leading-[1.04] font-medium tracking-[-0.045em]">{t.about.statement}</p>
          </FadeIn>
          <FadeIn inView delay={0.15} className="flex max-w-[64ch] flex-col gap-4 text-[15px] leading-relaxed text-muted md:text-base">
            {t.about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </FadeIn>
          <FadeIn inView delay={0.2}>
            <div className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="ml-3 mono-label text-faint normal-case">about.ts</span>
              </div>
              <pre className="p-4 font-mono text-[12.5px] leading-[1.75] md:p-5 md:text-[13px]">
                <code>
                  {rows.map((row, i) => (
                    <Line key={i} n={i + 1} indent={row.indent}>
                      {row.content}
                    </Line>
                  ))}
                </code>
              </pre>
            </div>
          </FadeIn>
        </div>
      </div>

      <FadeIn inView delay={0.1} className="mt-16 border-y border-line py-5 md:mt-20 md:py-6">
        <p className="mb-4 px-5 mono-label text-faint md:px-8">{t.about.stack}</p>
        <VelocityMarquee>
          {stack.map((item) => (
            <span key={item} className="flex items-center text-[clamp(1.75rem,5vw,3.5rem)] font-medium tracking-[-0.045em]">
              <span className="px-5 md:px-8">{item}</span>
              <span className="font-mono text-[0.5em] text-faint">/</span>
            </span>
          ))}
        </VelocityMarquee>
      </FadeIn>
    </div>
  );
}

function Line({ n, indent, children }: { n: number; indent: number; children: ReactNode }) {
  return (
    <span className="flex">
      <span className="mr-4 w-5 shrink-0 text-right text-faint select-none">{n}</span>
      <span className="min-w-0 flex-1 break-words whitespace-pre-wrap" style={{ paddingLeft: `${indent * 2}ch` }}>
        {children}
      </span>
    </span>
  );
}
