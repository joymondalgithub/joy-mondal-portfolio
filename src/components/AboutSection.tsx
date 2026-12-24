"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Globe,
  Search,
  Megaphone,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  MapPin,
  Languages,
} from "lucide-react";
import {
  GoldSpotlightOverlay,
  RevealOnScroll,
  useGoldSpotlight,
} from "./MotionPrimitives";

const discoveryChannels = [
  "Google Search",
  "Google Maps",
  "Google AI Overviews",
  "ChatGPT",
  "Claude",
  "Gemini",
  "Perplexity",
  "Google Ads",
  "Facebook & Instagram Ads",
  "Trustpilot & Google Reviews",
];

const coreServices = [
  {
    icon: Globe,
    title: "Website Design & Development",
    desc: "Fast-loading, mobile-first, conversion-engineered websites built for global businesses across every industry.",
  },
  {
    icon: Search,
    title: "SEO, AEO & GEO",
    desc: "Search engine optimization, answer engine optimization, and generative engine optimization so buyers find you on search and AI.",
  },
  {
    icon: Megaphone,
    title: "Google Ads & Facebook Ads",
    desc: "Data-driven paid acquisition campaigns focused on qualified leads, calls, and measurable return on ad spend.",
  },
  {
    icon: ShieldCheck,
    title: "Reputation & Review Management",
    desc: "Review growth and policy-compliant negative review removal across Google, Facebook, Trustpilot, Bark, Yell, Checkatrade, Yelp, and HomeAdvisor.",
  },
];

const workingPrinciples = [
  {
    number: "Principle 01",
    title: "Clear Strategy",
    description:
      "Understanding your market, customer intent, and exact growth bottlenecks across web, search, ads, and reputation before building or launching anything.",
  },
  {
    number: "Principle 02",
    title: "Full-Stack Execution",
    description:
      "Connecting high-speed websites, SEO/AEO/GEO visibility, paid ads, and review trust into one cohesive growth system without agency runaround.",
  },
  {
    number: "Principle 03",
    title: "Real Business Outcomes",
    description:
      "Prioritizing qualified inquiries, stronger brand authority, and sustainable revenue across countries and industries rather than empty vanity numbers.",
  },
];

