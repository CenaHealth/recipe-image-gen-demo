# Build Theme Demo Page - Agent Instructions

## Your Mission

Build a single-page HTML theme showcase that demonstrates a custom Tailwind CSS v4 theme using Preline UI components (free tier only). The demo should display design tokens and all major component variants in an organized, visually appealing layout.

## Prerequisites - Read First

Before starting, familiarize yourself with project standards:

1. **Read rules.md** - Core project constraints and Context7 library IDs
2. **Read COLOR_SYSTEM.md** - OKLCH color requirements and generation rules
3. **Read COMPONENT_STANDARDS.md** - Organization, naming, and Preline integration rules
4. **Read ACCESSIBILITY.md** - WCAG AA compliance requirements

## Project Context

**Stack**: Vanilla HTML + Tailwind CSS v4 + Preline UI (free tier)
**Deliverable**: Single scrollable HTML page showing all components and theme tokens
**No frameworks**: No React, Vue, or paid component libraries

## Step-by-Step Build Process

### Step 1: Define Custom Theme

Create `/styles/theme.css` with:

1. **Color palette in OKLCH format** (see COLOR_SYSTEM.md)
   - Define 2-3 brand color families (50-950 scale)
   - Define semantic colors (primary, secondary, success, warning, error, info)
   - Define neutrals for text/backgrounds
   
2. **Typography scale**
   - Custom font families (if any)
   - Font size scale customizations
   
3. **Spacing/sizing** (if customizing defaults)

**Critical**: Use `@theme` directive syntax (v4), NOT tailwind.config.js

**Example structure**:
```css
@import "tailwindcss";

@theme {
  /* Brand colors */
  --color-brand-50: oklch(0.98 0.02 250);
  --color-brand-500: oklch(0.55 0.22 250);
  --color-brand-950: oklch(0.15 0.08 250);
  
  /* Semantic mappings */
  --color-primary: var(--color-brand-500);
  
  /* Typography */
  --font-sans: 'Inter', system-ui, sans-serif;
}
```

### Step 2: Create HTML Structure

Build `index.html` with this hierarchy:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Theme Demo - [Your Theme Name]</title>
  <link href="styles/theme.css" rel="stylesheet">
</head>
<body class="bg-gray-50">
  
  <!-- Jump Navigation -->
  <nav id="main-nav" class="sticky top-0 bg-white border-b">
    <div class="max-w-7xl mx-auto px-4">
      <ul class="flex gap-4 py-4">
        <li><a href="#tokens">Design Tokens</a></li>
        <li><a href="#buttons">Buttons</a></li>
        <li><a href="#forms">Forms</a></li>
        <li><a href="#navigation">Navigation</a></li>
        <li><a href="#feedback">Feedback</a></li>
        <li><a href="#data-display">Data Display</a></li>
        <li><a href="#overlays">Overlays</a></li>
      </ul>
    </div>
  </nav>
  
  <main class="max-w-7xl mx-auto px-4 py-8">
    
    <!-- Design Tokens Section -->
    <section id="tokens" class="mb-16">
      <h1 class="text-4xl font-bold mb-8">Design Tokens</h1>
      
      <div id="colors" class="mb-12">
        <h2 class="text-2xl font-semibold mb-4">Colors</h2>
        <!-- Color swatches here -->
      </div>
      
      <div id="typography" class="mb-12">
        <h2 class="text-2xl font-semibold mb-4">Typography</h2>
        <!-- Type scale samples here -->
      </div>
      
      <div id="spacing" class="mb-12">
        <h2 class="text-2xl font-semibold mb-4">Spacing</h2>
        <!-- Spacing scale visualization here -->
      </div>
    </section>
    
    <!-- Component Sections -->
    <section id="buttons" class="mb-16">
      <h2 class="text-3xl font-bold mb-8">Buttons</h2>
      <!-- Preline button components here -->
    </section>
    
    <!-- Additional sections... -->
    
  </main>
  
  <!-- Preline JS -->
  <script src="./node_modules/preline/dist/preline.js"></script>
