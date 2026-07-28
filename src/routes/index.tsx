import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  ArrowUp,
  ShieldCheck,
  Leaf,
  Building2,
  Wallet,
  Clock,
  CheckCircle2,
  Star,
  ChevronDown,
  Sparkles,
  Users,
  Award,
  Headphones,
  Bug,
  Rat,
  Bird,
  Home as HomeIcon,
  Store,
  School,
  Warehouse,
  Utensils,
  Hotel,
  Building,
  MapPin,
  Mail,
  Calendar,
  Wrench,
  ClipboardCheck,
  Search,
  ThumbsUp,
  Spline,
} from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

import logo from "@/assets/logo.png";
import heroCleaning from "@/assets/hero-cleaning.jpg";
import heroPest from "@/assets/hero-pest.jpg";
import svcCarpet from "@/assets/svc-carpet.jpg";
import svcUpholstery from "@/assets/svc-upholstery.jpg";
import svcMattress from "@/assets/svc-mattress.jpg";
import svcTile from "@/assets/svc-tile.jpg";
import svcCurtain from "@/assets/svc-curtain.jpg";
import svcLeather from "@/assets/svc-leather.jpg";
import svcFlood from "@/assets/svc-flood.jpg";
import svcBond from "@/assets/svc-bond.jpg";
import svcTermite from "@/assets/svc-termite.jpg";
import svcCommercialPest from "@/assets/svc-commercial-pest.jpg";
import svcRug from "@/assets/svc-rug.png";
import svcRepair from "@/assets/svc-repair.png";
import galleryTeam1 from "@/assets/gallery-team1.png";
import galleryTeam2 from "@/assets/gallery-team2.png";
import galleryVacuum from "@/assets/gallery-vacuum.png";
import galleryPest1 from "@/assets/gallery-pest1.png";
import galleryPest2 from "@/assets/gallery-pest2.png";
import galleryPest3 from "@/assets/gallery-pest3.png";
import galleryPest4 from "@/assets/gallery-pest4.png";
import galleryPest5 from "@/assets/gallery-pest5.png";

const PHONE = "+61 485 993 852";
const PHONE_HREF = "tel:+61485993852";
const WHATSAPP_HREF = "https://wa.me/61485993852?text=Hi%20Crystal%20Cleaning%20%26%20Pest%20Control,%20I%20would%20like%20to%20enquire%20about%20your%20services.";
const EMAIL = "Info@crystalcleanandpest.com";
const ADDRESS = "Service in brisbane and adelaide";

export const Route = createFileRoute("/")({
  component: LandingPage,
  head: () => ({
    meta: [
      {
        title:
          "Crystal Cleaning & Pest Control | Carpet, Upholstery, Bond & Pest Services",
      },
      {
        name: "description",
        content:
          "#1 rated professional deep cleaning & pest control services. Carpet, upholstery, mattress, tile, bond cleaning, termite & pest treatments. Same-day service, licensed & eco-friendly. Call +61 485 993 852.",
      },
      {
        name: "keywords",
        content:
          "carpet cleaning, upholstery cleaning, pest control, bond cleaning, mattress cleaning, curtain cleaning, tile & grout cleaning, carpet repair, water damage restoration",
      },
      {
        property: "og:title",
        content:
          "Crystal Cleaning & Pest Control — Trusted Deep Cleaning & Pest Services",
      },
      {
        property: "og:description",
        content:
          "Professional deep cleaning and pest control. Bond cleans, carpets, upholstery, termites and more. Same-day service. Free quotes.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "Crystal Cleaning & Maintenance / Crystal Pest Control",
          image: "/favicon.ico",
          telephone: PHONE,
          email: EMAIL,
          address: {
            "@type": "PostalAddress",
            addressCountry: "AU",
          },
          priceRange: "$$",
          openingHours: "Mo-Su 07:00-19:00",
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Do you provide same-day service?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, we offer same-day cleaning and pest control services subject to availability.",
              },
            },
            {
              "@type": "Question",
              name: "Are your products eco-friendly?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We use eco-friendly, family and pet-safe products across all cleaning and pest treatments.",
              },
            },
            {
              "@type": "Question",
              name: "Is pest control safe for children and pets?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Our technicians use low-toxicity treatments that are safe once dry and follow strict application protocols.",
              },
            },
          ],
        }),
      },
    ],
  }),
});

