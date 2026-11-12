import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { pageHead } from "@/lib/seo";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  Building2,
  Calculator,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Landmark,
  type LucideIcon,
} from "lucide-react";
import { useFaqGroups, useReasons, useServices } from "@/i18n/content";
import {
  Container,
  Reveal,
  Section,
  useInView,
  useSnapCarousel,
} from "@/components/site/primitives";
import { ServiceCard } from "@/components/site/ServiceCard";
import { SERVICE_GRID } from "@/components/site/serviceGrid";
import { ContactSection } from "@/components/site/ContactSection";
import { ServiceMarquee } from "@/components/site/ServiceMarquee";
import { cn } from "@/lib/utils";
import heroImage from "@/assets/home-hero-dubai-skyline.webp";
import heroMobileImage from "@/assets/home-hero-mobile.webp";
import advisoryImage from "@/assets/home-advisory-meeting.webp";
import workspaceImage from "@/assets/worthprime-workspace.webp";
import clientsVideoCover from "@/assets/clients-video-cover.webp";

export const Route = createFileRoute("/")({
  head: ({ match }) => pageHead(match.context.lng, "home", "/"),
  component: Index,
});

function Index() {
  return (
    <>
      {/* On large screens the hero fills the first screen so the service strip sits on its bottom edge.
          The layout's nav spacer moves from this wrapper into the hero, so the photo still runs up
          behind the transparent nav. */}
      {/* Portrait tablets (e.g. iPad at 1024x1366) skip the full-screen stretch: on a tall screen it
          made the photo huge and squeezed the copy into the top. The hero sizes to its content there. */}
      <div className="before:!hidden lg:landscape:flex lg:landscape:min-h-svh lg:landscape:flex-col">
        <Hero />
        <ServiceMarquee />
      </div>
      {/* Follows the hero intro, in the order of the client's document. */}
      <WhatComesNext />
      <ServicesGrid />
      <ProofSection />
      <ClientExperience />
      <ClarityBand />
      <Faq />
      <ContactSection compact />
    </>
  );
}

