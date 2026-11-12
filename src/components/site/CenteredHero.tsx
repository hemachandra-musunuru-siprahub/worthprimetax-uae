import { Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, FileText, ShieldCheck, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "./primitives";
import heroRobot from "@/assets/service-pages/services-hero-robot.webp";

// Icons for the floating cards and the feature bar, in order.
const CARD_ICONS: LucideIcon[] = [FileText, ShieldCheck];
const HIGHLIGHT_ICONS: LucideIcon[] = [FileText, ShieldCheck, BadgeCheck];

/**
 * Centred hero in the client's 3D style, shared by the Services page and every service page: a
 * bold sans-serif heading (its last word in bright blue), an optional tagline, the intro and a
 * gradient button stacked in the middle, then the robot illustration with optional floating cards
 * either side and a feature bar along its foot. Cards and highlights only ever show copy the page
 * already has (a service's own capabilities), never new wording.
 */
export function CenteredHero({
  heading,
  tagline,
  intro,
  ctaLabel,
  cards = [],
  highlights = [],
}: {
  heading: string;
  /** A second, smaller heading line under the title. */
  tagline?: string;
  /** One paragraph, or several. */
  intro: string | string[];
  /** Button label; the button links to the enquiry form. No button when unset. */
  ctaLabel?: string;
  /** Up to two short lines shown as floating cards beside the illustration. */
  cards?: string[];
  /** Up to three short lines shown in the bar under the illustration. */
  highlights?: string[];
}) {
  const split = heading.lastIndexOf(" ");
  const paragraphs = typeof intro === "string" ? [intro] : intro;
  const sideCards = cards.slice(0, 2);
  const barItems = highlights.slice(0, 3);
  return (
    <section className="relative isolate overflow-hidden bg-background pb-8 sm:pb-10">
      {/* Soft blue glows behind the copy and the artwork. */}
      <div
        aria-hidden
        className="absolute start-1/2 top-10 -z-10 size-[40rem] -translate-x-1/2 rounded-full bg-tint blur-3xl rtl:translate-x-1/2"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-tint/70 to-transparent"
      />
      {/* The robot illustration fills the background, faded so the copy reads clearly over it.
          Its white background multiplies into the page, so no box shows around it. */}
      <img
        src={heroRobot}
        alt=""
        width={1586}
        height={992}
        fetchPriority="high"
        className="pointer-events-none absolute start-1/2 top-1/2 -z-10 w-[min(72rem,140%)] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.3] mix-blend-multiply rtl:translate-x-1/2"
      />
      <Container className="flex flex-col items-center pt-6 text-center sm:pt-8">
        <h1 className="font-sans text-[clamp(2rem,min(3.8vw,6.5svh),3.75rem)] leading-[1.05] font-extrabold tracking-[-0.03em] text-balance text-primary">
          {split === -1 ? (
            heading
          ) : (
            <>
              {heading.slice(0, split + 1)}
              <span className="text-brand-secondary">{heading.slice(split + 1)}</span>
            </>
          )}
        </h1>
        {tagline && (
          <p className="mt-2 text-[clamp(1.05rem,min(1.7vw,3svh),1.6rem)] leading-snug font-bold text-primary">
            {tagline}
          </p>
        )}
        {/* pre-line keeps any "\n" in the intro as a line break. */}
        <div className="mt-3 max-w-4xl space-y-2 text-[0.9375rem] leading-relaxed whitespace-pre-line text-foreground/85 sm:text-base lg:text-[clamp(0.875rem,1.9svh,1.0625rem)]">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 40)}>{p}</p>
          ))}
        </div>
        {ctaLabel && (
          <Link
            to="/contact"
            hash="contact-form"
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-linear-to-r from-primary to-brand-secondary px-8 py-3 text-sm font-semibold text-primary-foreground lg:py-2.5 shadow-[0_16px_32px_-14px] shadow-brand-secondary/70 transition-transform hover:scale-[1.03] sm:text-base rtl:bg-linear-to-l"
          >
            {ctaLabel}
            <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        )}

        {/* The two capability cards sit side by side above the feature bar. */}
        {sideCards.length > 0 && (
          <ul className="mt-6 grid w-full max-w-md gap-3 sm:max-w-2xl sm:grid-cols-2 lg:max-w-[64rem]">
            {sideCards.map((text, i) => {
              const Icon = CARD_ICONS[i] ?? FileText;
              return (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-2xl border border-brand-secondary/10 bg-card p-4 text-start shadow-[0_14px_30px_-22px] shadow-primary/50"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-tint text-brand-secondary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="text-base leading-snug font-bold text-primary lg:text-sm">{text}</p>
                </li>
              );
            })}
          </ul>
        )}

        {/* Feature bar: one row from sm up, stacked on phones. */}
        {barItems.length > 0 && (
          <ul className="relative mt-3 grid w-full max-w-[64rem] gap-4 rounded-2xl border border-brand-secondary/10 bg-card p-5 text-start shadow-[0_24px_50px_-30px] lg:p-3 shadow-primary/50 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border rtl:sm:divide-x-reverse">
            {barItems.map((text, i) => {
              const Icon = HIGHLIGHT_ICONS[i] ?? BadgeCheck;
              return (
                <li key={text} className="flex items-center gap-3 sm:px-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-tint text-primary">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <p className="text-base leading-snug font-bold text-primary lg:text-sm">{text}</p>
                </li>
              );
            })}
          </ul>
        )}
      </Container>
    </section>
  );
}
