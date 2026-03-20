# Design System Strategy: The Glacial Monolith

## 1. Overview & Creative North Star
This design system is anchored by a Creative North Star we define as **"The Glacial Monolith."** It is a visual language born from the silence and unyielding precision of high-altitude environments. Moving away from the "friendly" softness of modern SaaS, this system embraces a "Brutalist Luxury" aesthetic. It rejects the generic through intentional asymmetry, razor-sharp edges, and a Swiss International Style that prioritizes functional clarity over decorative comfort.

The layout strategy breaks the "template" look by treating the screen as a physical landscape. We use oversized typography to ground the user and expansive negative space to simulate the scale of a mountain range. Every element must feel architectural, deliberate, and surgical.

## 2. Colors & Surface Logic
The palette is a study in high-altitude atmosphere: cold, high-contrast, and stark. 

### The Color Tokens
*   **Primary (`primary`):** `#0F172A` (Deep Slate). Used for structural frames and authoritative text.
*   **Background (`background`):** `#F8FAFC` (Snow White). The expansive canvas.
*   **Accent (`secondary`):** `#0EA5E9` (Glacial Blue). Used sparingly for high-value interactions.
*   **Text (`on-background`):** `#334155` (Granite).

### The "Surgical Cut" Rule
While traditional UI uses shadows for depth, this system prohibits them. Instead, we use **Tonal Transitions** and **Hard Borders**. 
- **Sectioning:** Boundaries must be defined through background shifts (e.g., a `surface-container-low` section sitting against a `background` canvas).
- **Surface Hierarchy:** Treat the UI as stacked sheets of granite. Use `surface-container-lowest` for the base and `surface-container-highest` for nested data modules.
- **The Glass Exception:** To maintain the "Glacial" feel, floating elements (like navigation headers) should use a semi-transparent `surface` with a heavy backdrop-blur (20px+) to mimic light passing through ice.

## 3. Typography: The Editorial Scale
Typography in this design system is not just for reading; it is a structural element. We rely on the tension between the heavy, horizontal weight of 'Monument Extended' and the vertical elegance of 'Satoshi'.

*   **Display & Headlines (`display-lg` to `headline-sm`):** 
    *   **Font:** 'Monument Extended' (800 weight, Uppercase).
    *   **Styling:** Tight tracking (-0.02em). This creates a "block" of text that feels like a solid object. Use these for hero statements and major section breaks.
*   **Body (`body-lg` to `body-sm`):** 
    *   **Font:** 'Satoshi' (400 weight).
    *   **Styling:** Generous leading (1.6em). Wide line spacing is critical to ensure the "expansive" feel of the brand is maintained even in dense information.
*   **Functional Labels (`label-md`):** 
    *   **Font:** 'Satoshi' (700 weight, Uppercase).
    *   **Styling:** Wide tracking (0.05em). These are used for buttons, chips, and small metadata to provide a technical, "map-coordinate" aesthetic.

## 4. Elevation & Depth: The Razor’s Edge
In this system, elevation is binary. There is no "softness." 

*   **The Layering Principle:** Depth is achieved by "stacking" the surface-container tiers. Place a `surface-container-lowest` card on a `surface-container-low` section. This creates a soft, natural lift without the "amateur" look of a drop shadow.
*   **The "Hard Cut" Border:** If a border is required for containment, use a 1px solid line using the `primary` token (#0F172A). This is not a "divider"; it is a frame. It must be 100% opaque.
*   **Zero Radius:** The `Roundedness Scale` is absolute. Every corner—buttons, cards, images, and inputs—must be `0px`. This reinforces the brutalist, architectural nature of the brand.

## 5. Components

### Buttons: The Action Block
*   **Primary:** Solid `primary` (#0F172A) background, `on-primary` (#FFFFFF) text. Rectangular. No radius.
*   **Secondary:** 1px solid `primary` border, transparent background. 
*   **Interaction:** On hover, the primary button should invert (White background, Slate text) with a 0ms transition to maintain a "sharp" feel.

### Input Fields: The Technical Entry
*   **Style:** Bottom-border only (1px solid `primary`) or a fully enclosed 1px box. 
*   **Typography:** Labels must use `label-sm` with wide tracking. Error states use `error` (#ba1a1a) but maintain the same 1px sharp-edge box.

### Cards & Lists: The No-Divider Rule
*   **Spacing:** Use the spacing scale (specifically `16` / 5.5rem) to separate content.
*   **Separation:** Forbid the use of thin grey dividers. Separate list items using subtle background shifts (alternating `surface` and `surface-container-low`) or 1px `primary` lines for a more aggressive Swiss look.

### Edge-to-Edge Imagery
Images are the "soul" of this system. They must be full-bleed where possible. Use "Harsh Cuts"—images should end abruptly against white space or other images without padding, creating a collage-like editorial layout.

## 6. Do's and Don'ts

### Do
*   **Do** use asymmetrical layouts. Align text to the far left and imagery to the far right to create "tension."
*   **Do** use the `10` (3.5rem) and `16` (5.5rem) spacing tokens for vertical rhythm. White space is a luxury.
*   **Do** treat images as architectural elements. Crop them into tall, narrow rectangles or wide, cinematic bands.

### Don’t
*   **Don't** use any border-radius. Even a 2px radius destroys the "Monolith" aesthetic.
*   **Don't** use drop shadows or soft glows. If you need depth, use a different background shade.
*   **Don't** use "soft" colors or pastels. If it’s not slate, snow, or ice-blue, it doesn't belong.
*   **Don't** center-align long blocks of text. Stick to the Swiss grid: left-aligned, disciplined, and rigorous.