function Hero() {
  const { t } = useTranslation();
  // The intro shows its first half until the visitor asks for the rest.
  const [introOpen, setIntroOpen] = useState(false);
  // While the intro is open the photo keeps the hero's collapsed height, so the extra text makes
  // the hero taller without the cover photo zooming in.
  const heroRef = useRef<HTMLElement | null>(null);
  const [photoHeight, setPhotoHeight] = useState<number | null>(null);
  const toggleIntro = () => {
    setPhotoHeight(introOpen ? null : (heroRef.current?.offsetHeight ?? null));
    setIntroOpen(!introOpen);
  };
  const introToggle = (
    <button
      type="button"
      aria-expanded={introOpen}
      aria-controls="hero-intro-more"
      onClick={toggleIntro}
      className="font-semibold whitespace-nowrap text-primary underline underline-offset-2 hover:no-underline"
    >
      {introOpen ? t("common.readLess") : t("common.readMore")}
    </button>
  );
  return (
    <section
      ref={heroRef}
      className="relative isolate overflow-hidden bg-background text-foreground before:block before:h-16 before:content-[''] lg:flex-1"
    >
      {/*
       * The photo fills the hero at every size; a soft white wash, strongest on the left, keeps the
       * navy copy readable while the advisers stay clear on the right, as in the approved design.
       */}
      {/* Phones use the advisers photo cut from the approved mobile design (its baked-in text and
          buttons removed), in the same place: the right half, from just above the heading. The file
          carries a blurred strip past the woman's shoulder that fades to white, and the left edge
          fades along a curve, so she is never cut off in a straight line. The top and bottom fade
          into the white too, so the copy beside it sits on plain white. */}
      <img
        src={heroMobileImage}
        alt=""
        width={502}
        height={812}
        fetchPriority="high"
        className="absolute end-0 top-[4.5rem] -z-10 hidden h-auto w-[58.1%] [mask-composite:intersect] [mask-image:radial-gradient(ellipse_100%_70%_at_100%_50%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_16%,black_58%,transparent_84%)] max-sm:block rtl:-scale-x-100"
      />
      <div
        className={cn(
          "absolute -z-10 max-sm:hidden",
          photoHeight
            ? "inset-x-0 top-0 [mask-image:linear-gradient(to_bottom,black_85%,transparent)]"
            : "inset-0",
        )}
        style={photoHeight ? { height: photoHeight } : undefined}
      >
        <img
          src={heroImage}
          alt={t("home.heroImageAlt")}
          width={1672}
          height={941}
          fetchPriority="high"
          className="h-full w-full object-cover object-[75%_center] rtl:-scale-x-100"
        />
        {/* A left-side fade behind the copy (no flat white wash over the whole photo), so the text
            stays readable while the advisers stay clear on the right. Tablets, where the copy runs
            further across the photo, get a stronger fade. */}
        <div
          className="absolute inset-0 bg-linear-to-r rtl:bg-linear-to-l from-background/85 from-20% via-background/60 via-42% to-transparent to-62% max-lg:from-background/92 max-lg:from-40% max-lg:via-background/75 max-lg:via-65% max-lg:to-95% lg:portrait:from-background/92 lg:portrait:from-40% lg:portrait:via-background/75 lg:portrait:via-65% lg:portrait:to-95%"
          aria-hidden
        />
      </div>
      {/* Wider than the standard container, like the reference; the nav widens to match on this page. */}
      <Container className="relative max-w-[1540px] lg:px-10">
        <div className="flex max-w-[900px] flex-col pt-16 pb-20 max-sm:pt-10 max-sm:pb-9 sm:pt-20 sm:pb-24 lg:landscape:pt-[min(4rem,8svh)] lg:landscape:pb-[min(5rem,8svh)]">
          {/* Same heading size as the Services hero (BackdropHero). */}
          <h1 className="font-serif text-[clamp(2rem,3.4vw,3.5rem)] leading-[1.12] font-bold tracking-[-0.02em] text-primary max-sm:text-[1.75rem] max-sm:leading-[1.1]">
            {/* One sentence a line from tablet up; phones break the longer two again so they stay
                beside the photo. */}
            <span className="block">{t("home.hero.line1")}</span>{" "}
            <span className="block sm:whitespace-nowrap">
              <span className="max-sm:block">{t("home.hero.line2a")}</span> {t("home.hero.line2b")}
            </span>{" "}
            <span className="block sm:whitespace-nowrap">
              <span className="max-sm:block">{t("home.hero.line3a")}</span> {t("home.hero.line3b")}
            </span>
          </h1>
          <div className="mt-2 max-w-[37rem] text-base leading-relaxed text-foreground/85 max-sm:mt-3 max-sm:text-xs max-sm:leading-[1.5] sm:text-[0.9375rem] sm:max-w-[30rem] lg:landscape:max-w-[min(42rem,37vw)] xl:text-[clamp(0.875rem,1.6svh,0.9375rem)]">
            <p>
              {/* Phones: an empty float the size of the photo's area keeps the text in the narrow
                  column beside the photo, then the rest of the paragraph runs full width below it.
                  Its height tracks the photo, which scales with the screen width: the photo has
                  faded out 72px + 79vw from the top of the hero, and the paragraph starts about
                  270px down. */}
              <span
                aria-hidden
                className="float-end hidden h-[calc(79vw-11.625rem)] w-[calc(100%-10.5rem)] max-sm:block"
              />
              <span className="mb-[0.5lh] block font-bold text-primary">{t("home.hero.lead")}</span>
              {t("home.hero.intro")}
              {!introOpen && <> {introToggle}</>}
              {/* Opened, the rest starts on its own line after a small gap (half a line), and "Read less"
                  follows it. */}
              {introOpen && (
                <span id="hero-intro-more" className="mt-[0.5lh] block">
                  {t("home.hero.more1")}
                  <span className="mt-[0.5lh] block">
                    {t("home.hero.more2")} {introToggle}
                  </span>
                </span>
              )}
              {/* The client wants this line to close the intro, after all of the paragraph above. */}
              <span className="mt-[0.5lh] block font-semibold text-primary max-sm:text-[0.8125rem]">
                {t("home.hero.highlight")}
              </span>
            </p>
          </div>
          {/* Phones: both buttons share one row across the full width. */}
          <div className="mt-8 flex flex-wrap gap-4 max-sm:mt-5 max-sm:flex-nowrap max-sm:gap-2 xl:mt-[clamp(1rem,3.4svh,2rem)]">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2 text-[0.8125rem] font-semibold text-primary-foreground transition-transform hover:scale-[1.03] max-sm:flex-auto max-sm:justify-center max-sm:gap-1.5 max-sm:px-3 max-sm:py-3 max-sm:text-[0.8125rem] max-sm:whitespace-nowrap"
            >
              <span>
                {/* "Explore" is dropped on the narrowest phones so both buttons still fit in one row. */}
                <span className="hidden min-[360px]:max-sm:inline">{t("common.explore")} </span>
                {t("common.ourServices")}
              </span>
              <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-primary bg-background/70 px-5 py-2 text-[0.8125rem] font-semibold text-primary transition-transform hover:scale-[1.03] max-sm:flex-auto max-sm:justify-center max-sm:bg-background max-sm:px-3 max-sm:py-3 max-sm:text-[0.8125rem] max-sm:whitespace-nowrap"
            >
              {t("common.bookConsultation")}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

function WhatComesNext() {
  const { t } = useTranslation();
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        {/* A pale panel sits offset behind the photo's top-left corner. */}
        <Reveal className="relative ps-4 pt-4 sm:ps-6 sm:pt-6">
          <span
            aria-hidden
            className="absolute start-0 top-0 h-[70%] w-[60%] rounded-3xl bg-tint"
          />
          <img
            src={advisoryImage}
            alt={t("home.whatNext.imageAlt")}
            width={1448}
            height={1086}
            loading="lazy"
            className="relative aspect-[4/3] w-full rounded-3xl object-cover object-[40%_center] shadow-[0_24px_50px_-30px] shadow-primary/50"
          />
        </Reveal>
        <Reveal delay={100}>
          <p className="text-[clamp(1.15rem,1.7vw,1.5rem)] leading-relaxed text-foreground">
            {t("home.whatNext.body")} {t("home.whatNext.role")}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

/** Full-width call-to-action band that sits above the FAQs. */
function ClarityBand() {
  const { t } = useTranslation();
  // The heading's last word is picked out in light blue, as in the client's design.
  const heading = t("home.whatNext.heading");
  const split = heading.lastIndexOf(" ");
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-r rtl:bg-linear-to-l from-hero to-brand-secondary text-hero-foreground">
      {/* Two faint arcs on the far side, as in the design. */}
      <span
        aria-hidden
        className="absolute -end-40 top-1/4 -z-10 size-[30rem] rounded-full border border-hero-foreground/15"
      />
      <span
        aria-hidden
        className="absolute -end-24 top-[40%] -z-10 size-[30rem] rounded-full border border-hero-foreground/10"
      />
      <Container className="flex flex-col gap-6 py-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
        <div className="max-w-[44rem]">
          <h2 className="font-serif text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.15] font-bold tracking-[-0.01em] text-hero-foreground">
            {heading.slice(0, split + 1)}
            <span className="text-accent-on-dark">{heading.slice(split + 1)}</span>
          </h2>
          <p className="mt-3 text-[clamp(1rem,1.2vw,1.125rem)] leading-snug text-hero-foreground/90">
            {t("home.whatNext.band")}
          </p>
        </div>
        <Link
          to="/contact"
          hash="contact-form"
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-hero-foreground px-7 py-4 font-semibold text-primary shadow-[0_18px_40px_-20px] shadow-black/50 transition-transform hover:scale-[1.03] lg:self-auto"
        >
          {t("common.talkToUs")} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
        </Link>
      </Container>
    </section>
  );
}

function ProofSection() {
  const { t, i18n } = useTranslation();
  const reasons = useReasons();
  const total = reasons.length;
  // Grid columns mirror in RTL but translateX does not, so the deck offsets flip sign.
  const flip = i18n.dir() === "rtl" ? -1 : 1;
  // On narrow screens the cards become a swipeable track; on desktop tapping a card highlights it.
  const { active, setActive, trackRef, itemRefs: cardRefs } = useSnapCarousel(total);
  // Not `once`: the cards fan out as they come into view, gather back into a deck while still on
  // screen as scrolling down carries them into the top quarter, and fan out again on the way back
  // up. The top margin keeps that quarter out of the measured view so the closing can be seen.
  const { ref: cardsRef, inView: cardsInView } = useInView<HTMLDivElement>(
    0.5,
    false,
    "-25% 0px 0px 0px",
  );

  return (
    <section
      aria-labelledby="why-worthprime-heading"
      className="relative isolate overflow-hidden bg-background py-12 sm:py-16"
    >
      <div
        className="absolute inset-0 -z-10 bg-linear-to-b from-background via-tint/70 to-background"
        aria-hidden
      />
      <div
        className="absolute top-1/4 right-0 -z-10 size-[36rem] rounded-full bg-brand-secondary/10 blur-3xl"
        aria-hidden
      />
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div className="min-w-0">
            <h2
              id="why-worthprime-heading"
              className="font-serif text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[1.02] font-bold tracking-[-0.02em] text-balance text-primary"
            >
              {t("home.why.heading")}
            </h2>
            <p className="mt-4 font-serif text-[clamp(1.25rem,2vw,1.6rem)] leading-snug font-semibold text-primary">
              {t("home.why.subheading")}
            </p>
            <p className="mt-6 max-w-[38rem] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {t("home.why.p1")}
            </p>
            <p className="mt-4 max-w-[38rem] text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
              {t("home.why.p2")}
            </p>
          </div>

          <Reveal className="min-w-0">
            <div className="relative overflow-hidden rounded-2xl border border-brand-secondary/20 bg-card shadow-[0_24px_60px_-28px] shadow-primary/35">
              {/* Decorative: the section copy beside it carries the message. */}
              <img
                src={workspaceImage}
                alt=""
                width={1672}
                height={941}
                loading="lazy"
                className="aspect-16/9 w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary/5"
                aria-hidden
              />
            </div>
          </Reveal>
        </div>

        <div ref={cardsRef}>
          <div
            ref={trackRef}
            role="region"
            aria-roledescription={t("common.carousel")}
            aria-label={t("home.why.carouselLabel")}
            className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pt-1 pb-4 [scrollbar-width:none] sm:mx-0 sm:mt-12 sm:grid sm:auto-rows-fr sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-6 [&::-webkit-scrollbar]:hidden"
          >
            {reasons.map((r, i) => {
              const isActive = active === i;
              // Desktop lays the cards out three over two, all the same size with the bottom pair centred. Each card
              // starts gathered in the middle of the grid and flies out to its own place, one after
              // another: the top row drops down from above its centre, the bottom row rises to it.
              const topRow = i < 3;
              const fly = {
                "--fly-x": topRow
                  ? `calc(${flip} * ${1 - i} * (100% + 1.25rem))`
                  : `calc(${flip} * ${i === 3 ? 1 : -1} * (50% + 0.625rem))`,
                "--fly-y": topRow ? "55%" : "-55%",
              } as CSSProperties;
              return (
                <article
                  key={r.title}
                  ref={(n) => {
                    cardRefs.current[i] = n;
                  }}
                  aria-roledescription={t("common.slide")}
                  aria-label={t("common.slideOf", { current: i + 1, total })}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setActive(i)}
                  // Opening, the cards leave the middle one at a time; gathering back, together.
                  style={{
                    ...fly,
                    zIndex: total - i,
                    transitionDelay: cardsInView ? `${i * 300}ms` : "0ms",
                  }}
                  className={cn(
                    "flex w-[85%] shrink-0 snap-start transition-all duration-1000 ease-out motion-reduce:transition-none sm:w-auto",
                    topRow
                      ? "lg:col-span-2"
                      : i === 3
                        ? "lg:col-span-2 lg:col-start-2"
                        : "lg:col-span-2",
                    cardsInView
                      ? "translate-x-0 translate-y-0 scale-100 opacity-100"
                      : "translate-y-6 opacity-0 lg:translate-x-(--fly-x) lg:translate-y-(--fly-y) lg:scale-90",
                  )}
                >
                  <div
                    className={cn(
                      // Pale blue cards with a soft blue edge; the selected one gets a stronger edge.
                      "flex w-full flex-col items-center rounded-2xl border bg-tint px-5 py-6 text-center transition-[box-shadow,border-color,transform] duration-300 ease-out hover:-translate-y-1 sm:px-7",
                      isActive
                        ? "border-brand-secondary/60 shadow-[0_22px_44px_-24px] shadow-primary/40"
                        : "border-brand-secondary/15 shadow-[0_14px_36px_-26px] shadow-primary/35 hover:border-brand-secondary/40",
                    )}
                  >
                    <h3 className="text-base leading-snug font-bold text-primary sm:text-lg">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-[0.8125rem] leading-relaxed text-foreground/85 sm:text-sm">
                      {r.body}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl font-serif text-[clamp(1.2rem,1.7vw,1.5rem)] leading-snug font-semibold text-primary">
            {t("home.why.closing")}
          </p>
          <Link
            to="/services"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
          >
            {t("home.why.cta")} <ArrowRight className="size-4 rtl:-scale-x-100" aria-hidden />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function ServicesGrid() {
  const { t } = useTranslation();
  const services = useServices();
  return (
    <Section id="services">
      <h2 className="text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] text-primary">
        {t("common.ourServices")}
      </h2>
      <div className={cn("mt-8", SERVICE_GRID)}>
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 5) * 80}>
            <ServiceCard service={s} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ClientExperience() {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="client-experience-heading"
      className="relative isolate overflow-hidden bg-background py-12 sm:py-16"
    >
      <div
        className="absolute inset-0 -z-10 bg-linear-to-b from-background via-tint/60 to-background"
        aria-hidden
      />
      <div
        className="absolute end-6 top-16 -z-10 hidden h-28 w-40 [background-image:radial-gradient(var(--theme-border)_1.5px,transparent_1.5px)] [background-size:18px_18px] md:block"
        aria-hidden
      />
      <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div>
          {/* Same heading size as "Why Businesses Choose WorthPrime Tax"; the subheading is one line
              in one style, as the client asked. */}
          <h2
            id="client-experience-heading"
            className="font-serif text-[clamp(2.3rem,4.6vw,3.8rem)] leading-[1.02] font-bold tracking-[-0.02em] text-balance text-primary"
          >
            {t("clients.heading")}
          </h2>
          <p className="mt-4 font-serif text-[clamp(1.25rem,2vw,1.6rem)] leading-snug font-semibold text-primary">
            {t("clients.subheading")}
          </p>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-[1.0625rem]">
            {t("clients.intro")}
          </p>
          <p className="mt-4 font-semibold text-primary">{t("clients.tagline")}</p>
        </div>
        {/* The video sits in a framed card with a pale panel offset behind it, like the advisers
            photo higher up the page. It only plays when the visitor presses play. */}
        <Reveal delay={100} className="relative pe-4 pb-4 sm:pe-6 sm:pb-6">
          <span
            aria-hidden
            className="absolute end-0 bottom-0 h-[70%] w-[60%] rounded-3xl bg-linear-to-br from-brand-secondary/25 to-tint"
          />
          <div className="relative overflow-hidden rounded-3xl border-4 border-card bg-hero shadow-[0_30px_60px_-30px] shadow-primary/60">
            {/* The branded cover shows until the visitor presses play (the clip itself opens on black). */}
            <video
              src="/video/video_60s.mp4"
              poster={clientsVideoCover}
              controls
              playsInline
              preload="metadata"
              aria-label={t("clients.videoLabel")}
              className="aspect-video w-full bg-hero object-cover"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// One icon per FAQ_GROUPS entry, in order: company setup, UAE tax, accounting and audit.
const FAQ_GROUP_ICONS: LucideIcon[] = [Building2, Landmark, Calculator];

/** How long each FAQ category stays up before the next one fades in, as the client asked. */
const FAQ_ROTATE_MS = 2000;

function Faq() {
  const { t } = useTranslation();
  const faqGroups = useFaqGroups();
  // One category shows at a time, beside its photo, and they take turns on a timer.
  const [active, setActive] = useState(0);
  // Keys are "group-question" indexes. Nothing starts open, so the rotation can run.
  const [open, setOpen] = useState<string | null>(null);
  // The rotation waits while the visitor is reading: pointer over the section, focus inside it,
  // or an answer open.
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused || open !== null;
  const total = faqGroups.length;

  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % total), FAQ_ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, total]);

  // Wraps around both ways, so Next on the last category goes back to the first.
  const goTo = (i: number) => {
    setActive((i + total) % total);
    setOpen(null);
  };

  const group = faqGroups[active];
  const Icon = FAQ_GROUP_ICONS[active] ?? Landmark;

  return (
    <Section className="relative isolate overflow-hidden">
      <div
        className="absolute inset-0 -z-10 bg-linear-to-b from-background via-tint/50 to-background"
        aria-hidden
      />
      <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.04] font-bold tracking-[-0.02em] text-primary">
        {t("home.faq.heading")}{" "}
        <span className="text-brand-secondary">{t("home.faq.headingAccent")}</span>
      </h2>

      <div
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocused(false);
        }}
      >
        <div className="mt-8 grid items-stretch gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          {/* A 3D-style panel instead of a photo: the category's icon on a raised, tilted tile
              with layered cards behind it, floating over a pale blue panel. The scenes cross-fade
              as the category changes. */}
          <div
            className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-secondary/15 bg-linear-to-br from-tint to-background shadow-[0_30px_60px_-34px] shadow-primary/40 lg:aspect-auto lg:min-h-[26rem]"
            aria-hidden
          >
            {/* Soft light and faint rings give the panel depth. */}
            <div className="absolute -top-24 -start-24 size-72 rounded-full bg-brand-secondary/15 blur-3xl" />
            <div className="absolute -end-20 -bottom-28 size-80 rounded-full border border-primary/10" />
            <div className="absolute -end-8 -bottom-16 size-80 rounded-full border border-primary/5" />
            {FAQ_GROUP_ICONS.map((GroupIcon, i) => (
              <div
                key={i}
                className={cn(
                  "absolute inset-0 grid place-items-center perspective-[900px] transition-opacity duration-700 ease-out motion-reduce:transition-none",
                  i === active ? "opacity-100" : "opacity-0",
                )}
              >
                <div className="wp-float relative transform-3d">
                  {/* Two cards stacked behind the tile, offset in depth. */}
                  <span className="absolute inset-0 translate-x-6 translate-y-6 -translate-z-16 rounded-[2rem] bg-primary/10 ring-1 ring-primary/10" />
                  <span className="absolute inset-0 translate-x-3 translate-y-3 -translate-z-8 rounded-[2rem] bg-primary/15 ring-1 ring-primary/15" />
                  <span className="relative grid size-40 place-items-center rounded-[2rem] bg-linear-to-br from-hero-foreground to-tint text-primary shadow-[0_40px_60px_-20px] shadow-primary/40 ring-1 ring-primary/10 sm:size-48">
                    <GroupIcon className="size-20 translate-z-10 sm:size-24" strokeWidth={1.25} />
                  </span>
                </div>
                {/* A soft shadow on the "floor" under the floating tile. */}
                <span className="absolute bottom-[14%] h-4 w-40 rounded-[50%] bg-primary/20 blur-md" />
              </div>
            ))}
          </div>

          {group && (
            // Keyed on the category, so each switch fades the new questions in.
            <div
              key={active}
              className="animate-in fade-in duration-700 motion-reduce:animate-none"
            >
              {/* Previous and next arrows beside the category title show there are more
                  questions. They are named after the category they lead to, so no extra copy. */}
              <div className="flex items-center justify-between gap-4">
                <h3 className="flex items-center gap-2.5 text-lg font-semibold text-primary sm:text-xl">
                  <Icon className="size-6 shrink-0" strokeWidth={1.5} aria-hidden />
                  {group.title}
                </h3>
                <div className="flex shrink-0 items-center gap-2">
                  {[
                    { step: -1, Arrow: ChevronLeft },
                    { step: 1, Arrow: ChevronRight },
                  ].map(({ step, Arrow }) => (
                    <button
                      key={step}
                      type="button"
                      aria-label={faqGroups[(active + step + total) % total]?.title}
                      onClick={() => goTo(active + step)}
                      className={cn(
                        "grid size-9 place-items-center rounded-full shadow-[0_10px_24px_-16px] shadow-primary/60 transition-colors",
                        step > 0
                          ? "bg-primary text-primary-foreground hover:bg-brand-secondary"
                          : "border border-primary/20 bg-card text-primary hover:border-primary hover:bg-primary hover:text-primary-foreground",
                      )}
                    >
                      <Arrow className="size-5 rtl:-scale-x-100" aria-hidden />
                    </button>
                  ))}
                </div>
              </div>
              <ul className="mt-4 space-y-2.5">
                {group.faqs.map((f, i) => {
                  const key = `${active}-${i}`;
                  const isOpen = open === key;
                  const panelId = `faq-panel-${key}`;
                  const buttonId = `faq-button-${key}`;
                  return (
                    <li
                      key={f.q}
                      className={cn(
                        "rounded-2xl border shadow-[0_14px_34px_-28px] shadow-primary/60 transition-colors duration-300",
                        isOpen ? "border-brand-secondary/30 bg-tint/70" : "border-border bg-card",
                      )}
                    >
                      <h4>
                        <button
                          type="button"
                          id={buttonId}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpen(isOpen ? null : key)}
                          className="flex w-full items-center gap-3 px-4 py-3 text-start sm:gap-4 sm:px-5 sm:py-3.5"
                        >
                          <span className="min-w-0 flex-1 text-sm font-semibold text-primary sm:text-base">
                            {f.q}
                          </span>
                          <ChevronDown
                            className={cn(
                              "size-4 shrink-0 text-primary transition-transform duration-300",
                              isOpen && "rotate-180",
                            )}
                            aria-hidden
                          />
                        </button>
                      </h4>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="mx-4 border-t border-brand-secondary/15 pt-3 pb-4 text-sm leading-relaxed text-foreground/80 sm:mx-5">
                            {f.a}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* One dot per category, so visitors can jump straight to one. */}
        <div className="mt-8 flex justify-center">
          <div className="flex items-center gap-2.5">
            {faqGroups.map((g, i) => (
              <button
                key={g.title}
                type="button"
                aria-label={g.title}
                aria-current={i === active ? "true" : undefined}
                onClick={() => goTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === active ? "w-8 bg-primary" : "w-2.5 bg-primary/25 hover:bg-primary/50",
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
