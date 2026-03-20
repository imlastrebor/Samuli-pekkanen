"use client";

import { FormEvent, useMemo, useState } from "react";

interface BookingPanelProps {
  serviceOptions: string[];
  emailTarget: string;
}

export function BookingPanel({ serviceOptions, emailTarget }: BookingPanelProps) {
  const defaultService = useMemo(() => serviceOptions[0] ?? "", [serviceOptions]);

  const [participants, setParticipants] = useState("1 person");
  const [outingDate, setOutingDate] = useState("");
  const [serviceType, setServiceType] = useState(defaultService);
  const [showContactFields, setShowContactFields] = useState(false);

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!outingDate.trim() || !serviceType.trim()) {
      setError("Please add date and service type.");
      return;
    }

    if (!showContactFields) {
      setShowContactFields(true);
      return;
    }

    if (!name.trim() || !contact.trim()) {
      setError("Please add your name and email or phone.");
      return;
    }

    const subject = encodeURIComponent("Booking inquiry - Samuli Pekkanen");
    const body = encodeURIComponent(
      [
        `Participants: ${participants || "-"}`,
        `Desired outing date: ${outingDate}`,
        `Wanted service: ${serviceType}`,
        "",
        `Name: ${name}`,
        `Email or phone: ${contact}`,
        "",
        "Additional message:",
        message || "-"
      ].join("\n")
    );

    window.location.href = `mailto:${emailTarget}?subject=${subject}&body=${body}`;
  }

  return (
    <div id="booking" className="border border-primary bg-surface p-6 md:p-7">
      <h3 className="font-heading text-4xl uppercase text-primary">Booking</h3>

      <form onSubmit={handleSubmit} className="mt-7">
        <div className="space-y-0 border-y border-primary/15">
          <div className="grid grid-cols-[auto_1fr] items-center gap-6 border-b border-primary/10 py-4">
            <label htmlFor="participants" className="font-body text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Participants
            </label>
            <input
              id="participants"
              value={participants}
              onChange={(event) => setParticipants(event.target.value)}
              className="w-full border-0 bg-transparent text-right font-body text-sm text-text outline-none"
              placeholder="1 person"
            />
          </div>

          <div className="grid grid-cols-[auto_1fr] items-center gap-6 border-b border-primary/10 py-4">
            <label htmlFor="outing-date" className="font-body text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Date
            </label>
            <input
              id="outing-date"
              value={outingDate}
              onChange={(event) => setOutingDate(event.target.value)}
              className="w-full border-0 bg-transparent text-right font-body text-sm text-text outline-none"
              placeholder="1.7. - 2.7.2026"
            />
          </div>

          <div className="grid grid-cols-[auto_1fr] items-center gap-6 py-4">
            <label htmlFor="service-type" className="font-body text-xs font-bold uppercase tracking-[0.08em] text-primary">
              Type
            </label>
            <select
              id="service-type"
              value={serviceType}
              onChange={(event) => setServiceType(event.target.value)}
              className="w-full border-0 bg-transparent text-right font-body text-sm text-text outline-none"
            >
              {serviceOptions.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </div>
        </div>

        {showContactFields ? (
          <div className="mt-6 space-y-4 border border-primary/15 bg-background p-4">
            <div>
              <label htmlFor="name" className="font-body text-[11px] font-bold uppercase tracking-[0.08em] text-primary">
                Name
              </label>
              <input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full border border-primary/30 bg-surface px-3 py-2 font-body text-sm text-text outline-none"
                placeholder="Your name"
              />
            </div>

            <div>
              <label
                htmlFor="contact"
                className="font-body text-[11px] font-bold uppercase tracking-[0.08em] text-primary"
              >
                Email or Phone
              </label>
              <input
                id="contact"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                className="mt-2 w-full border border-primary/30 bg-surface px-3 py-2 font-body text-sm text-text outline-none"
                placeholder="name@email.com / +358..."
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="font-body text-[11px] font-bold uppercase tracking-[0.08em] text-primary"
              >
                Additional Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="mt-2 h-24 w-full resize-none border border-primary/30 bg-surface px-3 py-2 font-body text-sm text-text outline-none"
                placeholder="Additional notes"
              />
            </div>
          </div>
        ) : null}

        {error ? <p className="mt-3 font-body text-xs text-red-700">{error}</p> : null}

        <button
          type="submit"
          className="mt-6 inline-flex h-14 w-full items-center justify-center border border-primary bg-primary px-4 font-heading text-sm font-bold uppercase tracking-[0.08em] text-surface transition-colors hover:bg-surface hover:text-primary"
        >
          {showContactFields ? "Send Inquiry" : "Ask Availability"}
        </button>
      </form>

      <p className="mt-5 border border-primary/20 px-3 py-2 font-body text-[10px] font-semibold uppercase tracking-[0.12em] text-text/60">
        UIAMG / IFMGA certified mountain guide.
      </p>
    </div>
  );
}