</body>
</html>
```

### Step 3: Design Tokens Display

Create visual representations of your theme tokens:

**Colors**:
- Display each color family (50-950) as swatches
- Show hex/OKLCH values
- Label semantic colors (primary, success, etc.)
- Show contrast ratios for text combinations

**Typography**:
- Display font families in use
- Show text sizes (xs through 9xl)
- Demonstrate font weights
- Show line heights

**Spacing**:
- Visual spacing scale (0-96)
- Show common spacing patterns

### Step 4: Add Preline Components

For each component section, use Context7 to fetch Preline examples:

```
Query Context7:
library: /websites/preline_co
topic: "[component name] examples"
```

**Component categories to include**:

1. **Buttons** (#buttons)
   - Solid variants (primary, secondary, success, etc.)
   - Outline variants
   - Ghost/text variants
   - All sizes (xs, sm, base, lg, xl)
   - All states (default, hover, active, disabled, loading)
   - Icon buttons

2. **Forms** (#forms)
   - Text inputs (default, error, success, disabled)
   - Textareas
   - Select dropdowns
   - Checkboxes
   - Radio buttons
   - Toggles/switches
   - File uploads
   - Input groups

3. **Navigation** (#navigation)
   - Navbar/header
   - Breadcrumbs
   - Tabs
   - Pagination
   - Sidebar navigation

4. **Feedback** (#feedback)
   - Alerts (success, warning, error, info)
   - Toasts/notifications
   - Progress bars
   - Badges
   - Loading spinners

5. **Data Display** (#data-display)
   - Tables
   - Lists
   - Cards
   - Stats/metrics
   - Avatars

6. **Overlays** (#overlays)
   - Modals/dialogs
   - Dropdowns
   - Popovers
   - Tooltips

### Step 5: Component Integration Rules

When copying Preline components:

1. **Preserve structure exactly** - copy HTML as-is
2. **Keep all attributes**:
   - `data-hs-*` attributes (required for Preline JS)
   - `id` attributes (referenced by JS)
   - `aria-*` attributes (accessibility)
   - `role` attributes
3. **Customize styling only**:
   - Modify Tailwind utility classes for colors/spacing
   - Apply your theme tokens (bg-primary-500, etc.)
   - Adjust sizes if needed
4. **Test interactivity** after adding each component

**Example - Preline Dropdown**:
```html
<!-- Copy this structure EXACTLY from Preline docs -->
<div class="hs-dropdown relative inline-flex">
  <button 
    id="hs-dropdown-default" 
    type="button" 
    class="hs-dropdown-toggle py-3 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50"
    aria-haspopup="menu" 
    aria-expanded="false" 
    aria-label="Dropdown">
    Actions
    <svg class="hs-dropdown-open:rotate-180 size-4" ...></svg>
  </button>

  <div 
    class="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-60 bg-white shadow-md rounded-lg p-1 space-y-0.5 mt-2"
    role="menu" 
    aria-orientation="vertical" 
    aria-labelledby="hs-dropdown-default">
    <!-- Menu items -->
  </div>
</div>
```

### Step 6: Component Organization

Within each section, organize by:

1. **Component group** (e.g., "Solid Buttons", "Outline Buttons")
2. **Variants** (primary, secondary, success, etc.)
3. **Sizes** (xs through xl)
4. **States** (default, hover, active, disabled, loading)

Use this structure:
```html
<section id="buttons" class="mb-16">
  <h2 class="text-3xl font-bold mb-8">Buttons</h2>
  
  <div class="component-group mb-12">
    <h3 class="text-xl font-semibold mb-4">Solid Buttons</h3>
    <p class="text-gray-600 mb-4">Use for primary actions and CTAs</p>
    
    <div class="flex flex-wrap gap-3 mb-6">
      <button class="py-3 px-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
        Primary
      </button>
      <button class="py-3 px-4 bg-secondary-600 text-white rounded-lg hover:bg-secondary-700">
        Secondary
      </button>
      <!-- More variants -->
    </div>
  </div>
  
  <!-- More component groups -->
</section>
```

### Step 7: Accessibility Implementation

For each component:

1. **Contrast check** - Verify WCAG AA (4.5:1 for text, 3:1 for UI)
2. **Keyboard navigation** - Test all interactions with keyboard only
3. **Focus indicators** - Visible focus rings on all interactive elements
4. **ARIA labels** - Proper labels for screen readers
5. **Semantic HTML** - Use correct elements (button, nav, etc.)
6. **Form labels** - Every input has an associated label
7. **Error states** - Errors associated with fields via aria-describedby

**Use Tailwind focus utilities**:
```html
<button class="... focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
  Click me