/* -------------------- Reusable pieces -------------------- */

const Section = ({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) => (
  <section id={id} className={`relative py-20 md:py-28 ${className}`}>
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      {(eyebrow || title || subtitle) && (
        <div className="mx-auto mb-14 max-w-3xl text-center reveal">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-blue">
              <Sparkles className="h-3.5 w-3.5" /> {eyebrow}
            </span>
          )}
          {title && (
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-foreground md:text-5xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-4 text-base text-muted-foreground md:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      )}
      {children}
    </div>
  </section>
);

const BrandButton = ({
  href,
  variant = "primary",
  icon: Icon,
  children,
  className = "",
}: {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  className?: string;
}) => {
  const styles =
    variant === "primary"
      ? "text-white shadow-elevated hover:brightness-110"
      : variant === "secondary"
        ? "bg-brand-green text-white shadow-green hover:bg-brand-green-dark"
        : "bg-white/70 text-foreground border border-border hover:bg-white";
  const bg =
    variant === "primary"
      ? { backgroundImage: "var(--gradient-blue)" }
      : undefined;
  return (
    <a
      href={href}
      style={bg}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      {Icon && <Icon className="h-4.5 w-4.5" />}
      {children}
    </a>
  );
};

const TrustBadge = ({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) => (
  <div className="glass flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-foreground">
    <Icon className="h-4 w-4 text-brand-green" />
    {label}
  </div>
);

/* -------------------- Sections -------------------- */

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    ["About", "#about"],
    ["Cleaning", "#cleaning"],
    ["Pest Control", "#pest"],
    ["Gallery", "#gallery"],
    ["Enquiry", "#enquiry"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "glass shadow-soft" : "bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2">
            <img src={logo} alt="Crystal Clean & Pest Services Logo" className="h-12 w-auto object-contain" />
            <span className="font-bold text-xs sm:text-sm text-foreground tracking-tight">
              Crystal Cleaning & Pest Control
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-sm font-medium text-foreground/80 transition hover:text-brand-blue"
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="hidden md:block">
            <BrandButton href={PHONE_HREF} icon={Phone}>
              Call Now
            </BrandButton>
          </div>
          <button
            aria-label="Menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-white md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <ChevronDown
              className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
        </div>
        {open && (
          <div className="glass mt-2 flex flex-col gap-1 rounded-2xl p-3 md:hidden">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-foreground hover:bg-brand-blue/10"
              >
                {label}
              </a>
            ))}
            <BrandButton href={PHONE_HREF} icon={Phone} className="mt-1">
              Call Now
            </BrandButton>
          </div>
        )}
      </div>
    </header>
  );
}

