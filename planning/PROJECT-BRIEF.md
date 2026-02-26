# Recipe Image Generation Demo

## Overview

A tech demo that takes a recipe description as a text prompt, sends it to an LLM agent, and uses Gemini 2.5 Flash Image to generate a photo-realistic image of the dish on the fly. The generated image is returned and displayed in the UI.

This is a proof-of-concept for potential integration into Cena Health's platform, where recipe images could be generated dynamically rather than requiring a library of pre-shot photography.

## Tech Stack

- **Frontend:** Angular (new project, standalone components)
- **UI Theme:** Haven Tailwind Theme (Tailwind CSS v4 + Preline UI v4)
- **Image Generation API:** Google Gemini 2.5 Flash Image via the Gemini Developer API
- **Backend:** Lightweight proxy service (Node/Express) to keep the API key server-side

## Haven Theme Integration

The `haven-tailwind-theme/` directory is included for reference. **However**, the copy in this repo is from an older standalone version. The authoritative source is at:

```
/Users/aaronsleeper/Desktop/Vaults/Lab/cena-health-spark/haven-tailwind-theme/
```

### Key theme facts for the dev agent:

**CSS Architecture:**
- Entry point: `styles/main.css` imports everything in order: Tailwind, tokens, Preline theme, Haven overrides
- Design tokens live in `styles/tokens/` (colors, typography, spacing, defaults, components)
- Semantic overrides in `styles/haven.css` (primary/secondary/accent mappings, Preline token overrides)
- Components use `@apply` in `styles/tokens/components.css` for semantic class names

**Color System:**
- Primary = Teal (calm, healthcare-appropriate)
- Secondary = Sand (warm neutral, replaces all gray/slate/zinc/neutral/stone)
- Accent = Violet
- Semantic: success (green), warning (amber), error (red), info (cyan)
- All neutrals (gray, slate, zinc, stone, neutral) are aliased to Sand for warmth

**Typography:**
- Sans: Inter (body/UI text)
- Serif: Lora (headings)
- Mono: JetBrains Mono
- Type scale uses a modular scale (1.2 ratio) defined as CSS custom properties

**Preline Integration:**
- Preline has its own CSS variable system (`--primary`, `--sidebar-nav-hover`, etc.) separate from Tailwind's `--color-*` namespace
- `haven.css` maps Haven palette into Preline tokens so interactive components (dropdowns, modals, accordions) use the right colors
- Preline JS must be initialized on route changes in Angular (see ANDREY-README.md)

**Semantic Classes Available:**
The theme provides ready-to-use semantic classes. Use these instead of utility class soup:

- **Buttons:** `btn-primary`, `btn-secondary`, `btn-outline`, `btn-danger`, `btn-icon`, `btn-sm`, `btn-xs`
- **Cards:** `card`, `card-header`, `card-title`, `card-body`, `card-footer`
- **Forms:** Base elements are styled globally (inputs, selects, textareas, labels, fieldsets, legends). No classes needed for basic forms.
- **Badges:** `badge`, `badge-primary`, `badge-success`, etc. Plus `badge-pill`, `badge-sm`
- **Alerts:** `alert`, `alert-success`, `alert-warning`, `alert-error`, `alert-info`
- **Tables:** `data-table` wraps a `<table>` with styled headers, rows, hover states
- **Layout:** `card`, `container`, `grid-2`, `page-header`, `toolbar`
- **Chat/Prompt:** `prompt-input-container`, `prompt-textarea`, `chat-bubble-user`, `chat-bubble-ai`
- **Navigation:** `app-sidebar`, `sidebar-nav-item`, `tab-nav`, `breadcrumb`
- **Loading:** `skeleton`, `skeleton-text`

**Angular Setup (from ANDREY-README.md):**
1. Install: `npm install preline @tailwindcss/forms`
2. Add Preline script to `angular.json` scripts array
3. Add type definitions for Preline (`src/global.d.ts`)
4. Copy token files to `src/styles/`
5. Import chain in `styles.css`: tailwindcss -> preline.css -> tokens -> haven.css
6. Reinitialize Preline on NavigationEnd events in `app.component.ts`

**Icon Library:** FontAwesome (standard across Cena Health apps)

## Architecture

```
Angular App --> Backend Proxy --> Gemini API (gemini-2.5-flash-image)
     |               |                    |
  User enters    Forwards request     Returns base64
  recipe prompt  with API key         image inline
     |               |                    |
  Displays       Passes image         responseModalities:
  base64 image   back to client       ["IMAGE"]
```