export default function AboutSection() {
  const spotlight = useGoldSpotlight();

  return (
    <section
      id="about-me"
      data-scroll-reveal
      className="relative w-full bg-[#F7F3EB] text-[#1C1510] py-20 md:py-28 px-4 sm:px-6 lg:px-10 border-t border-[#E3DCD0] overflow-hidden scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[240px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(212, 175, 55, 0.12) 0%, rgba(212, 175, 55, 0.03) 50%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top 2-Column Row: Balanced Portrait Card (Left) + Editorial Intro & Channels (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Founder Portrait + Compact Founder Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#E3DCD0] hover:border-[#D4AF37]/60 bg-[#FFFFFF] shadow-md transition-colors duration-200">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEAE0]">
                <Image
                  src="/joy-about-portrait.webp"
                  alt="Joy Mondal - Web Design, SEO, AEO, GEO, Ads & Reputation Specialist"
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>

              <div className="p-4 sm:p-5 bg-[#FFFFFF] border-t border-[#E3DCD0] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold text-[#1C1510] tracking-wide uppercase truncate">
                    JOY MONDAL <span className="text-[#8A6512] mx-1">|</span> FOUNDER &amp; WEB ARCHITECT
                  </p>
                  <p className="text-xs text-[#574E46] font-medium flex items-center gap-1.5 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#8A6512] shrink-0" />
                    <span className="truncate">Kolkata, India &bull; Globally Available</span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Joy Mondal on LinkedIn"
                    title="LinkedIn"
                    className="w-8 h-8 rounded-lg bg-[#F7F3EB] border border-[#E3DCD0] hover:border-[#D4AF37] text-[#1C1510] hover:text-[#8A6512] flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                    </svg>
                  </a>
                  <a
                    href="https://x.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Joy Mondal on X"
                    title="X (Twitter)"
                    className="w-8 h-8 rounded-lg bg-[#F7F3EB] border border-[#E3DCD0] hover:border-[#D4AF37] text-[#1C1510] hover:text-[#8A6512] flex items-center justify-center transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Editorial Intro, Worldwide Reach & Platform Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#8A6512]">
              <span className="w-8 h-[1.5px] bg-[#8A6512]" />
              <span>About Me &amp; What I Do</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.15] tracking-tight text-[#1C1510]">
              Websites, Search &amp; Growth Systems for the{" "}
              <span className="italic font-serif text-[#8A6512]">
                modern business landscape.
              </span>
            </h2>

            <p className="text-base sm:text-lg text-[#4A4036] leading-relaxed">
              Most businesses treat their website, search rankings, paid ads, and
              online reviews as separate disconnected pieces. I help businesses
              across all countries and industries turn them into one growth
              engine—bringing in the right buyers, earning trust fast, and
              converting attention into real revenue.
            </p>

            <div className="pt-3 border-t border-[#E3DCD0] space-y-2.5">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#8A6512] tracking-tight">
                Worldwide
              </div>
              <p className="text-sm sm:text-base text-[#4A4036] leading-relaxed">
                I work with businesses across every sector and country—not
                locked into one niche or region—building fast custom websites,
                ranking them across search and AI platforms, scaling paid ads,
                and protecting brand reputation.
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base text-[#302720] font-medium leading-relaxed">
                Today, customers do not rely on a single search result or ad.
                Before they buy, they check and compare businesses across:
              </p>

              <div className="flex flex-wrap gap-2">
                {discoveryChannels.map((channel) => (
                  <span
                    key={channel}
                    className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-[#FFFFFF] text-[#1C1510] border border-[#E3DCD0] shadow-xs hover:border-[#D4AF37] transition-colors duration-200"
                  >
                    {channel}
                  </span>
                ))}
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#4A4036] leading-relaxed">
              That is why my work covers the full growth stack: custom website
              design and development, SEO, Answer Engine Optimization (AEO),
              Generative Engine Optimization (GEO), high-converting Google Ads
              and Facebook Ads, online review management, and negative review
              removal across Google, Facebook, Trustpilot, Bark, Yell,
              Checkatrade, Yelp, and HomeAdvisor.
            </p>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Service Cards Row */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {coreServices.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <RevealOnScroll
                key={service.title}
                delayMs={idx * 70}
                style={{ contain: "layout paint" }}
                className="h-full"
              >
                <div
                  onPointerMove={spotlight.onPointerMove}
                  onPointerLeave={spotlight.onPointerLeave}
                  className="group relative h-full overflow-hidden rounded-xl p-5 bg-[#FFFFFF] border border-[#E3DCD0] hover:border-[#D4AF37] hover:-translate-y-0.5 shadow-xs transition-[transform,border-color] duration-200"
                >
                  <GoldSpotlightOverlay />
                  <div className="relative z-10">
                    <div className="w-10 h-10 rounded-lg bg-[#EFEAE0] border border-[#D4AF37]/30 flex items-center justify-center text-[#8A6512] mb-3.5">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#1C1510] mb-1.5">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#574E46] leading-relaxed">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Working Philosophy Quote Block & Languages / CTA Bar */}
        <div className="mt-10 pt-8 border-t border-[#E3DCD0]">
          <RevealOnScroll className="space-y-2.5 max-w-4xl">
            <blockquote>
              <p className="text-lg sm:text-xl italic font-serif text-[#1C1510] leading-relaxed">
                <span className="text-2xl sm:text-3xl font-serif text-[#8A6512] select-none mr-1 inline-block align-baseline font-normal">
                  &ldquo;
                </span>
                Traffic and rankings only matter when they build trust and bring
                paying customers. My job is to make your business look credible,
                get discovered everywhere buyers look, and convert consistently.
                <span className="text-2xl sm:text-3xl font-serif text-[#8A6512] select-none ml-1 inline-block align-baseline font-normal">
                  &rdquo;
                </span>
              </p>
              <footer className="text-xs font-bold uppercase tracking-[0.18em] text-[#8A6512] mt-2">
                Joy Mondal &bull; Working Philosophy
              </footer>
            </blockquote>
          </RevealOnScroll>

          <div className="mt-6 pt-5 border-t border-[#E3DCD0]/70 flex flex-wrap items-center justify-between gap-4 text-sm text-[#574E46]">
            <div className="flex items-center gap-2">
              <Languages className="w-4 h-4 text-[#8A6512] shrink-0" />
              <span>
                <strong className="text-[#1C1510] font-bold">
                  Languages:
                </strong>{" "}
                Bengali (Native), English (Fluent / Professional), Hindi
                (Working)
              </span>
            </div>

            <a
              href="#work"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#8A6512] hover:text-[#9A741E] transition-colors"
            >
              <span>See Proof &amp; Work</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* 3 Working Principles */}
        <div className="mt-10 pt-8 border-t border-[#E3DCD0] grid grid-cols-1 md:grid-cols-3 gap-6">
          {workingPrinciples.map((principle, index) => (
            <RevealOnScroll
              key={principle.number}
              delayMs={index * 70}
              style={{ contain: "layout paint" }}
              className="h-full"
            >
              <div
                onPointerMove={spotlight.onPointerMove}
                onPointerLeave={spotlight.onPointerLeave}
                className="group relative h-full overflow-hidden rounded-2xl p-6 sm:p-7 bg-[#FFFFFF] border border-[#E3DCD0] hover:border-[#D4AF37] hover:-translate-y-0.5 shadow-xs transition-[transform,border-color] duration-200"
              >
                <GoldSpotlightOverlay />
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A6512]">
                      {principle.number}
                    </span>
                    <Sparkles className="w-4 h-4 text-[#8A6512]" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#1C1510] mb-2.5">
                    {principle.title}
                  </h3>
                  <p className="text-sm text-[#574E46] leading-relaxed">
                    {principle.description}
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