function Hero() {
  const serviceBadges = [
    "Carpet Cleaning",
    "Couch / Upholstery Cleaning",
    "Rug Cleaning",
    "Mattress Cleaning",
    "Curtain Cleaning",
    "Tile & Grout Cleaning",
    "Carpet Repair & Re-Stretching",
    "Water Damage Restoration",
    "End of Lease Cleaning",
    "Bed Bugs Treatment",
  ];
  return (
    <div id="top" className="relative overflow-hidden pt-28 md:pt-32">
      {/* soft background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--gradient-blue)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 h-[28rem] w-[28rem] rounded-full opacity-25 blur-3xl"
        style={{ background: "var(--gradient-green)" }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className="reveal">
          <span
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-soft"
            style={{ backgroundImage: "var(--gradient-brand)" }}
          >
            <Sparkles className="h-3.5 w-3.5" /> Trusted Cleaning & Pest Specialists
          </span>
          <h1 className="mt-5 text-4xl font-black leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Professional Cleaning
            <br />
            <span className="gradient-text-brand">
              and Pest control services
            </span>
          </h1>
          <p className="mt-5 text-lg font-semibold text-foreground/80">
            Deep Cleaning Solutions for Homes & Businesses
          </p>
          <p className="mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
            We provide professional deep cleaning and restoration services using advanced equipment and eco-friendly products. Our trained technicians help restore freshness, remove stains, eliminate bacteria, and extend the life of your furniture and carpets.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <BrandButton href="#enquiry" icon={ClipboardCheck}>
              Book a Free Quote
            </BrandButton>
            <BrandButton href={PHONE_HREF} icon={Phone} variant="secondary">
              Call Now
            </BrandButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {serviceBadges.map((label) => (
              <TrustBadge key={label} icon={CheckCircle2} label={label} />
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative reveal">
          <div className="overflow-hidden rounded-3xl shadow-elevated">
            <img
              src={heroCleaning}
              alt="Professional carpet cleaning technician"
              width={1400}
              height={1600}
              className="h-96 w-full object-cover md:h-[450px]"
            />
          </div>

          {/* Floating cards */}
          <div className="glass animate-float absolute -left-3 top-8 hidden rounded-2xl px-4 py-3 text-sm font-semibold shadow-soft sm:flex sm:items-center sm:gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-green" /> Safe & Eco Friendly
          </div>
          <div className="glass absolute -right-3 top-1/2 hidden rounded-2xl px-4 py-3 text-sm font-semibold shadow-soft sm:flex sm:items-center sm:gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-blue" /> Same Day Service
          </div>
          <div className="glass animate-float absolute -bottom-4 left-8 hidden rounded-2xl px-4 py-3 text-sm font-semibold shadow-soft sm:flex sm:items-center sm:gap-2">
            <CheckCircle2 className="h-4 w-4 text-brand-green" /> Satisfaction Guaranteed
          </div>
        </div>
      </div>
    </div>
  );
}