## Gemini API Details

- **Model:** `gemini-2.5-flash-image` (GA as of October 2025)
- **Endpoint:** `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent`
- **Auth:** API key (passed server-side only, never exposed to the client)
- **Config:**
  ```json
  {
    "generationConfig": {
      "responseModalities": ["IMAGE"],
      "imageConfig": {
        "aspectRatio": "16:9"
      }
    }
  }
  ```
- **Response structure:** Image returned as `inlineData` in response parts, with `mimeType` (e.g., `image/png`) and `data` (base64-encoded string). Path: `response.candidates[0].content.parts[].inlineData`
- **Pricing:** $0.039 per image (~4 cents). Very affordable for demo and moderate production use.
- **Supported aspect ratios:** 10 different ratios available, from square to cinematic

## UI Design Guidance

This demo should feel like a natural Cena Health screen, not a generic tech demo. Use the Haven theme's existing patterns:

**Layout:** Use the `card` component as the main container. Single centered card on the page with the prompt input and generated image output.

**Prompt Input:** The theme already has `prompt-input-container` and `prompt-textarea` classes built for exactly this pattern. Use them.

**Loading State:** Use the `skeleton` class to show a placeholder while the image generates.

**Generated Image Display:** Show inside the card body below the input. Use rounded corners and subtle shadow consistent with the card aesthetic.

**Error States:** Use `alert-error` for API failures.

**Empty State:** Before any image is generated, use the `empty-state` pattern with a brief instruction.

## User Flow

1. User lands on the demo page
2. Card with prompt input and brief instruction text
3. User types or pastes a recipe description
4. User clicks a `btn-primary` "Generate Image" button (or hits enter)
5. Skeleton loader appears in the image area
6. Generated dish image fades in, replacing the skeleton
7. User can enter a new prompt to generate another

## Open Questions

- Should we include prompt engineering guidance in the UI (e.g., "Describe the dish, plating style, lighting...")?
- Do we want to keep a gallery of previously generated images in the session?
- Should the backend refine the user's description into a better image prompt before sending to Gemini?
- What aspect ratio makes the most sense for recipe images? (16:9 for hero, 1:1 for cards, 4:3 for general?)

## File Structure (Proposed)

```
recipe-image-gen-demo/
  planning/                  <-- specs, decisions, notes
  haven-tailwind-theme/      <-- theme reference (NOTE: older copy, see above)
  frontend/                  <-- Angular app (to be scaffolded)
  backend/                   <-- Express proxy server
```

## Getting Started (for dev agents)

1. Read this brief fully before writing any code
2. **Fix the theme copy.** The `haven-tailwind-theme/` in this repo was copied from an older standalone version and is missing critical files (`components.css`, `defaults.css`, `haven.css`, `main.css`). Copy the following from the monorepo source of truth, replacing what exists:
   - Copy entire `styles/tokens/` directory from `/Users/aaronsleeper/Desktop/Vaults/Lab/cena-health-spark/haven-tailwind-theme/styles/tokens/` to this project's `haven-tailwind-theme/styles/tokens/`
   - Copy `styles/haven.css` and `styles/main.css` from the same source
   - Verify you now have: `colors.css`, `typography.css`, `spacing.css`, `defaults.css`, `components.css` in `styles/tokens/`, plus `haven.css` and `main.css` in `styles/`
3. Scaffold a new Angular project in `frontend/`
4. Integrate Haven theme per ANDREY-README.md instructions
5. Create a minimal Express server in `backend/` with a single POST endpoint
6. Wire up the Gemini API call in the backend
7. Build the UI using Haven semantic classes (see list above)
8. Connect frontend to backend and test end-to-end

**Important:** Use semantic Haven classes, not raw Tailwind utilities. The HTML should be readable by a developer who has never seen Tailwind. Example:

```html
<!-- Good -->
<div class="card">
  <div class="card-header">
    <h3 class="card-title">Generate Recipe Image</h3>
  </div>
  <div class="card-body">
    <div class="prompt-input-container">
      <textarea class="prompt-textarea" placeholder="Describe a dish..."></textarea>
    </div>
  </div>
</div>

<!-- Bad -->
<div class="flex flex-col bg-white border border-gray-200 shadow-2xs rounded-xl dark:bg-neutral-900">
  ...hundreds of utility classes...
</div>
```
