"use client";

import { useMemo, useState } from "react";

import { siteContent } from "@/content/siteContent";
import type { ServiceCategory } from "@/types/content";

type FilterOption = "all" | ServiceCategory;

const filterOptions: { label: string; value: FilterOption }[] = [
  { label: "All", value: "all" },
  { label: "Guiding", value: "guiding" },
  { label: "Courses", value: "courses" }
];

export function ServicesSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredServices = useMemo(() => {
    if (activeFilter === "all") {
      return siteContent.services;
    }

    return siteContent.services.filter((service) => service.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="services" className="mt-20 border-t border-primary pt-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <h2 className="monolith-text text-4xl leading-none text-primary sm:text-5xl">Guiding & Courses</h2>
        <div className="flex flex-wrap gap-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setActiveFilter(option.value)}
              className={`border border-primary px-4 py-2 font-body text-[10px] font-bold uppercase tracking-[0.2em] transition-colors ${
                activeFilter === option.value
                  ? "bg-primary text-surface"
                  : "bg-surface text-primary hover:bg-primary hover:text-surface"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      {filteredServices.length === 0 ? (
        <div className="border border-primary bg-surface p-8">
          <p className="font-body text-sm uppercase tracking-[0.12em] text-text">
            No services currently available in this category.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredServices.map((service) => (
            <article
              key={service.slug}
              className="grid gap-4 border border-primary bg-surface p-5 transition-colors hover:bg-background md:grid-cols-[1fr_auto] md:items-end"
            >
              <div>
                <p className="font-body text-[10px] font-bold uppercase tracking-[0.2em] text-text/65">{service.category}</p>
                <h3 className="mt-2 monolith-text text-2xl text-primary">{service.title}</h3>
                <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-text/85">{service.outcome}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="border border-primary px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                    {service.duration}
                  </span>
                  <span className="border border-primary px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                    {service.level}
                  </span>
                  <span className="border border-primary px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                    {service.location}
                  </span>
                  <span className="border border-primary px-3 py-1 font-body text-[10px] font-bold uppercase tracking-[0.15em] text-primary">
                    {service.season}
                  </span>
                </div>
              </div>

              <a
                href="#inquiry"
                className="inline-flex h-12 items-center justify-center border border-primary bg-primary px-6 font-body text-[10px] font-bold uppercase tracking-[0.2em] text-surface transition-colors hover:bg-surface hover:text-primary"
              >
                Book / Ask Availability
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
