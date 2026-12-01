import Link from "next/link";
import { ArrowRight, Lightbulb, Rocket, Handshake, TrendingUp } from "lucide-react";

const stages = [
  { title: "Discover", detail: "Find your starting point", examples: "Challenges · Startup Expo", icon: Lightbulb },
  { title: "Build", detail: "Shape the idea into a venture", examples: "Workshops · Mentorship", icon: Rocket },
  { title: "Connect", detail: "Meet people who move it forward", examples: "Founder network · Investors", icon: Handshake },
  { title: "Launch", detail: "Pitch, grow and create impact", examples: "Pitching · Grants · Incubation", icon: TrendingUp },
];

export default function EventFlow() {
  return (
    <section className="bg-[#171717] px-6 py-24 text-white md:py-28" aria-labelledby="event-flow-title">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl md:mb-16">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-[#e32636]">From first idea to first step</p>
          <h2 id="event-flow-title" className="text-4xl font-bold uppercase leading-none md:text-6xl">Your path through <span className="text-[#e32636]">Consortium</span></h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-neutral-300 md:text-base">A connected ecosystem to help ambitious ideas meet the right skills, people and opportunities.</p>
        </div>

        <div className="grid border border-white/15 md:grid-cols-4" role="list" aria-label="The four stages of the Consortium startup journey">
          {stages.map(({ title, detail, examples, icon: Icon }, index) => (
            <div key={title} role="listitem" className="relative flex min-h-64 flex-col border-b border-white/15 bg-[#101010] p-7 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0 md:p-8">
              <div className="mb-8 flex items-center justify-between">
                <span className="font-mono text-xs tracking-widest text-neutral-400">STAGE 0{index + 1}</span>
                <Icon aria-hidden="true" className="h-6 w-6 text-[#e32636]" strokeWidth={1.7} />
              </div>
              <h3 className="text-3xl font-semibold uppercase">{title}</h3>
              <p className="mt-2 text-sm text-neutral-200">{detail}</p>
              <p className="mt-auto border-t border-white/15 pt-5 font-mono text-[11px] leading-5 text-neutral-400">{examples}</p>
              {index < stages.length - 1 && <ArrowRight aria-hidden="true" className="absolute -bottom-3 left-1/2 z-10 h-6 w-6 rotate-90 bg-[#171717] p-1 text-[#e32636] md:-right-3 md:left-auto md:top-1/2 md:-translate-y-1/2 md:rotate-0" />}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">Explore the programmes</span>
          <Link href="#events" className="inline-flex items-center gap-2 bg-[#e32636] px-5 py-3 text-xs font-bold uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            Browse events <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
