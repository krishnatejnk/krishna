import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { LatencyChart } from "@/components/charts/latency";
import { Advisor } from "@/components/demos/advisor";
import { PuppetStage } from "@/components/demos/puppet-stage";
import { RunTrace } from "@/components/demos/run-trace";
import { Button } from "@/components/ui/button";
import { SLUGS, WORK, type Slug } from "@/lib/work";

type Props = { params: Promise<{ slug: string }> };

const DEMO: Record<Slug, ReactNode> = {
  "spa-advisor": (
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:items-center">
      <Advisor />
      <LatencyChart />
    </div>
  ),
  "agent-runs": <RunTrace />,
  "shadow-puppets": <PuppetStage />,
};

const isSlug = (slug: string): slug is Slug => Object.hasOwn(WORK, slug);

export const dynamicParams = false;
export const generateStaticParams = () => SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return isSlug(slug) ? { title: WORK[slug].name, description: WORK[slug].description } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  if (!isSlug(slug)) notFound();
  const { name, title, description, stack, links, sections } = WORK[slug];
  const next = SLUGS[(SLUGS.indexOf(slug) + 1) % SLUGS.length];

  return (
    <article className="shell pt-14 lg:pt-20">
      <header className="max-w-4xl">
        <p className="font-medium text-ink-soft">{name}</p>
        <h1 className="mt-2 text-section">{title}</h1>
        <p className="mt-5 max-w-[56ch] text-lead">{description}</p>
        <p className="mt-2 text-meta text-ink-soft">{stack}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          {links.map(({ label, href }, i) => (
            <Button key={href} asChild variant={i === 0 ? "primary" : "outline"}><a href={href}>{label}</a></Button>
          ))}
        </div>
      </header>

      <div className="mt-14">{DEMO[slug]}</div>

      <div className="mt-16 border-t">
        {sections.map(({ heading, paragraphs }) => (
          <section key={heading} className="grid gap-x-10 gap-y-3 border-b py-9 lg:grid-cols-[19rem_minmax(0,1fr)]">
            <h2 className="text-title">{heading}</h2>
            <div className="grid max-w-[64ch] gap-4">
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
            </div>
          </section>
        ))}
      </div>

      <Link href={`/work/${next}`} className="group mt-10 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">
        Next: {WORK[next].name}
        <ArrowRight aria-hidden className="size-4 transition-transform duration-base ease-enter group-hover:translate-x-1" />
      </Link>
    </article>
  );
}
