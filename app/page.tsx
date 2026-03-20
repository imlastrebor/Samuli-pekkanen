import Image from "next/image";

import { BookingPanel } from "@/components/booking-panel";
import { ServicesSection } from "@/components/services-section";
import { siteContent } from "@/content/siteContent";

const expertiseCopy = [
"Samuli Pekkanen, born in 1982, is a mountain guide based in Rovaniemi. He is a UIAGM/IFMGA-certified guide. Samuli is a highly experienced climber with over twenty years spent in the mountains, both climbing and skiing.",

"In climbing, Samuli is inspired by everything from the sunny big walls of California to the polar-night ice and mixed routes of Korouoma. He has trained in the Swedish Mountain Guide program (SBO) and has now graduated from the program.",

"On mountain trips, Samuli teaches ice climbing courses—especially in Korouoma—and also provides guiding and instruction outside Finland when needed."
];

const stats = [
  { label: "Offer", value: "Guiding & Courses" },
  { label: "Location", value: "Norway, France, Finland" },
  { label: "Certification", value: "UIAMG / IFMGA" },
  { label: "Experience", value: "21 Years" },
];

const contactIcons: Record<string, string> = {
  email: "@",
  phone: "TEL",
  whatsapp: "WA"
};

export default function HomePage() {
  const emailTarget =
    siteContent.contactMethods.find((method) => method.type === "email")?.href.replace("mailto:", "") ??
    "samuli@example.com";

  return (
    <main className="bg-background text-text">
      <nav className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-primary bg-surface/85 px-5 py-4 backdrop-blur-xl md:px-8 md:py-5">
        <a href="#home" className="font-heading text-xs font-bold uppercase tracking-[0.05em] text-primary md:text-sm">
          SAMULI PEKKANEN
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
          <section id="expertise" className="mb-16">
            <h2 className="monolith-text text-4xl text-primary md:text-5xl">Expertise</h2>
            <div className="mt-8 max-w-3xl space-y-4">
              {expertiseCopy.map((paragraph) => (
                <p key={paragraph} className="font-body text-sm leading-relaxed text-text/75">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 w-fit border border-primary bg-background p-3">
              <Image
                src="/materials/samuli-photo.png"
                alt="Samuli Pekkanen in mountain environment"
                width={220}
                height={220}
                className="h-52 w-52 object-cover"
              />
            </div>
          </section>

          <ServicesSection />

        </div>

        <aside className="w-full md:w-[32%]">
          <div className="md:sticky md:top-28">
            <BookingPanel serviceOptions={siteContent.services.map((service) => service.title)} emailTarget={emailTarget} />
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
                PEKKANEN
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
              © 2026 SAMULI PEKKANEN. ALL RIGHTS RESERVED.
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