function About() {
  const stats = [
    { v: "1000+", l: "Happy Customers", i: Users },
    { v: "10+", l: "Years Experience", i: Award },
    { v: "24/7", l: "Support", i: Headphones },
    { v: "100%", l: "Satisfaction", i: ThumbsUp },
  ];
  return (
    <Section id="about" className="bg-gradient-to-b from-white to-muted/40">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-green/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green">
            <Sparkles className="h-3.5 w-3.5" /> About Crystal
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-5xl">
            Your Trusted{" "}
            <span className="gradient-text-brand">
              Cleaning & Pest Control Experts
            </span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            Crystal delivers complete cleaning, restoration and pest management for homes, offices, apartments and commercial buildings.
          </p>
          <p className="mt-4 text-base text-muted-foreground md:text-lg">
            Local technicians, advanced equipment and eco-friendly products — with fast response times.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BrandButton href={PHONE_HREF} icon={Phone}>
              Call Now
            </BrandButton>
            <BrandButton
              href="#enquiry"
              icon={ClipboardCheck}
              variant="ghost"
            >
              Get Free Quote
            </BrandButton>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 reveal">
          {stats.map((s) => (
            <div
              key={s.l}
              className="glass rounded-3xl p-6 text-center shadow-soft"
            >
              <div
                className="mx-auto grid h-12 w-12 place-items-center rounded-2xl text-white"
                style={{ backgroundImage: "var(--gradient-brand)" }}
              >
                <s.i className="h-6 w-6" />
              </div>
              <div className="mt-4 text-3xl font-black tracking-tight md:text-4xl">
                {s.v}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

const cleaningServices = [
  { name: "Carpet Cleaning", img: svcCarpet, desc: "Deep stain removal, dirt extraction, odour removal, fast drying." },
  { name: "Rug Cleaning", img: svcRug, desc: "Safe cleaning for all rug types with colour protection." },
  { name: "Couch / Upholstery Cleaning", img: svcUpholstery, desc: "Removes dirt, stains, allergens and restores freshness." },
  { name: "Leather Lounge Cleaning", img: svcLeather, desc: "Cleaning, conditioning and protection for leather furniture." },
  { name: "Mattress Cleaning", img: svcMattress, desc: "Dust mite removal, bacteria removal and allergen treatment." },
  { name: "Curtain Cleaning", img: svcCurtain, desc: "Dust-free, fresh and hygienic curtain cleaning." },
  { name: "Tile & Grout Cleaning", img: svcTile, desc: "High-pressure deep cleaning to restore original appearance." },
  { name: "Carpet Repair & Re-Stretching", img: svcRepair, desc: "Fix wrinkles, ripples, burns and loose carpet." },
  { name: "End of Lease / Bond Cleaning", img: svcBond, desc: "Complete move-out cleaning for residential properties." },
  { name: "Water & Flood Damage Restoration", img: svcFlood, desc: "Emergency drying, water extraction and restoration." },
];

function Cleaning() {
  return (
    <Section
      id="cleaning"
      eyebrow="Cleaning Services"
      title={
        <>
          Premium <span className="gradient-text-brand">Cleaning Solutions</span>
        </>
      }
      subtitle="From carpets and upholstery to bond and flood restoration — one team for every clean."
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cleaningServices.map((s) => (
          <article
            key={s.name}
            className="reveal group overflow-hidden rounded-3xl border border-border/70 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elevated"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={s.img}
                alt={s.name}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/0 to-transparent" />
              <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-blue">
                Crystal Cleaning
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-lg font-bold tracking-tight">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue hover:gap-2.5 transition-all"
              >
                Learn More →
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

const pestServices: { name: string; icon: React.ComponentType<{ className?: string }>; desc: string }[] = [
  { name: "Ant Control", icon: Bug, desc: "Targeted treatment that removes colonies at the source." },
  { name: "Cockroach Control", icon: Bug, desc: "Gel-baiting and residual sprays that eliminate infestations." },
  { name: "Rodent Control", icon: Rat, desc: "Rats & mice removal with proofing and monitoring." },
  { name: "Mosquito Control", icon: Bug, desc: "Yard misting and larvicide treatments for outdoor comfort." },
  { name: "Spider Control", icon: Bug, desc: "Perimeter treatment for webbing and ground-dwelling spiders." },
  { name: "Bee & Wasp Control", icon: Bug, desc: "Safe removal of nests and hives by trained technicians." },
  { name: "Termite Inspection & Treatment", icon: Search, desc: "Thermal & moisture inspections plus barrier treatments." },
  { name: "Fly Control", icon: Bug, desc: "Commercial-grade fly management for kitchens and venues." },
  { name: "Bird Proofing Solutions", icon: Bird, desc: "Netting, spikes and deterrents that protect your property." },
  { name: "Residential Pest Control", icon: HomeIcon, desc: "Full-home protection plans starting from just one visit." },
  { name: "Commercial Pest Management", icon: Building2, desc: "HACCP-aligned pest programs for businesses." },
  { name: "Possum Treatment", icon: Bug, desc: "Humane possum removal and roof-void proofing." },
  { name: "Dead Animal Removal", icon: Bug, desc: "Fast, discreet removal and full deodorising treatment." },
  { name: "Bed Bugs Treatment", icon: Bug, desc: "Heat treatments and targeted sprays to eradicate bed bugs." },
];

function Pest() {
  return (
    <Section
      id="pest"
      className="bg-gradient-to-b from-muted/40 to-white"
      eyebrow="Pest Control Services"
      title={
        <>
          Complete <span className="gradient-text-brand">Pest Protection</span>
        </>
      }
      subtitle="Family and pet-safe treatments delivered by licensed pest technicians."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {pestServices.map((s) => (
          <div
            key={s.name}
            className="reveal group relative overflow-hidden rounded-3xl border border-border/70 bg-white p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-elevated"
          >
            <div
              className="absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
              style={{ background: "var(--gradient-brand)" }}
            />
            <div
              className="grid h-12 w-12 place-items-center rounded-2xl text-white transition-transform group-hover:scale-110"
              style={{ backgroundImage: "var(--gradient-green)" }}
            >
              <s.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-base font-bold tracking-tight">
              {s.name}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function WhyChooseUs() {
  const items = [
    { i: Users, t: "Experienced & Professional Team" },
    { i: ShieldCheck, t: "Licensed Technicians" },
    { i: Wrench, t: "Advanced Cleaning Equipment" },
    { i: Leaf, t: "Safe Eco-Friendly Chemicals" },
    { i: HomeIcon, t: "Family & Pet Safe" },
    { i: Wallet, t: "Affordable Pricing" },
    { i: Clock, t: "Fast & Reliable Service" },
    { i: Building2, t: "Residential & Commercial Specialists" },
    { i: ThumbsUp, t: "Satisfaction Guaranteed" },
  ];
  return (
    <Section
      id="why"
      eyebrow="Why Choose Us"
      title={
        <>
          The <span className="gradient-text-brand">Crystal Difference</span>
        </>
      }
      subtitle="Nine reasons Australian families and businesses trust us with their properties."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(({ i: Icon, t }) => (
          <div
            key={t}
            className="reveal glass flex items-start gap-4 rounded-3xl p-6 transition-all hover:-translate-y-1 hover:shadow-elevated"
          >
            <div
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white"
              style={{ backgroundImage: "var(--gradient-brand)" }}
            >
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Delivered on every job — no exceptions, no surprises.
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}



function Gallery() {
  const items = [
    { img: galleryTeam1, label: "Team at Work" },
    { img: galleryTeam2, label: "Our Team" },
    { img: galleryVacuum, label: "Vacuum Service" },
    { img: galleryPest1, label: "Ant Control" },
    { img: galleryPest2, label: "Cockroach Treatment" },
    { img: galleryPest3, label: "Rodent Control" },
    { img: galleryPest4, label: "Termite Treatment" },
    { img: galleryPest5, label: "Commercial Pest Control" },
  ];
  const [active, setActive] = useState<number | null>(null);
  return (
    <Section
      id="gallery"
      eyebrow="Before & After"
      title={
        <>
          Real Results, <span className="gradient-text-brand">Real Homes</span>
        </>
      }
      subtitle="A snapshot of transformations from recent jobs across Australia."
    >
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {items.map((it, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className="reveal group relative block w-full overflow-hidden rounded-3xl shadow-soft transition-all hover:shadow-elevated"
          >
            <img
              src={it.img}
              alt={it.label}
              loading="lazy"
              className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                i % 3 === 0 ? "aspect-[4/5]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"
              }`}
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-transparent" />
            <div className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foreground">
              {it.label}
            </div>
          </button>
        ))}
      </div>
      {active !== null && (
        <div
          role="dialog"
          aria-modal
          onClick={() => setActive(null)}
          className="fixed inset-0 z-[60] grid place-items-center bg-black/80 p-4 backdrop-blur"
        >
          <img
            src={items[active].img}
            alt={items[active].label}
            className="max-h-[85vh] w-auto rounded-3xl shadow-elevated"
          />
        </div>
      )}
    </Section>
  );
}

function Testimonials() {
  const reviews = [
    { n: "Sarah M.", r: "Booked a carpet clean before an inspection — carpets look brand new. Team was on time, polite and thorough." },
    { n: "David R.", r: "Same-day cockroach treatment saved our restaurant. Reliable, professional, and no smell after the treatment." },
    { n: "Priya K.", r: "Bond cleaning done to perfection — full deposit returned. Highly recommend Crystal to any renter." },
    { n: "Marcus L.", r: "Termite inspection was extremely detailed. Clear report, honest advice and fair pricing." },
    { n: "Emily T.", r: "Steam-cleaned our leather lounge and mattress — noticeable difference and safe for the kids." },
    { n: "Jason B.", r: "Water damage restoration after a burst pipe. Turned up within the hour and saved our floors." },
  ];
  return (
    <Section
      id="reviews"
      className="bg-gradient-to-b from-muted/40 to-white"
      eyebrow="Why Customers Love Us"
      title={
        <>
          5-Star Reviews From{" "}
          <span className="gradient-text-brand">Real Customers</span>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r) => (
          <figure
            key={r.n}
            className="reveal glass flex h-full flex-col rounded-3xl p-6 shadow-soft"
          >
            <div className="flex gap-0.5 text-brand-green">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-sm text-foreground/85">
              “{r.r}”
            </blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <div
                className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white"
                style={{ backgroundImage: "var(--gradient-brand)" }}
              >
                {r.n[0]}
              </div>
              <div>
                <div className="text-sm font-semibold">{r.n}</div>
                <div className="text-xs text-muted-foreground">Verified customer</div>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}


function Faq() {
  const faqs = [
    { q: "Do you provide same-day service?", a: "Yes — subject to availability we can dispatch a technician the same day for both cleaning and pest jobs." },
    { q: "Are your products eco-friendly?", a: "All our cleaning and pest products are eco-friendly, low-odour and safe for families and pets once dry." },
    { q: "How long does carpet cleaning take?", a: "Most 3-bedroom homes take between 60 and 120 minutes, with carpets touch-dry in 2–4 hours." },
    { q: "Is pest control safe for children and pets?", a: "Yes. We use low-toxicity treatments applied to targeted areas and provide clear safety instructions after each visit." },
    { q: "How often should pest control be done?", a: "For general protection we recommend a full treatment every 6–12 months, or quarterly for commercial sites." },
    { q: "Do you provide commercial contracts?", a: "Absolutely — we offer tailored monthly, quarterly and annual programs for offices, restaurants, schools and warehouses." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section
      id="faq"
      className="bg-gradient-to-b from-white to-muted/40"
      eyebrow="FAQ"
      title={
        <>
          Frequently Asked <span className="gradient-text-brand">Questions</span>
        </>
      }
    >
      <div className="mx-auto max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div
              key={f.q}
              className="reveal overflow-hidden rounded-2xl border border-border bg-white shadow-soft"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="text-base font-semibold">{f.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-brand-blue transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm text-muted-foreground">
                    {f.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact">
      <div
        className="relative overflow-hidden rounded-4xl px-6 py-14 text-white sm:px-12 md:py-20"
        style={{ backgroundImage: "var(--gradient-brand)" }}
      >
        <div
          aria-hidden
          className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden
          className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" /> Get In Touch
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-5xl">
              Book Your Service Today
            </h2>
            <p className="mt-4 max-w-lg text-white/85">
              Talk to a real technician now for a free, no-obligation quote —
              or send us a WhatsApp message with photos of the job.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-brand-blue shadow-elevated hover:-translate-y-0.5 transition-all"
              >
                <Phone className="h-4.5 w-4.5" /> Call Now
              </a>
              <a
                href={WHATSAPP_HREF}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-brand-green px-6 py-3.5 text-sm font-bold text-white shadow-green hover:brightness-110 transition-all"
              >
                <MessageCircle className="h-4.5 w-4.5" /> WhatsApp
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2.5 rounded-2xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/20 transition-all"
              >
                <ClipboardCheck className="h-4.5 w-4.5" /> Get Free Quote
              </a>
            </div>
          </div>

          <div className="reveal glass-dark rounded-3xl p-6 text-white sm:p-8">
            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-white/90" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">
                    Phone
                  </div>
                  <a href={PHONE_HREF} className="text-base font-semibold hover:underline">
                    {PHONE}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-5 w-5 text-white/90" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">
                    WhatsApp
                  </div>
                  <a href={WHATSAPP_HREF} className="text-base font-semibold hover:underline">
                    Chat with our team.
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-white/90" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">
                    Email
                  </div>
                  <a href={`mailto:${EMAIL}`} className="text-base font-semibold hover:underline">
                    {EMAIL}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-white/90" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-white/60">
                    Time
                  </div>
                  <div className="text-base font-semibold">
                    7 am to 7 pm
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0b1220] py-14 text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="bg-white p-1 rounded-xl inline-block">
              <img src={logo} alt="Crystal Clean & Pest Services Logo" className="h-10 w-auto object-contain" />
            </div>
            <span className="font-bold text-sm text-white">
              Crystal Cleaning & Pest Control
            </span>
          </div>
          <p className="mt-4 text-sm text-white/70">
            Premium cleaning and pest control for homes and businesses. Licensed, eco-friendly, guaranteed.
          </p>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/60">
            Cleaning
          </div>
          <ul className="space-y-2 text-sm">
            {["Carpet", "Upholstery", "Mattress", "Tile & Grout", "Bond Cleaning", "Water Damage"].map((x) => (
              <li key={x}>
                <a href="#cleaning" className="hover:text-white">{x}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/60">
            Pest Control
          </div>
          <ul className="space-y-2 text-sm">
            {["Ants", "Cockroaches", "Rodents", "Termites", "Spiders", "Commercial"].map((x) => (
              <li key={x}>
                <a href="#pest" className="hover:text-white">{x}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="mb-3 text-xs font-bold uppercase tracking-widest text-white/60">
            Contact
          </div>
          <ul className="space-y-2 text-sm">
            <li><a href={PHONE_HREF} className="hover:text-white">{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a></li>
            <li>Time 7 am to 7 pm</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-5 pt-6 text-xs text-white/50 sm:flex-row sm:px-8">
        <div>© {new Date().getFullYear()} Crystal Cleaning & Pest Control. All rights reserved.</div>
        <div>ABN available on request · Fully insured</div>
      </div>
    </footer>
  );
}


/* -------------------- Enquiry Form -------------------- */

function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    suburb: "",
    postcode: "",
    service: "Select a service",
    schedule: "",
    description: "",
  });

  const update = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "43f3d99c-0d40-4c0e-a54d-eb244d66e7a1",
          subject: `New Enquiry — ${form.service}`,
          name: form.name,
          phone: form.phone,
          email: form.email,
          suburb: form.suburb,
          postcode: form.postcode,
          service: form.service,
          schedule: form.schedule,
          description: form.description,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        console.error(result);
        alert("Something went wrong. Please try again or contact us directly.");
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again or contact us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    "Select a service",
    "Carpet Cleaning",
    "Rug Cleaning",
    "Fabric Lounge Cleaning",
    "Leather Lounge Cleaning",
    "Upholstery Cleaning",
    "Mattress Cleaning",
    "Curtain Cleaning",
    "Tile & Grout Cleaning",
    "Carpet Repair & Re-Stretching",
    "End of Lease / Bond Cleaning",
    "Water & Flood Damage Restoration",
    "Ant Control",
    "Cockroach Control",
    "Rodent Control",
    "Mosquito Control",
    "Spider Control",
    "Bee & Wasp Control",
    "Termite Inspection & Treatment",
    "Fly Control",
    "Bird Proofing Solutions",
    "Possum Treatment",
    "Dead Animal Removal",
    "Commercial Pest Management",
    "General Pest Treatment",
    "Other / Not sure",
  ];

  const inputCls =
    "w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground shadow-soft outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20";

  return (
    <Section
      id="enquiry"
      className="bg-gradient-to-b from-white to-muted/40"
      eyebrow="Free Quote"
      title={
        <>
          Request a free <span className="gradient-text-brand">quote</span>
        </>
      }
      subtitle="Fill in the details below and our team will get back to you fast."
    >
      <div className="mx-auto max-w-3xl">
        {submitted ? (
          <div className="reveal glass rounded-3xl p-10 text-center shadow-elevated">
            <div
              className="mx-auto grid h-16 w-16 place-items-center rounded-2xl text-white shadow-soft"
              style={{ backgroundImage: "var(--gradient-brand)" }}
            >
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-5 text-2xl font-extrabold tracking-tight md:text-3xl">
              Thank you! Your enquiry is on its way.
            </h3>
            <p className="mt-3 text-muted-foreground">
              Your details have been successfully sent to our team. We will get
              back to you shortly.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <BrandButton href={PHONE_HREF} icon={Phone}>
                Call {PHONE}
              </BrandButton>
              <BrandButton href={WHATSAPP_HREF} icon={MessageCircle} variant="secondary">
                WhatsApp Us
              </BrandButton>
            </div>
            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="mt-5 text-sm font-semibold text-brand-blue hover:underline"
            >
              Submit another enquiry
            </button>
          </div>
        ) : (
          <form
            onSubmit={onSubmit}
            className="reveal grid grid-cols-1 gap-4 rounded-3xl border border-border/70 bg-white p-6 shadow-elevated sm:p-8 md:grid-cols-2"
          >
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Full Name *
              </label>
              <input
                required
                type="text"
                value={form.name}
                onChange={update("name")}
                maxLength={100}
                placeholder="John Smith"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Contact Number *
              </label>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={update("phone")}
                maxLength={20}
                placeholder="+61 ..."
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={update("email")}
                maxLength={120}
                placeholder="you@example.com"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Suburb *
              </label>
              <input
                required
                type="text"
                value={form.suburb}
                onChange={update("suburb")}
                maxLength={80}
                placeholder="e.g. Fortitude Valley"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Postcode *
              </label>
              <input
                required
                type="text"
                inputMode="numeric"
                pattern="[0-9]{4}"
                value={form.postcode}
                onChange={update("postcode")}
                maxLength={4}
                placeholder="4000"
                className={inputCls}
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Service Type *
              </label>
              <select
                required
                value={form.service}
                onChange={update("service")}
                className={inputCls}
              >
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Preferred Schedule
              </label>
              <input
                type="text"
                value={form.schedule}
                onChange={update("schedule")}
                maxLength={100}
                placeholder="e.g. Sat 22 Feb, morning"
                className={inputCls}
              />
            </div>
            <div className="md:col-span-2">
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-muted-foreground">
                Description *
              </label>
              <textarea
                required
                rows={4}
                value={form.description}
                onChange={update("description")}
                maxLength={1000}
                placeholder="Tell us about the job — property size, rooms, pests, stains, etc."
                className={inputCls}
              />
            </div>
            <div className="md:col-span-2 mt-2 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
              <p className="text-xs text-muted-foreground">
                By submitting you agree to be contacted about your enquiry. We
                never share your details.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white shadow-elevated transition-all hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundImage: "var(--gradient-blue)" }}
              >
                <Mail className="h-4.5 w-4.5" /> {isSubmitting ? "Sending..." : "Send Enquiry"}
              </button>
            </div>
          </form>
        )}
      </div>
    </Section>
  );
}

function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      {showTop && (
        <a
          href="#top"
          aria-label="Back to top"
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-blue shadow-elevated hover:-translate-y-0.5 transition-all"
        >
          <ArrowUp className="h-5 w-5" />
        </a>
      )}
      <a
        href={PHONE_HREF}
        aria-label="Call now"
        className="pulse-ring grid h-14 w-14 place-items-center rounded-full text-white shadow-elevated"
        style={{ backgroundImage: "var(--gradient-blue)" }}
      >
        <Phone className="h-6 w-6" />
      </a>
      <a
        href={WHATSAPP_HREF}
        aria-label="WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-brand-green text-white shadow-green hover:brightness-110 transition-all"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}

/* -------------------- Page -------------------- */

function LandingPage() {
  useReveal();
  // Reference unused Spline import removal
  void Spline;
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <Hero />
      <About />
      <Cleaning />
      <Pest />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <EnquiryForm />
      <Faq />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}
