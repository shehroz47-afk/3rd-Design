"use client";

import Image from "next/image";
import Link from "next/link";

const NAV = [
  { label: "About Me", href: "#about" },
  { label: "The Jali Podcast", href: "#episodes", active: true },
  { label: "Kwanzaa Everyday", href: "#kwanzaa" },
  { label: "Work With Melyssa", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Shop", href: "#shop" },
];

const LISTEN = [
  { label: "Apple Podcasts", href: "#" },
  { label: "Spotify", href: "#" },
  { label: "iHeartRadio", href: "#" },
  { label: "Amazon Music", href: "#" },
];

const SOCIALS = [
  {
    label: "Facebook",
    href: "#",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z",
  },
  {
    label: "X",
    href: "#",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.96 6.82H1.68l7.73-8.84L1.25 2.25H8.1l4.71 6.23 5.43-6.23Zm-1.16 17.52h1.83L7.01 4.13H5.04l12.04 15.64Z",
  },
  {
    label: "YouTube",
    href: "#",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.08 0 12 0 12s0 3.92.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z",
  },
  {
    label: "Instagram",
    href: "#",
    path: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85C2.38 3.92 3.89 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.28 2.69.08 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z",
  },
  {
    label: "LinkedIn",
    href: "#",
    path: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z",
  },
];

export default function Footer() {
  return (
    <footer id="footer" className="relative w-full overflow-hidden bg-[#7A1410]">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="/images/bg.png"
          alt=""
          fill
          aria-hidden
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(122,20,16,0.94)_0%,rgba(154,30,18,0.90)_45%,rgba(122,20,16,0.95)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_82%_45%,rgba(232,201,106,0.16)_0%,transparent_70%)]" />
      </div>

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8C96A]/60 to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-8 py-20 sm:px-14 lg:px-24 lg:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.15fr_0.85fr_0.9fr] lg:gap-12">
          {/* Brand */}
          <div>
            <Image
              src="/images/jali.png"
              alt="The Jali Podcast"
              width={420}
              height={420}
              className="mb-8 h-32 w-auto drop-shadow-[0_6px_16px_rgba(0,0,0,0.4)]"
            />

            <div className="mb-6 flex items-center gap-3">
              <span className="block h-px w-8 bg-[#E8C96A]" />
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#E8C96A]">
                Diversity, Equity &amp; Inclusion
              </p>
            </div>

            <p className="max-w-[380px] text-[0.95rem] leading-[1.75] text-[#F5E3C8]/85">
              Conversations that educate, elevate, and expand the dialogue around
              African and African American history — guided by the principles of
              Kwanzaa.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="group flex h-11 w-11 items-center justify-center rounded-[8px] border border-[#E8C96A]/35 bg-[#FDF8F2]/[0.06] text-[#E8C96A] shadow-[0_3px_0_rgba(0,0,0,0.25)] transition-all duration-200 hover:-translate-y-[2px] hover:border-[#E8C96A] hover:bg-[#E8C96A] hover:text-[#7A1410] hover:shadow-[0_5px_0_rgba(0,0,0,0.3)]"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 sm:gap-8">
            <div>
              <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-[#E8C96A]">
                Explore
              </p>
              <ul className="space-y-3">
                {NAV.map((n) => (
                  <li key={n.label}>
                    <Link
                      href={n.href}
                      className={`group inline-flex items-center gap-2 text-[0.92rem] transition-colors duration-200 ${
                        n.active ? "font-bold text-white" : "text-[#F5E3C8]/80 hover:text-[#E8C96A]"
                      }`}
                    >
                      <span className="h-px w-0 bg-[#E8C96A] transition-all duration-300 group-hover:w-4" />
                      {n.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-[#E8C96A]">
                Listen On
              </p>
              <ul className="space-y-3">
                {LISTEN.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="group inline-flex items-center gap-2 text-[0.92rem] text-[#F5E3C8]/80 transition-colors duration-200 hover:text-[#E8C96A]"
                    >
                      <span className="h-px w-0 bg-[#E8C96A] transition-all duration-300 group-hover:w-4" />
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Portrait */}
          <div className="group relative mx-auto flex w-full max-w-[340px] items-end justify-center lg:mx-0">
            <div className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[300px] -translate-x-1/2">
              <span className="absolute inset-0 rounded-full border-[14px] border-[#E8C96A]/90 transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
              <span className="absolute inset-[42px] rounded-full border-[14px] border-[#E8C96A]/70 transition-transform duration-700 ease-out group-hover:scale-[1.07]" />
              <span className="absolute inset-[84px] rounded-full border-[14px] border-[#E8C96A]/50 transition-transform duration-700 ease-out group-hover:scale-[1.1]" />
            </div>

            <Image
              src="/images/melyssa.png"
              alt="Melyssa Barrett"
              width={880}
              height={1100}
              className="relative z-10 h-auto w-full object-contain drop-shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-transform duration-700 ease-out group-hover:-translate-y-2"
            />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-[#E8C96A]/25 pt-7">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-[0.78rem] tracking-[0.04em] text-[#F5E3C8]/65">
              &copy; {new Date().getFullYear()} Melyssa Barrett &middot; All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#privacy" className="text-[0.78rem] text-[#F5E3C8]/65 transition-colors hover:text-[#E8C96A]">
              </Link>
              <Link href="#terms" className="text-[0.78rem] text-[#F5E3C8]/65 transition-colors hover:text-[#E8C96A]">
              </Link>
              <Link href="#contact" className="text-[0.78rem] text-[#F5E3C8]/65 transition-colors hover:text-[#E8C96A]">
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}