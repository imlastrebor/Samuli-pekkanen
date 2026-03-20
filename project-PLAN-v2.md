# Alpine Minimalist MVP

## Product Overview

**The Pitch:** A premium, high-contrast digital portfolio and booking-intent platform for UIAMG mountain guide Samuli Pekkanen. The MVP focuses on proven expertise, high-quality guiding and courses, and a frictionless path to direct contact.

**For:** High-net-worth alpinists, experienced climbers, and ambitious beginners seeking world-class, certified mountain guidance.

**Device:** desktop

**Design Direction:** Cold, sharp, and expansive. Stark contrasts between deep slate and snow-white, punctuated by glacial blue. Layouts mirror the mountains: massive scale, sharp edges, and undeniable clarity.

**Inspired by:** Arc'teryx Veilance, The North Face Summit Series, Swiss International Style.

---

## Screens

- **Home:** High-impact immersive photography and immediate trust establishment.
- **Services:** Easily scannable cards for **Guiding** and **Courses**, each with direct booking-intent CTA.
- **Expertise:** UIAMG certification, guide biography, safety philosophy, and track record.
- **Inquiry:** MVP contact screen (no full form logic), with clear direct contact methods.

---

## Key Flows

**Booking a Service (MVP):** A user discovers a service and contacts Samuli directly.

1. User is on **Services** -> scans card grid of guiding and course offers
2. User clicks `Book / Ask Availability` on a card -> navigates to **Inquiry**
3. User chooses contact method (`Email`, `Phone`, `WhatsApp`) and sends inquiry
4. User sees clear expectation text for response timing and next steps

---

## Interfaces (MVP Scope)

- **CTA Interface:** `Book / Ask Availability` on every service card routes to **Inquiry**.
- **Contact Interface:** `mailto:`, `tel:`, and optional `wa.me` links.
- **No Backend Booking API:** Inquiry remains static/direct-contact only in MVP.
- **Out of Scope:** Expeditions listing, expedition detail pages, and multi-step form submission logic.

---

<details>
<summary>Design System</summary>

## Color Palette

- **Primary:** `#0F172A` - Deep Slate. Heavy, grounding, used for main text and primary buttons.
- **Background:** `#F8FAFC` - Snow White. Stark, expansive page backgrounds.
- **Surface:** `#FFFFFF` - True White. Elevated cards, sticky headers.
- **Text:** `#334155` - Granite. Highly readable body copy.
- **Muted:** `#CBD5E1` - Overcast. Subtle borders, disabled states, secondary text.
- **Accent:** `#0EA5E9` - Glacial Blue. Links, active states, progress indicators.

## Typography

- **Headings:** `Monument Extended`, 800, uppercase, tight tracking (-0.02em).
- **Body:** `Satoshi`, 400, 16px, generous leading (1.6em).
- **Small text:** `Satoshi`, 500, 13px, uppercase, wide tracking (0.05em).
- **Buttons:** `Satoshi`, 700, 14px, uppercase, wide tracking (0.05em).

**Style notes:** Razor-sharp corners (`0px` border radius). No drop shadows, only 1px solid slate borders (`#0F172A`) to define hierarchy. Edge-to-edge photography with harsh, straight cuts. High contrast, brutalist luxury.

## Design Tokens

```css
:root {
  --color-primary: #0F172A;
  --color-background: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-text: #334155;
  --color-muted: #CBD5E1;
  --color-accent: #0EA5E9;
  --font-heading: 'Monument Extended', sans-serif;
  --font-body: 'Satoshi', sans-serif;
  --radius: 0px;
  --spacing-sm: 8px;
  --spacing-md: 24px;
  --spacing-lg: 64px;
  --spacing-xl: 120px;
}
```

</details>

---

<details>
<summary>Screen Specifications</summary>

### Home

**Purpose:** Establish authority, experience, and atmosphere immediately upon arrival.

**Layout:** Full-viewport hero, followed by strict 2-column typographic sections.

**Key Elements:**
- **Hero Image:** `100vh` edge-to-edge background, grayscale with high contrast.
- **Hero Typography:** Massive center-aligned `SAMULI PEKKANEN | UIAMG GUIDE`, white text.
- **Navigation:** Fixed top, transparent background, solid black text.
- **Trust Strip:** Fast credential highlights (UIAMG certified, years of guiding, regions).
- **Primary CTA:** `View Services` and `Contact`.

**States:**
- **Loading:** Glacial blue line expanding horizontally from center.

**Components:**
- **Primary CTA:** `240px x 56px`, Solid `#0F172A` background, white text, 0px radius.

