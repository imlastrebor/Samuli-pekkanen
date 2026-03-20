# Alpine Minimalist

## Product Overview

**The Pitch:** A premium, high-contrast digital portfolio and booking platform for a certified UIAMG mountain guide. It strips away the noise, focusing entirely on breathtaking imagery, ironclad credentials, and seamless expedition booking.

**For:** High-net-worth alpinists, experienced climbers, and ambitious beginners seeking world-class, certified mountain guidance.

**Device:** desktop

**Design Direction:** Cold, sharp, and expansive. Stark contrasts between deep slate and snow-white, punctuated by glacial blue. Layouts mirror the mountains: massive scale, sharp edges, and undeniable clarity.

**Inspired by:** Arc'teryx Veilance, The North Face Summit Series, Swiss International Style.

---

## Screens

- **Home:** High-impact immersive photography and immediate trust establishment.
- **Expeditions:** Categorized grid of available climbs and ski-tours.
- **Itinerary Detail:** Granular day-by-day breakdown with persistent booking CTA.
- **Credentials:** UIAMG certification, guide biography, and safety philosophy.
- **Inquiry:** Streamlined, multi-step booking request form.

---

## Key Flows

**Booking an Expedition:** A user discovers a peak and requests a guided tour.

1. User is on **Expeditions** -> sees edge-to-edge masonry grid of mountains
2. User clicks `Mont Blanc Massif` -> navigates to **Itinerary Detail**
3. User reviews day-by-day schedule, clicks sticky `Request Dates` -> opens **Inquiry** form
4. User completes 3-step form -> sees stark, reassuring success state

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

**Purpose:** Establish authority, scale, and atmosphere immediately upon arrival.

**Layout:** Full-viewport hero, followed by strict 2-column typographic sections.

**Key Elements:**
- **Hero Image:** `100vh` edge-to-edge background, grayscale with high contrast.
- **Hero Typography:** Massive center-aligned `UIAMG GUIDE`, `120px`, white text, mix-blend-mode difference.
- **Navigation:** Fixed top, transparent background, solid black text.
- **Featured Climb:** `50vw` image left, `50vw` text right, deep slate background.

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

### Expeditions

**Purpose:** Browse and filter available guided trips.

**Layout:** 4-column masonry grid, edge-to-edge, no gutters.

**Key Elements:**
- **Filter Bar:** Sticky underneath header. `All`, `Alpinism`, `Ski Touring`, `Rock`.
- **Grid Items:** Images fill the space. On hover, deep slate overlay with climb stats.
- **Footer:** Minimal, massive `READY?` typography.

**States:**
- **Empty:** "No expeditions currently matching this filter." - 24px, centered.

**Components:**
- **Grid Card:** `Aspect-ratio: 3/4`, raw image. Overlay: `#0F172A` at 90% opacity.

**Interactions:**
- **Hover Grid Card:** Overlay slides up from bottom, reveals `Duration: 3 Days | Difficulty: D+`.

**Responsive:**
- **Desktop:** 4 columns.
- **Tablet:** 2 columns.
- **Mobile:** 1 column, data always visible (no hover requirement).

### Itinerary Detail

**Purpose:** Sell the specific expedition with exhaustive, confidence-inspiring detail.

**Layout:** Left 70% content, Right 30% sticky booking column.

**Key Elements:**
- **Hero:** `60vh` image cropped sharply.
- **Stats Bar:** Elevation, Difficulty, Duration. `Border-bottom: 1px solid #0F172A`.
- **Day-by-Day:** Vertical timeline, solid slate line connecting days.
- **Sticky Booking Card:** Persistent on right, displays price and dates.

**States:**
- **Loading:** Skeleton states for timeline text.

**Components:**
- **Timeline Node:** `16px x 16px` solid square, `#0F172A`.
- **Booking Card:** `Surface` background, 1px slate border, `Primary` button.

**Interactions:**
- **Scroll:** Right column sticks at `top: 120px`.

**Responsive:**
- **Desktop:** 70/30 split.
- **Tablet:** 100% width, booking card anchors to bottom of screen (fixed).
- **Mobile:** Same as tablet.

### Credentials

**Purpose:** Prove expertise and global UIAMG certification.

**Layout:** Asymmetric editorial layout.

**Key Elements:**
- **UIAMG Badge:** Massive SVG rendering of the UIAMG/IFMGA logo, 15% opacity, bleeding off the right edge.
- **Bio Text:** 24px `Satoshi`, deep slate, left-aligned, max-width 600px.
- **Logbook:** Table of notable ascents. No vertical borders, strict 1px horizontal borders.

**States:**
- **Loading:** Fade in text sequentially.

**Components:**
- **Logbook Row:** `Height: 48px`, `Hover: background #F8FAFC`.

**Interactions:**
- **Hover Row:** Glacial blue accent text for the specific ascent date.

**Responsive:**
- **Desktop:** Asymmetric, lots of negative space.
- **Tablet:** Standard single column.
- **Mobile:** Smaller text, badge scales down.

### Inquiry

**Purpose:** Capture lead data with minimal friction but high perceived exclusivity.

**Layout:** Centered single column, stark white background, max-width `480px`.

**Key Elements:**
- **Progress Indicator:** 3 steps (`Dates`, `Experience`, `Details`). Glacial blue line `#0EA5E9`.
- **Inputs:** `Border-bottom: 2px solid #0F172A`, no side/top borders, no background.
- **Radio Buttons:** `24px x 24px` squares, stark checkmark on active.

**States:**
- **Error:** Red bottom border, 12px error text below input.
- **Success:** Replaces form with massive "APPLICATION RECEIVED" typography.

**Components:**
- **Form Field:** `Padding: 16px 0`, Label floats top on focus.

**Interactions:**
- **Focus Input:** Bottom border expands to 4px.

**Responsive:**
- **Desktop:** Centered in massive whitespace.
- **Tablet:** Full width with 32px padding.
- **Mobile:** Full width with 16px padding.

</details>

---

<details>
<summary>Build Guide</summary>

**Stack:** HTML + Tailwind CSS v3

**Build Order:**
1. **Design System & Typography Setup:** Configure `tailwind.config.js` with Monument Extended and Satoshi, strict 0px border radii, and exact hex codes.
2. **Home Screen:** Establishes the edge-to-edge sizing, navigation, and core brutalist aesthetic.
3. **Expeditions (Grid):** Validates masonry layout and hover overlays.
4. **Itinerary Detail:** Builds the complex sticky layout and timeline components.
5. **Credentials:** Implements the tabular data and editorial typography.
6. **Inquiry:** Finalizes the form elements and state changes.

</details>