"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import {
  COMPACT_REVIEWS_ROW_1,
  COMPACT_REVIEWS_ROW_2,
  CompactReview,
  HERO_SLIDES,
  MAIN_CATEGORIES,
  MainCategory,
  PHOTO_TESTIMONIALS,
  SUB_CATEGORIES,
} from "@/data/testimonials";

const WRAP = "mx-auto w-[88%] max-w-[1240px] lg:w-[84%]";

function CompactReviewCard({ review }: { review: CompactReview }) {
  return (
    <article className="w-[270px] shrink-0 rounded-2xl bg-white p-4 shadow-[0_2px_12px_rgba(30,61,52,0.06)] sm:w-[295px] sm:p-5">
      <div
        className="flex items-center gap-0.5 text-[#1e3d34]"
        role="img"
        aria-label="5 out of 5 stars"
      >
        {Array.from({ length: 5 }).map((_, idx) => (
          <Star key={idx} size={11} fill="currentColor" aria-hidden="true" />
        ))}
      </div>

      <p className="mt-2.5 line-clamp-3 min-h-[54px] text-xs leading-relaxed text-[#1e3d34]">
        &ldquo;{review.quote}&rdquo;
      </p>

      <div className="mt-4 flex items-center justify-between gap-2 pt-1">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white"
            style={{ backgroundColor: review.avatarColor }}
          >
            {review.initials}
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[11px] font-semibold text-[#1e3d34]">
              {review.name}
            </p>
            <p className="truncate text-[10px] text-[#1e3d34]/65">
              {review.city}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-[#1e3d34]/40 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-[#1e3d34]">
          {review.tag}
        </span>
      </div>
    </article>
  );
}

export default function TestimonialsView() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [heroAnnouncement, setHeroAnnouncement] = useState("");
  const [activeCategory, setActiveCategory] = useState<MainCategory>(
    "Lifestyle Disease Management"
  );
  const [activeSub, setActiveSub] = useState<string>("PCOS");
  const [tabAnnouncement, setTabAnnouncement] = useState("");

  const mainTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const subTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const subOptions = SUB_CATEGORIES[activeCategory];
  const currentHero = HERO_SLIDES[heroSlide];

  const handleHeroChange = (index: number) => {
    setHeroSlide(index);
    setHeroAnnouncement(
      `Slide ${index + 1} of ${HERO_SLIDES.length}: ${HERO_SLIDES[index].headline}`
    );
  };

  const handleCategorySelect = (category: MainCategory) => {
    const nextSubs = SUB_CATEGORIES[category];
    const defaultSub = nextSubs[0];
    setActiveCategory(category);
    setActiveSub(defaultSub);
    setTabAnnouncement(`Showing ${category} testimonials, ${defaultSub}`);
  };

  const handleSubSelect = (sub: string) => {
    setActiveSub(sub);
    subTabRefs.current[subOptions.indexOf(sub)]?.scrollIntoView({
      block: "nearest",
      inline: "nearest",
      behavior: "smooth",
    });
    setTabAnnouncement(`Showing ${activeCategory}, ${sub} testimonials`);
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent,
    index: number,
    length: number,
    onSelectIndex: (nextIdx: number) => void,
    refs: React.MutableRefObject<(HTMLButtonElement | null)[]>
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (index + 1) % length;
    else if (e.key === "ArrowLeft") next = (index - 1 + length) % length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = length - 1;

    if (next !== null) {
      e.preventDefault();
      refs.current[next]?.focus();
      onSelectIndex(next);
    }
  };

  // Step through sub-filters via the < and > controls beside the progress bar
  const subIndex = Math.max(0, subOptions.indexOf(activeSub));
  const progressRatio =
    subOptions.length > 1 ? subIndex / (subOptions.length - 1) : 0;

  const stepSub = (dir: 1 | -1) => {
    const nextIdx = (subIndex + dir + subOptions.length) % subOptions.length;
    handleSubSelect(subOptions[nextIdx]);
  };

  // Select up to 6 testimonials matching active category + sub-filter
  const visibleCards = useMemo(() => {
    const categoryPool = PHOTO_TESTIMONIALS.filter(
      (item) => item.category === activeCategory
    );

    if (activeSub === "All") {
      return categoryPool.slice(0, 6);
    }

    const exact = categoryPool.filter((item) => item.subCategory === activeSub);
    if (exact.length >= 6) {
      return exact.slice(0, 6);
    }

    const rest = categoryPool.filter((item) => item.subCategory !== activeSub);
    return [...exact, ...rest].slice(0, 6);
  }, [activeCategory, activeSub]);

  return (
    <div className="bg-[#1e3d34] text-[#1e3d34]">
      <style>{`
        @keyframes vd-marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes vd-marquee-right {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @media (min-width: 768px) and (prefers-reduced-motion: no-preference) {
          .vd-marquee-track-left {
            animation: vd-marquee-left 48s linear infinite;
          }
          .vd-marquee-track-right {
            animation: vd-marquee-right 54s linear infinite;
            animation-delay: -20s;
          }
          .vd-marquee-group:hover .vd-marquee-track-left,
          .vd-marquee-group:focus-within .vd-marquee-track-left,
          .vd-marquee-group:hover .vd-marquee-track-right,
          .vd-marquee-group:focus-within .vd-marquee-track-right {
            animation-play-state: paused;
          }
        }
      `}</style>

      {/* HERO FEATURED CASE STUDY BANNER */}
      <section
        aria-roledescription="carousel"
        aria-label="Featured member case studies"
        className="relative overflow-hidden bg-[#1e3d34] text-white"
      >
        <Image
          key={currentHero.id}
          src={currentHero.image}
          alt={currentHero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-right md:object-center"
        />
        <div className="absolute inset-0 bg-[#1e3d34]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e3d34] via-[#1e3d34]/65 to-transparent" />

        <div className={`${WRAP} relative pb-40 pt-16 md:pb-48 md:pt-24`}>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200/90">
            {currentHero.eyebrow}
          </p>
          <p className="mt-3 max-w-lg text-2xl font-medium leading-snug tracking-normal text-white md:text-4xl">
            {currentHero.headline}
          </p>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-white/85 md:text-sm">
            {currentHero.subtext}
          </p>

          <Link
            href={currentHero.href}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-medium text-[#1e3d34] shadow-sm transition hover:bg-[#f1f5ee] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>View case study</span>
            <ArrowRight size={13} className="-rotate-45" aria-hidden="true" />
          </Link>

          {/* Carousel indicator dots */}
          <nav
            aria-label="Choose a featured case study"
            className="mt-10 flex items-center justify-center gap-1"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isCurrent = idx === heroSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleHeroChange(idx)}
                  aria-label={`Go to slide ${idx + 1} of ${HERO_SLIDES.length}: ${slide.headline}`}
                  aria-current={isCurrent ? "true" : undefined}
                  className="grid min-h-[24px] min-w-[24px] place-items-center rounded-full p-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    aria-hidden="true"
                    className={`block h-2 rounded-full transition-all duration-200 ${
                      isCurrent ? "w-5 bg-white" : "w-2 bg-white/45 hover:bg-white/70"
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <p className="sr-only" role="status" aria-live="polite">
            {heroAnnouncement}
          </p>
        </div>
      </section>

      {/* ROUNDED STONE SHEET */}
      <section className="relative z-10 -mt-24 rounded-[40px] bg-[#e6e6e4] pb-16 pt-14 md:-mt-28 md:rounded-[56px] md:pb-24 md:pt-20">
        {/* TOP HEADER + PROGRESS CONTROL */}
        <div className={WRAP}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-lg">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1e3d34]">
                THE VEDIQUE EXPERIENCE
              </p>
              <h1 className="mt-2.5 text-3xl font-medium leading-[1.12] tracking-normal text-[#1e3d34] sm:text-4xl lg:text-[44px]">
                Real Experience,
                <br />
                Real Health Journey.
              </h1>
            </div>

            <div className="w-full max-w-sm">
              <p className="text-xs leading-relaxed text-[#1e3d34]/85 sm:text-sm">
                Explore real stories of people who have taken steps towards
                better health with Vedique.
              </p>

              <div className="mt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => stepSub(-1)}
                  aria-label="Previous focus category"
                  className="grid min-h-[28px] min-w-[28px] place-items-center rounded-full text-[#1e3d34] transition hover:bg-[#1e3d34]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3d34]"
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                </button>

                <div
                  aria-hidden="true"
                  className="relative h-px flex-1 bg-[#1e3d34]/25"
                >
                  <div
                    className="absolute -top-px h-[3px] w-1/3 rounded-full bg-[#1e3d34] transition-[left] duration-300"
                    style={{ left: `${progressRatio * 66.6}%` }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => stepSub(1)}
                  aria-label="Next focus category"
                  className="grid min-h-[28px] min-w-[28px] place-items-center rounded-full text-[#1e3d34] transition hover:bg-[#1e3d34]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3d34]"
                >
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* TIER 1: MAIN CATEGORY TABS */}
          <div
            role="tablist"
            aria-label="Wellness program categories"
            className="mt-10 flex flex-nowrap items-center gap-3 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center md:mt-12"
          >
            {MAIN_CATEGORIES.map((category, idx) => {
              const selected = category === activeCategory;
              return (
                <button
                  key={category}
                  ref={(el) => {
                    mainTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleCategorySelect(category)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(
                      e,
                      idx,
                      MAIN_CATEGORIES.length,
                      (nextIdx) =>
                        handleCategorySelect(MAIN_CATEGORIES[nextIdx]),
                      mainTabRefs
                    )
                  }
                  className={`relative shrink-0 whitespace-nowrap rounded-full border px-5 py-2 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3d34] sm:px-7 sm:text-sm ${
                    selected
                      ? "border-[#1e3d34] bg-[#1e3d34] text-white"
                      : "border-[#1e3d34]/45 bg-transparent text-[#1e3d34] hover:border-[#1e3d34] hover:bg-white/60"
                  }`}
                >
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-white align-middle"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>

          {/* TIER 2: SUB-CATEGORY FILTER TABS */}
          <div
            role="tablist"
            aria-label={`${activeCategory} conditions and focus areas`}
            className="mt-4 flex flex-nowrap items-center gap-2.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center"
          >
            {subOptions.map((sub, idx) => {
              const selected = sub === activeSub;
              return (
                <button
                  key={sub}
                  ref={(el) => {
                    subTabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleSubSelect(sub)}
                  onKeyDown={(e) =>
                    handleTabKeyDown(
                      e,
                      idx,
                      subOptions.length,
                      (nextIdx) => handleSubSelect(subOptions[nextIdx]),
                      subTabRefs
                    )
                  }
                  className={`relative shrink-0 whitespace-nowrap rounded-full border px-5 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e3d34] ${
                    selected
                      ? "border-[#1e3d34] bg-[#1e3d34] text-white"
                      : "border-[#1e3d34]/45 bg-transparent text-[#1e3d34] hover:border-[#1e3d34] hover:bg-white/60"
                  }`}
                >
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-white align-middle"
                    />
                  )}
                  {sub}
                </button>
              );
            })}
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {tabAnnouncement}
          </p>

          {/* 3x2 PHOTO TESTIMONIAL CARDS GRID */}
          <div
            role="tabpanel"
            aria-label={`${activeCategory} — ${activeSub} stories`}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-6"
          >
            {visibleCards.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-[24px] bg-white p-4 shadow-[0_1px_4px_rgba(30,61,52,0.06)] transition-shadow hover:shadow-md sm:p-5"
              >
                <div>
                  <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-2xl bg-[#f3f3f1]">
                    <Image
                      src={item.image}
                      alt={`${item.name}, Vedique member`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-top"
                    />
                  </div>

                  <div
                    className="mt-4 flex items-center gap-1 text-[#1e3d34]"
                    role="img"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        size={13}
                        fill="currentColor"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-3 text-sm font-medium leading-snug text-[#1e3d34]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 pt-1">
                  <span className="text-[11px] font-semibold text-[#1e3d34]">
                    {item.name} &middot; Vedique member
                  </span>
                  <span className="shrink-0 rounded-full border border-[#1e3d34]/45 px-3 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#1e3d34]">
                    {item.tag}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* BOTTOM TWO STAGGERED HORIZONTAL REVIEW STRIPS */}
        <div
          aria-label="More member stories"
          className="vd-marquee-group mt-14 space-y-5 overflow-hidden pt-2 lg:mt-20 lg:space-y-6"
        >
          {/* Row 1 */}
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-hidden">
            <div className="vd-marquee-track-left flex w-max">
              <div className="flex gap-4 px-4 sm:gap-5 md:pl-0 md:pr-5">
                {COMPACT_REVIEWS_ROW_1.map((review) => (
                  <CompactReviewCard key={review.id} review={review} />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="hidden gap-4 pr-4 sm:gap-5 sm:pr-5 md:flex"
              >
                {COMPACT_REVIEWS_ROW_1.map((review) => (
                  <CompactReviewCard key={`${review.id}-dup`} review={review} />
                ))}
              </div>
            </div>
          </div>

          {/* Row 2 (staggered offset) */}
          <div className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:overflow-hidden">
            <div className="vd-marquee-track-right flex w-max">
              <div className="flex gap-4 pl-14 pr-4 sm:gap-5 md:pl-0 md:pr-5">
                {COMPACT_REVIEWS_ROW_2.map((review) => (
                  <CompactReviewCard key={review.id} review={review} />
                ))}
              </div>
              <div
                aria-hidden="true"
                className="hidden gap-4 pr-4 sm:gap-5 sm:pr-5 md:flex"
              >
                {COMPACT_REVIEWS_ROW_2.map((review) => (
                  <CompactReviewCard key={`${review.id}-dup`} review={review} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