**Interactions:**
- **Scroll:** Parallax effect on hero image (moves 20% slower than scroll).
- **Hover CTA:** Background transitions to `#0EA5E9`, text remains white.

**Responsive:**
- **Desktop:** 2-column split layouts.
- **Tablet:** 1-column, images stack above text.
- **Mobile:** `100vh` hero typography scales down to `48px`.

### Services

**Purpose:** Present bookable guiding and course services in a fast, scannable format.

**Layout:** 3-column card grid with clear category framing (`Guiding`, `Courses`).

**Key Elements:**
- **Category Toggle:** `All`, `Guiding`, `Courses`.
- **Service Cards:** Name, duration, difficulty/level, season/location, short outcome statement.
- **Card CTA:** `Book / Ask Availability` on every card.
- **Quality Cues:** Small badge tags (e.g., `UIAMG-led`, `Small Group`, `Safety First`).

**States:**
- **Empty:** "No services currently available in this category." - centered.

**Components:**
- **Service Card:** `Aspect-ratio: 3/4`, image + content split, 1px slate border.

**Interactions:**
- **Hover Card:** Accent line and CTA highlight in `#0EA5E9`.

**Responsive:**
- **Desktop:** 3 columns.
- **Tablet:** 2 columns.
- **Mobile:** 1 column, all metadata always visible.

### Expertise

**Purpose:** Prove expertise and communicate safety and professionalism.

**Layout:** Asymmetric editorial layout.

**Key Elements:**
- **UIAMG Badge:** Large visual certification cue.
- **Bio Text:** Professional background and guiding philosophy.
- **Experience Highlights:** Selected ascents, teaching/coaching scope, terrain specialization.
- **Safety Section:** Risk management principles and client preparation standards.

**States:**
- **Loading:** Fade in text sequentially.

**Components:**
- **Experience Row:** `Height: 48px`, strict horizontal borders.

**Interactions:**
- **Hover Row:** Glacial blue accent text on key line item.

**Responsive:**
- **Desktop:** Asymmetric with negative space.
- **Tablet:** Single column.
- **Mobile:** Reduced type scale and compressed spacing.

### Inquiry (MVP Contact)

**Purpose:** Convert intent into direct contact without full booking-form functionality.

**Layout:** Centered single column, stark white background, max-width `560px`.

**Key Elements:**
- **Contact Methods:** `Email`, `Phone`, `WhatsApp` cards with one-click actions.
- **Availability Note:** Office hours / best contact times.
- **Inquiry Helper Text:** What to include (dates, goals, experience level, group size).
- **Response Expectation:** Clear line such as "Replies within 24-48h."

**States:**
- **Success (MVP):** Optional static confirmation message after click-through (no submission state machine).

**Components:**
- **Contact Card:** 1px slate border, icon + label + action button.

**Interactions:**
- **Hover Contact Card:** Accent border/text shift to `#0EA5E9`.

**Responsive:**
- **Desktop:** Centered in whitespace.
- **Tablet:** Full width with 32px padding.
- **Mobile:** Full width with 16px padding.

</details>

---

<details>
<summary>Build Guide</summary>

**Stack:** HTML + Tailwind CSS v3

**Build Order:**
1. **Design System & Typography Setup:** Configure `tailwind.config.js` with Monument Extended and Satoshi, strict 0px border radii, and exact hex codes.
2. **Home Screen:** Establishes authority visuals, trust strip, and core brutalist aesthetic.
3. **Services Screen:** Implements scannable guiding/course card system and booking-intent CTAs.
4. **Expertise Screen:** Implements credentials, narrative authority, and safety positioning.
5. **Inquiry Screen (MVP):** Implements static direct-contact screen (no backend form logic).
6. **Flow QA:** Validate that every primary CTA path ends in direct contact in 2 clicks or less.

</details>

---

## Test Cases and Scenarios

1. User can discover `Guiding` or `Courses` and reach contact options in <= 2 clicks.
2. Service cards remain scannable on mobile with all critical metadata visible.
3. No expedition-related UI or copy appears anywhere in navigation or content.
4. Every `Book / Ask Availability` CTA routes correctly to Inquiry contact methods.
5. Contact links (`mailto:`, `tel:`, `wa.me`) open correctly on desktop and mobile contexts.

---

## Assumptions and Defaults

- MVP booking is manual via direct contact, not form submission.
- Expeditions are fully excluded from this version.
- Existing visual style system and tokens are preserved as-is.
- Desktop is primary design target, with tablet/mobile responsive behavior retained.
