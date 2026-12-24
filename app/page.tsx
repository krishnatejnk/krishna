import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Advisor } from "@/components/demos/advisor";
import { PuppetStage } from "@/components/demos/puppet-stage";
import { RunTrace } from "@/components/demos/run-trace";
import { Contact } from "@/components/site/contact";
import { Experience } from "@/components/site/experience";
import { Hero } from "@/components/site/hero";

const MORE = [
  { name: "Gumdrop", what: "A Windows app for notes on graph paper. Drag a box to make a note.", stack: "Tauri, Rust, JavaScript", href: "https://github.com/krishnatejnk/Gumdrop" },
  { name: "5 Brushes", what: "An online gallery where artists submit work and an admin approves it. Built with another developer.", stack: "React, Supabase, Playwright", href: "https://github.com/krishnatejnk/5brushes" },
  { name: "Neighbourly", what: "A community app for resident requests, parking and local places.", stack: "Spring Boot, React, PostgreSQL, AWS", href: "https://github.com/krishnatejnk/Neighbourly" },
  { name: "GameDeck", what: "A game library made by a team of six. I built custom lists, from the API to the screens.", stack: "React, Node.js, MongoDB", href: "https://github.com/krishnatejnk/CSCI4177_group6-Project" },
  { name: "DALSys", what: "An e-bike rental system that runs across two clouds.", stack: "FastAPI, React, AWS, Google Cloud, Terraform", href: "https://github.com/krishnatejnk/CSCI-5410" },
];

function ReadMore({ slug, children }: { slug: string; children: React.ReactNode }) {
  return (
    <Link href={`/work/${slug}`} className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline underline-offset-4">
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-base ease-enter group-hover:translate-x-1" />
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <div id="work">
        <section className="shell grid items-center gap-10 pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:gap-20 lg:pt-28">
          <div>
            <h2 className="text-section">A shop assistant that can&apos;t make up a price</h2>
            <p className="mt-5 max-w-[50ch] text-lead text-ink-soft">
              It recommends skincare from a real catalogue of 456 products. Before an answer appears, code checks each
              price in it against the products it found. All 46 test questions pass.
            </p>
            <ReadMore slug="spa-advisor">How the advisor works</ReadMore>
          </div>
          <Advisor />
        </section>

        <section className="shell pt-24 lg:pt-32">
          <div className="max-w-3xl">
            <h2 className="text-section">See which AI step went wrong, and what fixed it</h2>
            <p className="mt-5 max-w-[56ch] text-lead text-ink-soft">
              Five AI agents turn a product brief into a blog post. When the fact-checker finds a claim it can&apos;t
              support, the draft goes back to the writer. This view shows where that happened.
            </p>
          </div>
          <div className="mt-10"><RunTrace /></div>
          <ReadMore slug="agent-runs">How the agents work together</ReadMore>
        </section>

        <section className="shell pt-24 lg:pt-32">
          <div className="grid items-end gap-x-20 gap-y-4 lg:grid-cols-2">
            <h2 className="text-section">Your hand becomes a rabbit</h2>
            <p className="max-w-[52ch] text-lead text-ink-soft">
              Shadow Puppets turns a webcam into a candle-lit screen. These are recordings of my own hand, drawn by the
              same code as the app. Drag the slider to see the hand underneath.
            </p>
          </div>
          <div className="mt-10"><PuppetStage /></div>
          <ReadMore slug="shadow-puppets">How the shadows are drawn</ReadMore>
        </section>

        <section className="shell pt-24 lg:pt-32">
          <h2 className="text-section">More projects</h2>
          <ul className="mt-8 border-t">
            {MORE.map(({ name, what, stack, href }) => (
              <li key={name} className="grid gap-x-10 gap-y-1 border-b py-5 md:grid-cols-[11rem_minmax(0,1fr)_16rem] md:items-baseline">
                <h3 className="text-lead">
                  <a href={href} className="text-primary underline underline-offset-4">{name}</a>
                </h3>
                <p className="max-w-[58ch]">{what}</p>
                <p className="text-meta text-ink-soft">{stack}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <Experience />
      <Contact />
    </>
  );
}