</button>
```

### Step 8: Testing Checklist

Before considering the page complete:

- [ ] All Preline components render correctly
- [ ] All interactive components work (dropdowns, modals, tabs)
- [ ] Preline JS is loaded and initialized
- [ ] All colors use OKLCH format in theme.css
- [ ] Theme uses @theme syntax (not config.js)
- [ ] All text/background combinations meet WCAG AA contrast
- [ ] Keyboard navigation works for all components
- [ ] Focus indicators are visible
- [ ] All data-* attributes intact on Preline components
- [ ] No framework syntax (JSX, Vue directives)
- [ ] Page is responsive (test mobile, tablet, desktop)
- [ ] No console errors

## Documentation Queries

Use Context7 to retrieve documentation as needed:

**For Preline components**:
```
library: /websites/preline_co
topic: "dropdown component"
```

**For Tailwind v4 theme syntax**:
```
library: /websites/tailwindcss
topic: "@theme directive configuration"
```

## Common Pitfalls to Avoid

1. **Using v3 config syntax** - Remember, we're using v4's CSS-based @theme
2. **Modifying Preline markup** - Copy structure exactly, style only
3. **Removing data attributes** - Breaks Preline JS functionality
4. **Forgetting Preline JS** - Components won't be interactive
5. **Using non-OKLCH colors** - All custom colors must be OKLCH
6. **Skipping accessibility checks** - Test contrast, keyboard, focus
7. **No focus indicators** - Never use outline:none without replacement
8. **Missing component states** - Show hover, active, disabled, loading
9. **Poor organization** - Group logically by function, not appearance
10. **Generic naming** - Use descriptive, purposeful IDs and classes

## Deliverable Checklist

Your completed demo should include:

- [ ] `/styles/theme.css` with @theme configuration
- [ ] `index.html` with all sections
- [ ] Design tokens section (colors, typography, spacing)
- [ ] All 6 component sections with examples
- [ ] Jump navigation working
- [ ] All Preline components interactive
- [ ] WCAG AA compliant
- [ ] Responsive layout
- [ ] No build errors or warnings

## Example Color Palette to Get Started

If you need a starting point:

```css
@theme {
  /* Primary Blue */
  --color-primary-50: oklch(0.98 0.02 250);
  --color-primary-100: oklch(0.95 0.05 250);
  --color-primary-200: oklch(0.90 0.10 250);
  --color-primary-300: oklch(0.82 0.15 250);
  --color-primary-400: oklch(0.70 0.20 250);
  --color-primary-500: oklch(0.55 0.22 250);
  --color-primary-600: oklch(0.45 0.20 250);
  --color-primary-700: oklch(0.38 0.18 250);
  --color-primary-800: oklch(0.30 0.15 250);
  --color-primary-900: oklch(0.22 0.12 250);
  --color-primary-950: oklch(0.15 0.08 250);
  
  /* Success Green */
  --color-success-500: oklch(0.60 0.15 145);
  --color-success-600: oklch(0.50 0.13 145);
  
  /* Warning Orange */
  --color-warning-500: oklch(0.75 0.15 85);
  --color-warning-600: oklch(0.65 0.13 85);
  
  /* Error Red */
  --color-error-500: oklch(0.55 0.20 25);
  --color-error-600: oklch(0.45 0.18 25);
  
  /* Semantic mappings */
  --color-primary: var(--color-primary-500);
  --color-secondary: var(--color-gray-500);
}
```

## Questions to Resolve Before Starting

Ask the user:

1. **Theme identity**: What should this theme be called? What's the intended use case or aesthetic?
2. **Color palette**: Do you have brand colors, or should I generate a harmonious palette?
3. **Typography**: Should we use a custom font family, or stick with Tailwind defaults?
4. **Component priority**: Are there specific components more important than others?
5. **Dark mode**: Should the demo include dark mode toggle/examples?

## Final Note

Take your time with each section. Quality and completeness matter more than speed. Test each component as you add it. Refer back to the standards documents (COLOR_SYSTEM.md, COMPONENT_STANDARDS.md, ACCESSIBILITY.md) throughout the build process.
