// components/Episodes.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger, gsap } from "@/lib/gsap";
import { SectionKicker, MagneticButton } from "@/components/ui";

const EPISODES = [
  {
    date: "Jan 2026",
    title: "Districting & Representation: A Community Town Hall",
    guest: "Community Webinar Replay",
    summary:
      "A replay of a community conversation on districting in Tracy, California — exploring representation, civic voice, and why redrawing maps is really about access and equity.",
    // Drop real embed URLs here when ready
    embeds: {
      spotify: "", // e.g. "https://open.spotify.com/embed/episode/XXXX"
      apple: "",   // e.g. "https://embed.podcasts.apple.com/us/podcast/.../id.../episode?i=..."
      iheart: "",  // e.g. "https://www.iheart.com/podcast/.../episode/...?embed=true"
    },
  },
  {
    date: "Jan 2026",
    title: "Health Equity, Accountability & Community Impact",
    guest: "Dr. Eugene Manley Jr.",
    summary:
      "Melyssa sits down with a biomedical scientist turned social impact leader to talk about moving beyond performative commitments toward real, measurable community accountability.",
    embeds: { spotify: "", apple: "", iheart: "" },
  },
  {
    date: "Oct 2025",
    title: "Young Leaders, Rising Voices",
    guest: "Melissa Leon Perez & Dylan Tran",
    summary:
      "Two student interns with the NAACP Stockton Branch share their personal journeys and the family influences shaping their passion for civic leadership.",
    embeds: { spotify: "", apple: "", iheart: "" },
  },
  {
    date: "Oct 2025",
    title: "Proposition 50: Virtual Town Hall Highlights",
    guest: "NAACP Stockton Branch & The Links, Incorporated",
    summary:
      "Highlights from a virtual town hall on Proposition 50, hosted in partnership with local civil rights organizations.",
    embeds: { spotify: "", apple: "", iheart: "" },
  },
  {
    date: "Aug 2025",
    title: "Faith in Action",
    guest: "Michael James",
    summary:
      "A faith-focused conversation with the founder of David Grace Ministries, whose life reflects a testimony of belief translated into action.",
    embeds: { spotify: "", apple: "", iheart: "" },
  },
];

type Platform = "spotify" | "apple" | "iheart";

const PLATFORM_META: Record<Platform, { label: string }> = {
  spotify: { label: "Spotify" },
  apple: { label: "Apple Podcasts" },
  iheart: { label: "iHeartRadio" },
};

function PlatformTabs({
  embeds,
  active,
  onChange,
}: {
  embeds: Record<Platform, string>;
  active: Platform;
  onChange: (p: Platform) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      {(Object.keys(PLATFORM_META) as Platform[]).map((key) => (
        <button
          key={key}
          onClick={() => onChange(key)}
          className={`rounded-full border px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.15em] transition-all ${
            active === key
              ? "border-[#E8C87A] bg-[#E8C87A] text-[#1A1613]"
              : "border-[#231F1C]/15 text-[#5C564C] hover:border-[#A9791F]/50 hover:text-[#231F1C]"
          }`}
        >
          {PLATFORM_META[key].label}
        </button>
      ))}
    </div>
  );
}

function EmbedSurface({ url, label }: { url: string; label: string }) {
  if (!url) {
    // Placeholder surface until real embed links are added
    return (
      <div className="flex h-full min-h-[152px] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#231F1C]/15 bg-[#231F1C]/[0.02] text-center">
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-[#A9791F]">
          {label} player
        </span>
        <span className="text-xs text-[#8A8375]">Embed link coming soon</span>
      </div>
    );
  }
  return (
    <iframe
      src={url}
      title={`${label} player`}
      className="h-[152px] w-full rounded-xl border-0"
      loading="lazy"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
    />
  );
}

function FeaturedEpisode({ ep }: { ep: (typeof EPISODES)[number] }) {
  const [platform, setPlatform] = useState<Platform>("spotify");

  return (
    <div className="episode-row group grid grid-cols-1 gap-8 border-y border-[#231F1C]/10 py-10 sm:px-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <div className="flex flex-col justify-center">
        <span className="mb-4 inline-block w-fit text-xs font-medium uppercase tracking-[0.25em] text-[#8C1E23]">
          Featured Episode
        </span>
        <span className="text-xs uppercase tracking-[0.25em] text-[#A9791F]">
          {ep.date} · {ep.guest}
        </span>
        <h3 className="mt-2 font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-tight text-[#231F1C]">
          {ep.title}
        </h3>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5C564C] sm:text-base">
          {ep.summary}
        </p>
      </div>

      {/* Player surface */}
      <div className="flex flex-col justify-center gap-4 rounded-2xl bg-[#231F1C]/[0.03] p-5">
        <PlatformTabs embeds={ep.embeds} active={platform} onChange={setPlatform} />
        <EmbedSurface url={ep.embeds[platform]} label={PLATFORM_META[platform].label} />
      </div>
    </div>
  );
}

function EpisodeCard({ ep, index }: { ep: (typeof EPISODES)[number]; index: number }) {
  const [platform, setPlatform] = useState<Platform>("spotify");
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="episode-row group flex flex-col gap-5 rounded-2xl border border-[#231F1C]/10 p-6 transition-colors hover:border-[#A9791F]/40 hover:bg-[#A9791F]/[0.02] sm:p-7">
      <div className="flex items-start gap-5">
        <span className="font-serif text-2xl text-[#A9791F]/50">
          {String(index + 2).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <span className="text-xs uppercase tracking-[0.25em] text-[#A9791F]">
            {ep.date} · {ep.guest}
          </span>
          <h3 className="mt-2 font-serif text-xl text-[#231F1C] sm:text-2xl">{ep.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#5C564C]">{ep.summary}</p>
        </div>
      </div>

      <button
        onClick={() => setExpanded((v) => !v)}
        className="flex items-center gap-2 self-start text-xs font-medium uppercase tracking-[0.2em] text-[#8C1E23] transition-colors hover:text-[#A9791F]"
      >
        {expanded ? "Hide player" : "Play episode"}
        <span
          className={`inline-block transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
        >
          ↓
        </span>
      </button>

      {expanded && (
        <div className="flex flex-col gap-3 border-t border-[#231F1C]/10 pt-5">
          <PlatformTabs embeds={ep.embeds} active={platform} onChange={setPlatform} />
          <EmbedSurface url={ep.embeds[platform]} label={PLATFORM_META[platform].label} />
        </div>
      )}
    </div>
  );
}

export default function Episodes() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rows = el.querySelectorAll<HTMLElement>(".episode-row");
    const triggers = Array.from(rows).map((row, i) =>
      ScrollTrigger.create({
        trigger: row,
        start: "top 92%",
        onEnter: () =>
          gsap.fromTo(
            row,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.7, delay: (i % 3) * 0.06, ease: "power3.out" }
          ),
        once: true,
      })
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const [featured, ...rest] = EPISODES;

  return (
    <section id="episodes" ref={ref} className="relative w-full bg-white py-32 sm:py-44">
      <div className="section-padding">
        <div className="mb-16 flex flex-col items-start gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <SectionKicker>Latest Episodes</SectionKicker>
            <h2 className="font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] font-medium leading-[1.05] text-[#231F1C]">
              Recent conversations
            </h2>
          </div>
          <MagneticButton variant="ghost">View All Episodes</MagneticButton>
        </div>

        <FeaturedEpisode ep={featured} />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {rest.map((ep, i) => (
            <EpisodeCard key={ep.title} ep={ep} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}