"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MapPin } from "lucide-react";

import globeImg from "@/app/images/globe.png";
import { BadgeIcon } from "@/components/badge-icon";
import {
  ActiveJobsIcon,
  CompaniesIcon,
  JobSeekersIcon,
  SatisfactionIcon,
  SearchIcon,
} from "@/components/hero-icons";

const TRENDING_POSITIONS = [
  "Product Designer",
  "AI Engineering",
  "Dev-ops Engineer",
];

const STATS = [
  {
    icon: ActiveJobsIcon,
    value: "50K",
    label: "Active Jobs",
  },
  {
    icon: CompaniesIcon,
    value: "12K",
    label: "Companies",
  },
  {
    icon: JobSeekersIcon,
    value: "2M",
    label: "Job Seekers",
  },
  {
    icon: SatisfactionIcon,
    value: "97%",
    label: "Satisfaction Rate",
  },
];

export function HeroSection() {
  const router = useRouter();
  const [jobQuery, setJobQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (jobQuery.trim()) params.set("query", jobQuery.trim());
    if (locationQuery.trim()) params.set("location", locationQuery.trim());
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const handleTrendingClick = (position: string) => {
    setJobQuery(position);
  };

  return (
    <section className="relative isolate w-full pt-14 font-sans sm:pt-20 lg:pt-[164px]">
      {/* Hero background artwork (globe + glow) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[92px] -z-10 flex h-[calc(100%+92px)] justify-center overflow-hidden select-none lg:-top-[110px] lg:h-[calc(100%+110px)]"
      >
        <div className="relative aspect-[1440/1882] w-[max(100vw,1440px)] shrink-0 self-start">
          <Image
            src={globeImg}
            alt=""
            fill
            preload
            quality={100}
            sizes="(min-width: 640px) 100vw, 1080px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 sm:px-6 lg:px-[60px]">
        {/* ===================== Announcement badge ===================== */}
        <div className="flex h-10 items-center gap-px sm:h-[50px]">
          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-r from-[#010123] to-[#a8a8a8]/70 sm:w-16"
          />

          <div className="flex h-10 items-center gap-2 rounded-full border border-[#a8a8a8]/15 bg-[#242424] px-3 shadow-[inset_0_0_6px_6px_rgba(0,0,0,0.1)] sm:h-12 sm:gap-4 sm:px-6">
            <BadgeIcon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            <span className="whitespace-nowrap font-space-mono text-[13px] leading-[1.2] text-white sm:text-[20px]">
              50,000+ new jobs this month
            </span>
          </div>

          <span
            aria-hidden="true"
            className="h-px w-10 bg-gradient-to-l from-[#010123] to-[#a8a8a8]/70 sm:w-16"
          />
        </div>

        {/* ===================== Headline ===================== */}
        <div className="mt-6 w-full max-w-[784px] text-center sm:mt-8">
          <h1 className="font-manrope text-[36px] font-bold leading-[1.15] tracking-[-0.02em] text-white sm:text-[48px] lg:text-[56px]">
            Find Your Dream Job Today
          </h1>
          <p className="mx-auto mt-4 max-w-[784px] font-manrope text-base leading-[1.6] text-white/70 sm:text-[18px] lg:text-[20px]">
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </p>
        </div>

        {/* ===================== Search ===================== */}
        <form
          onSubmit={handleSearch}
          className="mt-8 flex w-full max-w-[784px] flex-col rounded-[16px] border border-white/20 bg-[#101010] p-2 transition-colors focus-within:border-white/40 sm:mt-10 sm:h-16 sm:flex-row sm:items-center sm:gap-6 sm:py-2 sm:pl-6 sm:pr-2 lg:mt-12"
        >
          <div className="flex h-12 min-w-0 flex-1 items-center gap-2 px-2 sm:h-auto sm:px-0">
            <SearchIcon className="h-6 w-6 shrink-0 text-white" />
            <input
              type="text"
              value={jobQuery}
              onChange={(e) => setJobQuery(e.target.value)}
              placeholder="Job title, skill or company"
              aria-label="Job title, skill or company"
              className="w-full min-w-0 bg-transparent text-[16px] leading-[1.7] text-white placeholder:text-white/80 focus:outline-none"
            />
          </div>

          <span
            aria-hidden="true"
            className="h-px w-full shrink-0 bg-white/20 sm:h-[23px] sm:w-px"
          />

          <div className="flex h-12 min-w-0 flex-1 items-center gap-2 px-2 sm:h-auto sm:px-0">
            <MapPin className="h-6 w-6 shrink-0 text-white" strokeWidth={1.5} />
            <input
              type="text"
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              placeholder="Location or Remote"
              aria-label="Location or Remote"
              className="w-full min-w-0 bg-transparent text-[16px] leading-[1.7] text-white placeholder:text-white/80 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            aria-label="Search jobs"
            className="mt-2 flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-[12px] bg-brand text-[16px] font-semibold text-white transition-colors hover:bg-brand-hover sm:mt-0 sm:w-12"
          >
            <SearchIcon className="h-6 w-6" />
            <span className="sm:hidden">Search</span>
          </button>
        </form>

        {/* ===================== Trending ===================== */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4">
          <span className="font-manrope text-sm leading-[1.3] text-white/70 sm:text-[16px]">
            Trending Position
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {TRENDING_POSITIONS.map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => handleTrendingClick(pos)}
                className="flex h-[33px] items-center rounded-full border border-white/10 bg-[#1a1a1b] px-3 font-manrope text-[14px] leading-[1.5] text-white transition-colors hover:border-white/25 hover:bg-[#252528]"
              >
                {pos}
              </button>
            ))}
          </div>
        </div>

        {/* ===================== Stats ===================== */}
        <div className="mt-24 w-full pt-12 pb-16 sm:mt-40 sm:pt-16 sm:pb-20 lg:mt-[286px] lg:pt-[72px] lg:pb-[72px]">
          <h2 className="mx-auto max-w-[600px] text-center font-instrument text-[28px] font-medium leading-[1.3] tracking-[-0.5px] text-white/70 sm:text-[32px] lg:text-[40px] lg:tracking-[-1px]">
            Assisting over 15,000 job seekers find their dream positions.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 xl:grid-cols-4">
            {STATS.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.label}
                  className="flex h-[254px] flex-col rounded-[16px] border border-white/10 bg-gradient-to-b from-[#313131] to-[#010102] p-6"
                >
                  <Icon className="h-6 w-6 shrink-0 text-white" />

                  <div className="mt-[72px]">
                    <div className="font-jakarta text-[56px] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                      {stat.value}
                    </div>
                    <div className="mt-4 font-inter-tight text-[18px] leading-[1.65] text-white">
                      {stat.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
