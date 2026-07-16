# Airbnb Listing Page Reference Analysis

This document provides a production-grade UI/UX specification for replicating the Airbnb Listing Page. It details the page layout, grid dimensions, typography, spacing systems, colors, interactive elements, animation behaviors, and accessibility requirements.

---

## 1. Overall Page Structure & Container Widths

The page layout is optimized for desktop viewing and centers around a strict container alignment.

- **Container Widths**:
  - Max-width: `1120px` (standard desktop breakpoint, typical for general monitors).
  - Max-width: `1280px` (large desktop breakpoint, on viewport widths $> 1440px$).
  - Layout padding: `24px` horizontal padding on sides of the viewport on standard desktop, scaling up to `80px` on extremely wide viewports ($> 1880px$).
  - Center alignment: `margin-left: auto; margin-right: auto;`.

- **Grid Systems**:
  - **Header Grid**: 3-column layout (`[Logo: flex-start] | [Search Bar: center] | [User Actions Menu: flex-end]`).
  - **Image Gallery**: 5-photo mosaic layout (1 large primary photo left, 4 smaller secondary photos stacked in a 2x2 grid on the right).
  - **Main Split Column**: 2-column layout below the header/title:
    - **Left Column (Details)**: Width of `66.6%` (approx. `2/3`), containing host details, descriptions, amenities, review summaries, map location, and host bio.
    - **Right Column (Booking Card)**: Width of `33.3%` (approx. `1/3`), containing the sticky booking widget.
    - **Gap between Columns**: `80px` (or `48px` on smaller desktop widths).
  - **Reviews & Footer Grids**: 2-column grid for reviews list; multi-column layout for footer directories.

---

## 2. Typography & Hierarchy

The typography system relies on clean, high-legibility sans-serif fonts (Airbnb uses a custom typeface *Circular Std*; we will configure `Inter` or a system-fallback font family).

- **Primary Font Family**: `Inter, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- **Text Color Hierarchy**:
  - Primary text: `#222222` (High contrast charcoal-black for readability).
  - Secondary text: `#717171` (Medium gray for subtitles, labels, and metadata).
  - Muted/Disabled text: `#B0B0B0` (Light gray for borders, inactive placeholders).

- **Font Size & Weight Scale**:
  - **Listing Title (H1)**: `26px` | Font-weight: `600` (Semi-bold) | Line-height: `30px` | Color: `#222222`.
  - **Section Headers (H2)**: `22px` | Font-weight: `600` | Line-height: `26px` | Color: `#222222`.
  - **Sub-headers (H3)**: `16px` | Font-weight: `600` | Line-height: `20px` | Color: `#222222`.
  - **Body Text**: `16px` | Font-weight: `400` (Regular) | Line-height: `24px` | Color: `#222222`.
  - **Small / Metadata Text**: `14px` | Font-weight: `400` | Line-height: `18px` | Color: `#717171`.
  - **Price Indicator**: `22px` | Font-weight: `600` | Line-height: `26px` | Color: `#222222` (in booking card).

---

## 3. Spacing System (Paddings, Margins, Gaps)

We define our scale around multiples of `4px` or `8px` to ensure visual rhythm:

- **Section Margins**: Sections in the left column are separated by a solid divider line (`1px solid #EBEBEB` / `border-neutral-200`) with padding-top and padding-bottom of `48px`.
- **Title Block Padding**: Title and ratings/links area: `24px` bottom padding.
- **Image Gallery Margin**: `24px` bottom margin before the content columns start.
- **Booking Card Inner Padding**: `24px` on all sides.

---

## 4. Components & Interactive Elements

### 4.1 Header
- **Layout**: Fixed height of `80px`. Sticky at the top of the viewport (`top-0`), z-index `50`.
- **Styling**: White background (`#FFFFFF`), border bottom `1px solid #F7F7F7` (or `#EBEBEB`), subtle shadow on search interaction.
- **Search Widget**: Centered capsule style. Rounded corners (`rounded-full`), border `1px solid #DDDDDD`, box-shadow `0 1px 2px rgba(0,0,0,0.08)`. Hovering triggers a slightly deeper shadow: `box-shadow: 0 2px 4px rgba(0,0,0,0.18)`.
- **User Actions**: Language globe button, Menu dropdown button (includes hamburger icon and user avatar placeholder).

