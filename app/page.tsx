import Image from "next/image";

import { ServicesSection } from "@/components/services-section";
import { siteContent } from "@/content/siteContent";

const processSteps = [
  {
    day: "Step 01",
    title: "Define the Objective",
    description: "We align dates, group profile, and mountain goals, then set a realistic and safe progression path."
  },
  {
    day: "Step 02",
    title: "Conditions & Logistics",
    description:
      "Weather, snowpack, terrain, and client readiness are evaluated before final route and service selection."
  },
  {
    day: "Step 03",
    title: "Guide Day Execution",
    description:
      "Clear movement protocols, pace control, and conservative risk decisions from approach to descent."
  },
  {
    day: "Step 04",
    title: "Debrief & Next Progression",
    description:
      "Post-day review with training recommendations and a clear next objective for courses or guided climbs."
  }
];

const stats = [
  { label: "Certification", value: "UIAMG" },
  { label: "Service Tracks", value: "Guiding + Courses" },
  { label: "Group Size", value: "Small Groups" },
  { label: "Response Time", value: "24-48h" }
];

const contactIcons: Record<string, string> = {
  email: "@",
  phone: "TEL",
  whatsapp: "WA"
};

export default function HomePage() {
  return (
    <main className="bg-background text-text">
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-primary bg-surface/85 px-5 py-4 backdrop-blur-xl md:px-8 md:py-5">
        <a href="#home" className="font-heading text-xs font-bold uppercase tracking-[0.05em] text-primary md:text-sm">
          SAMULI_MINIMALIST
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          <li>
            <a
              href="#services"
              className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:text-accent"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#expertise"
              className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:text-accent"
            >
              Expertise
            </a>
          </li>
          <li>
            <a
              href="#inquiry"
              className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-primary hover:text-accent"
            >
              Inquiry
            </a>
          </li>
        </ul>

        <a
          href="#inquiry"
          className="inline-flex h-10 items-center justify-center border border-primary bg-primary px-5 font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-surface transition-colors hover:bg-surface hover:text-primary"
        >
          Reserve Guide
        </a>
      </nav>

      <header id="home" className="relative mt-[74px] h-[70vh] min-h-[420px] overflow-hidden border-b border-primary bg-primary">
        <Image
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80"
          alt="Snowy mountain skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-90 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
          <h1 className="monolith-text max-w-3xl text-5xl leading-[0.88] text-surface sm:text-6xl md:text-7xl lg:text-8xl">
            SAMULI PEKKANEN
            <br />
            UIAMG GUIDE
          </h1>
        </div>
      </header>

      <section className="grid border-b border-primary bg-surface md:grid-cols-4 md:divide-x md:divide-primary">
        {stats.map((item) => (
          <div key={item.label} className="border-b border-primary p-5 md:border-b-0 md:p-8">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-text/65">{item.label}</p>
            <p className="mt-2 monolith-text text-2xl text-primary md:text-3xl">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto flex w-full max-w-[1600px] flex-col gap-16 px-5 py-12 md:flex-row md:px-8 md:py-16">
        <div className="w-full md:w-[68%]">
          <section className="mb-16">
            <h2 className="monolith-text text-4xl text-primary md:text-5xl">The Objective</h2>
            <p className="mt-6 max-w-3xl font-body text-sm leading-[1.85] text-text/80 md:text-base">
              {siteContent.hero.subtitle}
            </p>
            <p className="mt-4 max-w-3xl font-body text-sm leading-[1.85] text-text/80 md:text-base">
              {siteContent.biography[1]}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=1200&q=80"
                alt="Mountain ridge"
                width={1200}
                height={800}
                className="h-44 w-full border border-primary object-cover grayscale md:h-72"
              />
              <Image
                src="https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=80"
                alt="Alpine rope and gear"
                width={1200}
                height={800}
                className="h-44 w-full border border-primary object-cover grayscale md:h-72"
              />
            </div>
          </section>

          <ServicesSection />

          <section id="expertise" className="mt-20">
            <h2 className="monolith-text text-4xl text-primary md:text-5xl">Execution Framework</h2>
            <div className="relative mt-10 space-y-14">
              <div className="absolute left-[7px] top-2 hidden h-[calc(100%-24px)] w-[2px] bg-primary sm:block" />
              {processSteps.map((step) => (
                <div key={step.day} className="relative pl-0 sm:pl-12">
                  <div className="absolute left-0 top-2 hidden h-4 w-4 bg-primary sm:block" />
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-text/55">{step.day}</p>
                  <h3 className="mt-3 monolith-text text-2xl text-primary">{step.title}</h3>
                  <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-text/75">{step.description}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="w-full md:w-[32%]">
          <div className="md:sticky md:top-28">
            <div className="border border-primary bg-surface p-6 md:p-7">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-text/60">MVP Contact</p>
              <h3 className="mt-2 monolith-text text-4xl text-primary">Direct Inquiry</h3>
              <p className="mt-3 font-body text-sm text-text/70">Manual booking flow for first release.</p>

              <div className="mt-8 space-y-4 border-y border-primary/15 py-4">
                <div className="flex items-center justify-between border-b border-primary/10 py-3">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Availability</span>
                  <span className="font-body text-[11px] font-semibold text-accent">Open for 2026 season</span>
                </div>
                <div className="flex items-center justify-between border-b border-primary/10 py-3">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Service Scope</span>
                  <span className="font-body text-[11px] text-text/75">Guiding + Courses</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-primary">Response</span>
                  <span className="font-body text-[11px] text-text/75">24-48 hours</span>
                </div>
              </div>

              <div className="mt-7 space-y-3">
                <a
                  href="#inquiry"
                  className="inline-flex h-12 w-full items-center justify-center border border-primary bg-primary px-4 font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-surface transition-colors hover:bg-surface hover:text-primary"
                >
                  Book / Ask Availability
                </a>
                <a
                  href="mailto:samuli@example.com"
                  className="inline-flex h-12 w-full items-center justify-center border border-primary bg-transparent px-4 font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-surface"
                >
                  Send Direct Email
                </a>
              </div>

              <p className="mt-5 border border-primary/20 px-3 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-text/60">
                UIAMG / IFMGA certified guiding standards.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section id="inquiry" className="border-t border-primary bg-surface">
        <div className="mx-auto max-w-[1600px] px-5 py-14 md:px-8">
          <h2 className="monolith-text text-4xl text-primary md:text-5xl">Inquiry Channels</h2>
          <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-text/75">{siteContent.responseExpectation}</p>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            {siteContent.contactMethods.map((method) => (
              <a
                key={method.type}
                href={method.href}
                className="group border border-primary bg-background p-5 transition-colors hover:bg-primary"
              >
                <div className="inline-flex border border-primary px-2 py-1 font-heading text-xs font-bold uppercase text-primary transition-colors group-hover:border-surface group-hover:text-surface">
                  {contactIcons[method.type]}
                </div>
                <h3 className="mt-4 monolith-text text-2xl text-primary transition-colors group-hover:text-surface">
                  {method.label}
                </h3>
                <p className="mt-2 font-body text-[11px] uppercase tracking-[0.15em] text-text/65 transition-colors group-hover:text-surface/85">
                  {method.availabilityNote}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="mt-20 border-t-2 border-primary bg-background">
        <div className="mx-auto max-w-[1600px] px-5 py-14 md:px-8 md:py-20">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="monolith-text text-5xl leading-[0.88] text-primary sm:text-6xl md:text-7xl">
                SAMULI
                <br />
                MONOLITH
              </h2>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
                <a href="#expertise" className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-text/60 hover:text-primary">
                  Safety Protocols
                </a>
                <a href="#services" className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-text/60 hover:text-primary">
                  Services
                </a>
                <a href="#inquiry" className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-text/60 hover:text-primary">
                  Contact
                </a>
              </div>
            </div>
            <div className="hidden border border-primary p-3 md:block">
              <span className="monolith-text text-xl text-primary">▲▲</span>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-primary/20 pt-6 md:flex-row md:items-center md:justify-between">
            <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-text/50">
              © 2026 SAMULI MINIMALIST. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-2">
              <a
                href="https://wa.me/358401234567"
                className="inline-flex h-9 w-9 items-center justify-center border border-primary font-heading text-[10px] font-bold uppercase text-primary hover:bg-primary hover:text-surface"
              >
                WA
              </a>
              <a
                href="mailto:samuli@example.com"
                className="inline-flex h-9 w-9 items-center justify-center border border-primary font-heading text-[10px] font-bold uppercase text-primary hover:bg-primary hover:text-surface"
              >
                @
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
