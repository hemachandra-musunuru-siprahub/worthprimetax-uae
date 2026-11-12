import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { pageHead } from "@/lib/seo";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useFounders } from "@/i18n/content";
import { Section, SectionLabel } from "@/components/site/primitives";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import advisersImage from "@/assets/worthprime-advisers-blue.webp";
import { FOUNDER_PHOTOS } from "@/components/site/founderPhotos";
import aboutHeroImage from "@/assets/about-hero-office.webp";
import aboutHeroMobileImage from "@/assets/about-hero-mobile.webp";
import { ServiceMarquee } from "@/components/site/ServiceMarquee";

const HEADING = "font-serif font-bold leading-[1.08] tracking-[-0.01em] text-primary";

export const Route = createFileRoute("/about")({
  head: ({ match }) => pageHead(match.context.lng, "about", "/about"),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useTranslation();
  const story = t("about.storyBody");
  const split = story.indexOf(". ");
  const storyParagraphs =
    split === -1 ? [story] : [story.slice(0, split + 1), story.slice(split + 2)];
  return (
    <>
      {/* Skip the layout's nav spacer so the photo runs up behind the transparent bar. */}
      {/* Phones (max-sm) follow the service hero: the photo sits behind the copy under a white
          wash so the service strip shows on the first screen. sm and up keep the chevron layout. */}
      <section className="relative isolate overflow-hidden before:!hidden">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 hidden bg-linear-to-r from-background from-55% via-background/85 via-75% to-background/0 max-sm:block rtl:bg-linear-to-l"
        />
        {/* Lifts the lower part of the phone photo (navy desk and shelves) so the copy stays readable. */}
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 -z-10 hidden h-2/5 bg-linear-to-t from-background from-30% via-background/80 to-background/0 max-sm:block"
        />
        {/* Phones use a bright office interior (city view, desk on the right) instead of the
            logo-wall photo. */}
        <img
          src={aboutHeroMobileImage}
          alt=""
          width={1024}
          height={1536}
          className="absolute inset-0 -z-20 hidden size-full object-cover object-[right_top] max-sm:block rtl:-scale-x-100"
        />
        {/* sm and up: the office photo fills the hero. Its own left side already fades to white, and a
            light wash from the start side keeps the copy readable on narrower screens. */}
        <img
          src={aboutHeroImage}
          alt={t("about.heroImageAlt")}
          width={1672}
          height={941}
          fetchPriority="high"
          className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover object-[right_center] max-sm:hidden rtl:-scale-x-100"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-linear-to-r from-background/90 from-25% via-background/60 via-45% to-background/0 to-65% max-sm:hidden rtl:bg-linear-to-l lg:from-background/60 lg:via-background/20"
        />
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-[44rem] px-5 pt-24 pb-10 sm:px-8 sm:pt-32 sm:pb-24 lg:ps-[max(2rem,calc((100vw-1200px)/2))] lg:pt-40 lg:pb-32">
            <h1
              className={cn(
                "text-[clamp(2.3rem,3.9vw,3.6rem)] max-sm:text-[1.95rem] max-sm:leading-[1.05]",
                HEADING,
              )}
            >
              {t("about.storyLabel")}
            </h1>
            {/* Phones only: a short rule under the heading, and the hero buttons below the intro. */}
            <span
              className="mt-5 hidden h-0.5 w-12 rounded-full bg-brand-secondary/60 max-sm:block"
              aria-hidden
            />
            {/* The story reads as two paragraphs: the opening sentence, then the rest. */}
            {storyParagraphs.map((p, i) => (
              <p
                key={p}
                className={cn(
                  "max-w-xl leading-relaxed max-sm:text-[0.875rem] max-sm:text-foreground/80 sm:text-lg",
                  i === 0 ? "mt-6 max-sm:mt-4" : "mt-4",
                )}
              >
                {p}
              </p>
            ))}
            {/* Phones only: the same two buttons as the home hero, in one row. */}
            <div className="mt-6 hidden gap-2 max-sm:flex">
              <Link
                to="/services"
                className="inline-flex flex-auto items-center justify-center gap-1.5 rounded-md bg-primary px-3 py-3 text-[0.8125rem] leading-[1.43] font-semibold whitespace-nowrap text-primary-foreground"
              >
                <span>
                  {/* "Explore" is dropped on the narrowest phones so both buttons still fit. */}
                  <span className="hidden min-[360px]:inline">{t("common.explore")} </span>
                  {t("common.ourServices")}
                </span>
                <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
              </Link>
              <Link
                to="/contact"
                className="inline-flex flex-auto items-center justify-center rounded-md border border-primary bg-background px-3 py-3 text-[0.8125rem] leading-[1.43] font-semibold whitespace-nowrap text-primary"
              >
                {t("common.bookConsultation")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ServiceMarquee />

      <Founders />
    </>
  );
}

function Founders() {
  const { t } = useTranslation();
  const founders = useFounders();
  const [open, setOpen] = useState<number | null>(null);
  const openFounder = open === null ? undefined : founders[open];
  // "Two perspectives. One purpose." splits after its first sentence.
  const closingHeading = t("about.closingHeading");
  const headingSplit = closingHeading.indexOf(". ");
  const closingLines =
    headingSplit === -1
      ? [closingHeading]
      : [closingHeading.slice(0, headingSplit + 1), closingHeading.slice(headingSplit + 2)];
  const closingBody = t("about.closingBody", { returnObjects: true });
  return (
    <Section>
      <SectionLabel as="h2">{t("about.coFounders")}</SectionLabel>
      {/* One founder per row, photo and text swapping sides each time, with a navy rule between
          them, as in the client's design. */}
      <div className="mt-8 divide-y divide-primary">
        {founders.map((f, i) => (
          <article
            key={f.name}
            className="group grid items-center gap-6 py-8 first:pt-0 sm:gap-10 md:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] md:even:grid-cols-[minmax(0,1fr)_minmax(0,0.42fr)]"
          >
            <div
              className={cn(
                "overflow-hidden rounded-2xl shadow-[0_20px_40px_-28px] shadow-primary/60",
                i % 2 === 1 && "md:order-2",
              )}
            >
              <img
                src={FOUNDER_PHOTOS[i] ?? advisersImage}
                alt={
                  FOUNDER_PHOTOS[i]
                    ? t("about.portraitAlt", { name: f.name })
                    : t("about.advisersAlt")
                }
                width={1408}
                height={1008}
                loading="lazy"
                className="aspect-[8/7] w-full object-cover object-top transition-transform duration-700 ease-out group-focus-within:scale-105 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div>
              <h3 className="font-serif text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight font-bold text-primary">
                {f.name}
              </h3>
              <p className="mt-2 text-sm font-semibold tracking-[0.2em] text-primary uppercase">
                {f.title}
              </p>
              <p className="mt-3 text-base text-foreground/80 sm:text-lg">{f.credential}</p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-foreground/80 sm:text-lg">
                {f.summary}
              </p>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline sm:text-lg"
              >
                {t("about.readBio")}
                <ArrowRight
                  className="size-5 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                  aria-hidden
                />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Closing: the heading's two sentences on their own lines (the second heavier), the first
          paragraph as body copy, and the second as a pull quote, as in the client's design. */}
      <div className="mt-16">
        <h3 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.08] tracking-[-0.02em] text-primary">
          {closingLines.map((line, i) => (
            <span key={line} className={cn("block", i === 0 ? "font-semibold" : "font-bold")}>
              {line}
            </span>
          ))}
        </h3>
        {closingBody[0] && (
          <p className="mt-8 max-w-5xl text-base leading-relaxed text-foreground/80 sm:text-lg">
            {closingBody[0]}
          </p>
        )}
        {closingBody.slice(1).map((p) => (
          <blockquote
            key={p.slice(0, 30)}
            className="mt-10 grid grid-cols-[auto_1fr] gap-5 border-s-4 border-primary bg-tint/70 px-6 py-7 sm:gap-10 sm:px-10"
          >
            <span
              aria-hidden
              className="font-serif text-7xl leading-[0.8] font-bold text-primary/15 sm:text-8xl"
            >
              &ldquo;
            </span>
            <p className="text-base leading-relaxed text-foreground/85 sm:text-xl">{p}</p>
          </blockquote>
        ))}
      </div>

      {/* Full bio opens in a dialog so the cards keep a fixed height. */}
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent
          closeLabel={t("common.close")}
          className="max-h-[85vh] max-w-2xl overflow-y-auto p-0 sm:rounded-2xl"
        >
          {open !== null && openFounder && (
            <>
              <div className="grid gap-5 border-b border-border p-6 sm:grid-cols-[120px_1fr] sm:items-center sm:p-8">
                <img
                  src={FOUNDER_PHOTOS[open] ?? advisersImage}
                  alt=""
                  width={1408}
                  height={1008}
                  className="size-28 rounded-full object-cover object-top"
                />
                <DialogHeader>
                  <DialogTitle className="font-serif text-2xl font-bold text-primary">
                    {openFounder.name}
                  </DialogTitle>
                  <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-primary uppercase">
                    {openFounder.title}
                  </p>
                  <DialogDescription className="text-xs">
                    {openFounder.credential}
                  </DialogDescription>
                </DialogHeader>
              </div>
              <div className="space-y-4 p-6 text-sm leading-relaxed text-muted-foreground sm:p-8">
                {openFounder.bio.map((p) => (
                  <p key={p.slice(0, 30)}>{p}</p>
                ))}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}