### 4.2 Image Gallery (5-Photo Grid)
- **Aspect Ratio**: Entire grid maintains an aspect ratio of `2:1` (e.g., `560px` height for `1120px` width) or a fixed height range of `350px` to `450px`.
- **Layout Specifications**:
  - 1 large photo on the left taking up 50% width and 100% height of the gallery.
  - 4 smaller photos on the right taking up 50% width in total, arranged in a 2x2 grid.
  - Border radius: `12px` applied to the outer corners of the gallery container (`overflow-hidden`).
  - Grid Gap: `8px`.
- **Interactions**:
  - Individual images dim slightly on hover: background color overlay fades in, or image opacity drops to `0.9` with a smooth transition.
  - **"Show all photos" Button**: Fixed position at bottom-right corner of the gallery. Background `#FFFFFF`, border `1px solid #222222`, text `#222222`, border-radius `8px`, weight `600`, scale transition on click, hover opacity change.

### 4.3 Booking Card (Sticky Widget)
- **Visual Design**:
  - Box shadow: `0 6px 16px rgba(0, 0, 0, 0.12)`.
  - Border: `1px solid #DDDDDD`.
  - Border radius: `12px`.
  - Background: `#FFFFFF`.
- **Content Fields**:
  - **Date Picker Input Box**: Nested 2x2 box structure:
    - Top row split in half: Check-in (left) and Check-out (right) date outputs.
    - Bottom row full-width: Guests Selector.
    - Border-radius `8px` on the outer picker container. Focused field shows a dark `#222222` outline.
  - **Reserve Button**: Custom Airbnb Red gradient: `#FF385C` to `#BD1E59` (radial gradient or linear gradient). Font-weight: `600`, text color `#FFFFFF`. Hover transition shifts brightness or changes gradient focal point.
  - **Price Breakdown**: Flex rows showing itemized costs (Base Price $\times$ nights, Cleaning fee, Service fee) and a bold Total row with a top divider.
- **Sticky Mechanics (Crucial)**:
  - Position: `sticky`.
  - Top offset: `100px` (leaves `20px` spacing below the standard `80px` header).
  - Limit bounds: Sticks relative to the main columns section. When scrolling past the main column (reaching reviews or map section), it stays pinned to the bottom boundary of the left column container (achieved using grid flexbox container limits).

---

## 5. Lightbox & Photo Tour (Gallery Modal)

Clicking "Show all photos" launches a full-screen photo overlay.

- **Structure**:
  - Full viewport overlay (`fixed inset-0`), z-index `100`.
  - Background color: `#FFFFFF` (clean light design) or `#1A1A1A` (cinematic dark design).
  - Header: Sticky header bar containing back button (arrow or close X icon) and action utility buttons (Share, Save).
- **Photo Layout**:
  - A scrollable vertical container with full-width images or categorized grids, OR a horizontal slideshow with left/right navigation arrows.
- **Scroll Behavior**:
  - **Scroll Locking**: When the lightbox is active, the `overflow` property of the `<body>` element must be set to `hidden` to prevent page scrolling in the background.
- **Keyboard Navigation**:
  - `Esc` key: Closes the lightbox.
  - `ArrowLeft` / `ArrowRight`: Navigates images (if slideshow format).

---

## 6. Transitions, Animations & Hover Effects

- **Hover States**:
  - Navigation links: Underline text or darken color slightly.
  - Buttons (Secondary): Light grey background fill `#F7F7F7` transition on hover.
  - Main Reserve Button: Subtle brightness reduction (`filter: brightness(0.95)`) or background shifts.
- **Timings**:
  - Fast, snappy micro-interactions: `200ms` duration.
  - Modal transitions: `300ms` slide-up / fade-in.
  - Easing Curves: `cubic-bezier(0.2, 0, 0, 1.0)` (deceleration curve) or `cubic-bezier(0.4, 0, 0.2, 1)` (standard ease-in-out).

---

## 7. Accessibility (A11y) & Focus Styles

- **Color Contrast**: All primary text maintains a contrast ratio of at least `4.5:1` against white backgrounds.
- **Focus Rings**: Interactive elements (interactive elements (buttons, inputs, links) must display visible focus rings when navigated via keyboard. A solid `#222222` outline or offset ring is utilized.
- **WAI-ARIA Attributes**:
  - Modals must include `role="dialog"` and `aria-modal="true"`.
  - Buttons without text (like icons) must include `aria-label` (e.g. `aria-label="Close"`, `aria-label="Next image"`).
  - State indicators like expandable sections should toggle `aria-expanded`.
