# Color System Rules

## Format Requirements

### Primary Format: OKLCH
All custom colors MUST use OKLCH format for better perceptual uniformity and accessibility.

**Syntax:**
```css
--color-primary: oklch(L C H);
```

Where:
- **L** (Lightness): 0-1 (0 = black, 1 = white)
- **C** (Chroma): 0-0.4 typical range (saturation/colorfulness)
- **H** (Hue): 0-360 degrees

**Examples:**
```css
--color-blue-500: oklch(0.55 0.22 250);
--color-gray-100: oklch(0.95 0.01 240);
--color-red-600: oklch(0.50 0.20 25);
```

### Converting from Hex/RGB
Use online tools or calculations:
- https://oklch.com/
- https://colorjs.io/apps/convert/

**Never guess OKLCH values** - always convert from known colors.

## Color Scale Generation

### Standard Scale: 50-950
Generate 11-step scales for each color family:
- 50: Lightest (backgrounds, subtle UI)
- 100-400: Light variants
- 500: Base color (primary reference)
- 600-900: Dark variants
- 950: Darkest (text, borders)

### Lightness Progression
Recommended L values for perceptually uniform scales:

```
50:  0.98
100: 0.95
200: 0.90
300: 0.82
400: 0.70
500: 0.55  ← Base reference
600: 0.45
700: 0.38
800: 0.30
900: 0.22
950: 0.15
```

### Chroma Considerations
- **Neutral grays**: Keep C near 0.01-0.02
- **Brand colors**: C typically 0.15-0.25
- **Vibrant accents**: C can go to 0.30-0.40
- **Keep C consistent** across scale for same color family

### Hue Consistency
- Use same H value across entire scale
- Exception: Shift H slightly (±5-10°) for very light/dark variants if needed for better appearance

**Example Scale:**
```css
@theme {
  --color-brand-50:  oklch(0.98 0.02 250);
  --color-brand-100: oklch(0.95 0.05 250);
  --color-brand-200: oklch(0.90 0.10 250);
  --color-brand-300: oklch(0.82 0.15 250);
  --color-brand-400: oklch(0.70 0.20 250);
  --color-brand-500: oklch(0.55 0.22 250);
  --color-brand-600: oklch(0.45 0.20 250);
  --color-brand-700: oklch(0.38 0.18 250);
  --color-brand-800: oklch(0.30 0.15 250);
  --color-brand-900: oklch(0.22 0.12 250);
  --color-brand-950: oklch(0.15 0.08 250);
}
```

## Semantic Color Naming

### Required Semantic Colors
Define these for consistent component behavior:

```css
@theme {
  /* Primary - main brand color */
  --color-primary: var(--color-brand-500);
  
  /* Secondary - supporting brand color */
  --color-secondary: var(--color-accent-500);
  
  /* Status colors */
  --color-success: oklch(0.60 0.15 145);
  --color-warning: oklch(0.75 0.15 85);
  --color-error: oklch(0.55 0.20 25);
  --color-info: oklch(0.55 0.20 250);
  
  /* Neutral colors */
  --color-background: var(--color-gray-50);
  --color-foreground: var(--color-gray-950);
  --color-muted: var(--color-gray-500);
  --color-border: var(--color-gray-300);
}
```

### Naming Conventions
- **Family-based**: `--color-{family}-{weight}`
  - Example: `--color-blue-500`, `--color-gray-200`
- **Semantic**: `--color-{purpose}`
  - Example: `--color-primary`, `--color-error`
- **Never use**: Color names in utility classes that don't match tokens
  - ❌ Bad: `bg-ocean-blue` when token is `--color-brand`
  - ✅ Good: `bg-brand-500`

## Accessibility Requirements

### Contrast Ratios
**WCAG AA Minimum** (our baseline):
- Normal text (< 18pt): 4.5:1
- Large text (≥ 18pt or 14pt bold): 3:1
- UI components and graphics: 3:1

**WCAG AAA Target** (strive for this):
- Normal text: 7:1
- Large text: 4.5:1

### Testing Combinations
Must test these pairings:
- Text on backgrounds (all variants)
- Button text on button backgrounds
- Link text on backgrounds
- Border colors against backgrounds
- Icon colors against backgrounds

### Tools
- Chrome DevTools contrast checker
- https://webaim.org/resources/contrastchecker/
- https://whocanuse.com/

### Color Blindness Considerations
- **Never use color alone** to convey information
- Test with simulators for:
  - Protanopia (red-blind)
  - Deuteranopia (green-blind)
  - Tritanopia (blue-blind)
- Ensure sufficient lightness differences between states

## Dark Mode Strategy

### Approach: Inverted Lightness
For dark mode, invert the lightness scale:

**Light Mode:**
```css
--color-background: var(--color-gray-50);   /* L: 0.98 */
--color-foreground: var(--color-gray-950);  /* L: 0.15 */
```

**Dark Mode:**
```css
[data-theme="dark"] {
  --color-background: var(--color-gray-950); /* L: 0.15 */
  --color-foreground: var(--color-gray-50);  /* L: 0.98 */
}
```

### Dark Mode Adjustments
- **Reduce chroma** slightly (10-20%) for less eye strain
- **Adjust lightness** of brand colors to maintain contrast
- **Test all contrast ratios** again in dark mode

**Example:**
```css
/* Light mode */
--color-primary: oklch(0.55 0.22 250);

/* Dark mode - slightly less saturated, lighter */
[data-theme="dark"] {
  --color-primary: oklch(0.65 0.18 250);
}
```

## Common Mistakes to Avoid

1. **Using RGB/Hex in theme** - Always convert to OKLCH
2. **Inconsistent chroma across scale** - Keep C values logical
3. **Skipping contrast checks** - Test every text/background combo
4. **Too many color families** - 3-5 families is usually enough
5. **Ignoring dark mode** - Design for both modes from the start
6. **Non-semantic naming** - Use purpose-based names for key colors
7. **Copying Tailwind defaults blindly** - Generate your own scales

## Validation Checklist

Before committing color system:
- [ ] All colors use OKLCH format
- [ ] Complete scales (50-950) for each family
- [ ] Semantic colors defined
- [ ] All text/background combinations meet WCAG AA
- [ ] Dark mode colors defined
- [ ] Dark mode contrast ratios checked
- [ ] Color blind simulation tested
- [ ] No color-only information conveyance

## Documentation Format

Document your color system in comments:

```css
@theme {
  /* Brand Colors - Primary blue, used for CTAs and key actions */
  --color-brand-50:  oklch(0.98 0.02 250);  /* Lightest backgrounds */
  --color-brand-500: oklch(0.55 0.22 250);  /* Base brand color */
  --color-brand-950: oklch(0.15 0.08 250);  /* Darkest text/borders */
  
  /* Semantic - Map to brand colors */
  --color-primary: var(--color-brand-500);   /* Main CTA color */
}
```
