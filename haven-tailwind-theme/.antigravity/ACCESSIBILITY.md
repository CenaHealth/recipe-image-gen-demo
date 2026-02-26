# Accessibility Requirements

## WCAG Compliance Level

**Target: WCAG 2.1 Level AA** (minimum requirement)
**Aspire: WCAG 2.1 Level AAA** (where feasible)

This ensures legal compliance in most jurisdictions and provides good accessibility for the majority of users with disabilities.

## Color & Contrast

### Contrast Ratios (WCAG AA)
**Text:**
- Normal text (< 18pt regular or < 14pt bold): **4.5:1 minimum**
- Large text (≥ 18pt regular or ≥ 14pt bold): **3.0:1 minimum**

**UI Components:**
- Interactive elements (buttons, form inputs): **3.0:1 minimum**
- Icons and graphics: **3.0:1 minimum**
- Focus indicators: **3.0:1 minimum**

### Testing Required Combinations
Must test contrast for:
- Body text on all background colors
- Headings on all background colors
- Button text on button backgrounds (all variants)
- Link text on backgrounds
- Placeholder text on input backgrounds
- Disabled text (should still meet 3:1 for perceivability)
- Error/success messages on backgrounds
- Icon colors on backgrounds

### Color Usage Rules
1. **Never use color alone** to convey information
   - ❌ Red text for errors only
   - ✅ Red text + icon + error message text
   
2. **Always provide text alternatives**
   - Success/error states need text, not just color
   - Charts need labels, not just color coding
   - Status indicators need text or patterns

3. **Test with color blindness simulators**
   - Protanopia (red-blind): ~1% of males
   - Deuteranopia (green-blind): ~1% of males
   - Tritanopia (blue-blind): ~0.001% of population
   - Use tools like Chrome DevTools or Colorblinding

**Example - Accessible Status Indicators:**
```html
<!-- Good: Color + Icon + Text -->
<div class="flex items-center gap-2 text-green-700 bg-green-50 p-3 rounded">
  <svg class="w-5 h-5"><!-- checkmark icon --></svg>
  <span>Success: Your changes have been saved</span>
</div>

<!-- Bad: Color only -->
<div class="text-green-700">
  Your changes have been saved
</div>
```

## Keyboard Navigation

### Tab Order
1. **Logical tab order** - follows visual flow (left-to-right, top-to-bottom)
2. **No keyboard traps** - users can always escape with Tab or Esc
3. **Skip navigation** - provide skip links to main content
4. **All interactive elements** must be keyboard accessible

### Focus Indicators
**Required for all interactive elements:**
- Visible focus ring/outline
- Minimum 2px thickness
- High contrast (meets 3:1 ratio against background)
- Never use `outline: none` without providing alternative

**Tailwind focus utilities:**
```html
<!-- Good: Visible focus state -->
<button class="... focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Click me
</button>

<!-- Bad: No focus indicator -->
<button class="... focus:outline-none">
  Click me
</button>

<!-- Acceptable: Custom focus that's still visible -->
<button class="... focus:outline-none focus:ring-2 focus:ring-blue-500">
  Click me
</button>
```

### Keyboard Interactions by Component

**Buttons:**
- Enter or Space to activate

**Links:**
- Enter to follow

**Dropdowns:**
- Space/Enter to open
- Arrow keys to navigate options
- Esc to close
- Tab to exit

**Modals:**
- Tab cycles through modal elements only
- Esc to close
- Focus returns to trigger element on close

**Tabs:**
- Arrow keys to switch tabs
- Tab moves to tab panel content
- Home/End to jump to first/last tab

**Forms:**
- Tab through fields in logical order
- Arrow keys for radio buttons
- Space to toggle checkboxes
- Enter to submit

### Preline Components
Preline handles most keyboard interactions automatically. Verify:
- All Preline `data-hs-*` attributes are present
- Preline JS is loaded and initialized
- Test with keyboard only (unplug mouse)

## ARIA Labels & Semantics

### When to Use ARIA
**Use ARIA when:**
- Native HTML doesn't provide needed semantics
- Enhancing dynamic/interactive components
- Providing additional context for screen readers

**Don't use ARIA when:**
- Native HTML works (e.g., use `<button>`, not `<div role="button">`)
- It's redundant (e.g., `<button role="button">`)

### Required ARIA Attributes

**Interactive Elements:**
```html
<!-- Buttons with icon only -->
<button aria-label="Close dialog">
  <svg><!-- X icon --></svg>
</button>

<!-- Toggle buttons -->
<button aria-pressed="false" aria-label="Toggle dark mode">
  Dark Mode
</button>

<!-- Expandable sections -->
<button aria-expanded="false" aria-controls="content-1">
  Expand details
</button>
```

**Form Elements:**
```html
<!-- Required fields -->
<label for="email">
  Email <span aria-label="required">*</span>
</label>
<input id="email" type="email" aria-required="true">

<!-- Error states -->
<input 
  id="email" 
  type="email" 
  aria-invalid="true" 
  aria-describedby="email-error">
<p id="email-error">Please enter a valid email</p>

<!-- Helper text -->
<input 
  id="password" 
  type="password" 
  aria-describedby="password-help">
<p id="password-help">Must be at least 8 characters</p>
```

**Dynamic Content:**
```html
<!-- Loading states -->
<div aria-live="polite" aria-busy="true">
  Loading data...
</div>

<!-- Success/error messages -->
<div role="alert" aria-live="assertive">
  Error: Could not save changes
</div>

<!-- Status updates -->
<div aria-live="polite">
  3 items remaining
</div>
```

**Navigation:**
```html
<!-- Main navigation -->
<nav aria-label="Main navigation">
  <!-- nav items -->
</nav>

<!-- Breadcrumbs -->
<nav aria-label="Breadcrumb">
  <ol>...</ol>
</nav>

<!-- Pagination -->
<nav aria-label="Pagination">
  <!-- page links -->
</nav>
```

### ARIA Live Regions
Use `aria-live` for dynamic content updates:

**Polite** (announces when user is idle):
```html
<div aria-live="polite">
  <!-- Non-urgent updates -->
  Cart updated: 3 items
</div>
```

**Assertive** (announces immediately):
```html
<div role="alert" aria-live="assertive">
  <!-- Critical updates -->
  Error: Payment failed
</div>
```

## Semantic HTML

### Use Correct Elements
**Always prefer semantic HTML over generic divs/spans:**

```html
<!-- Good: Semantic HTML -->
<header>
  <nav>
    <ul>
      <li><a href="/">Home</a></li>
    </ul>
  </nav>
</header>

<main>
  <article>
    <h1>Article Title</h1>
    <p>Content...</p>
  </article>
</main>

<footer>
  <p>&copy; 2026 Company</p>
</footer>

<!-- Bad: Divs for everything -->
<div class="header">
  <div class="nav">
    <div class="link"><a href="/">Home</a></div>
  </div>
</div>

<div class="main">
  <div class="article">
    <div class="title">Article Title</div>
    <div class="content">Content...</div>
  </div>
</div>
```

### Heading Hierarchy
**Maintain logical heading order:**
- One `<h1>` per page (page title)
- Don't skip levels (h1 → h2 → h3, not h1 → h3)
- Use headings for structure, not styling

```html
<!-- Good: Logical hierarchy -->
<h1>Page Title</h1>
  <h2>Main Section</h2>
    <h3>Subsection</h3>
    <h3>Another Subsection</h3>
  <h2>Another Main Section</h2>

<!-- Bad: Skipped levels -->
<h1>Page Title</h1>
  <h4>Section</h4> <!-- Skipped h2, h3 -->
```

### Landmark Regions
Use HTML5 landmarks for navigation:
- `<header>` - Site/page header
- `<nav>` - Navigation sections
- `<main>` - Main content (one per page)
- `<aside>` - Complementary content
- `<footer>` - Site/page footer
- `<section>` - Thematic grouping with heading
- `<article>` - Self-contained content

```html
<body>
  <header>
    <nav aria-label="Main">...</nav>
  </header>
  
  <main>
    <article>...</article>
  </main>
  
  <aside>
    <nav aria-label="Related">...</nav>
  </aside>
  
  <footer>...</footer>
</body>
```

## Form Accessibility

### Labels
**Every input must have a label:**

```html
<!-- Good: Explicit label -->
<label for="username">Username</label>
<input id="username" type="text">

<!-- Good: Implicit label -->
<label>
  Username
  <input type="text">
</label>

<!-- Bad: Placeholder as label -->
<input type="text" placeholder="Username">

<!-- Bad: No label -->
<input type="text">
```

### Required Fields
**Indicate required fields:**

```html
<!-- Visual + ARIA + validation -->
<label for="email">
  Email <span class="text-red-600" aria-label="required">*</span>
</label>
<input 
  id="email" 
  type="email" 
  required 
  aria-required="true">
```

### Error Messages
**Associate errors with inputs:**

```html
<label for="email">Email</label>
<input 
  id="email" 
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
  class="border-red-500">
<p id="email-error" class="text-red-600 text-sm mt-1">
  Please enter a valid email address
</p>
```

### Fieldsets & Legends
**Group related inputs:**

```html
<fieldset>
  <legend>Contact Information</legend>
  
  <label for="name">Name</label>
  <input id="name" type="text">
  
  <label for="email">Email</label>
  <input id="email" type="email">
</fieldset>

<!-- Radio button groups -->
<fieldset>
  <legend>Choose a plan</legend>
  
  <label>
    <input type="radio" name="plan" value="basic">
    Basic
  </label>
  
  <label>
    <input type="radio" name="plan" value="pro">
    Pro
  </label>
</fieldset>
```

## Images & Media

### Alt Text
**Every image needs alt text:**

```html
<!-- Informative image -->
<img src="logo.png" alt="Company Name">

<!-- Decorative image -->
<img src="decoration.png" alt="" role="presentation">

<!-- Complex image -->
<img src="chart.png" alt="Bar chart showing sales growth" 
     aria-describedby="chart-description">
<p id="chart-description">
  Sales increased from $10k in January to $50k in December
</p>

<!-- Icon as button -->
<button aria-label="Close">
  <img src="close-icon.svg" alt="" role="presentation">
</button>
```

### Alt Text Guidelines
- **Informative**: Describe the content/function
- **Decorative**: Use empty alt (`alt=""`)
- **Complex**: Use `aria-describedby` for detailed descriptions
- **Icons in buttons**: Label the button, empty alt on icon
- **Avoid**: "Image of...", "Picture of..." - be direct

### Video & Audio
```html
<!-- Video with captions -->
<video controls>
  <source src="video.mp4" type="video/mp4">
  <track kind="captions" src="captions.vtt" srclang="en" label="English">
</video>

<!-- Audio with transcript -->
<audio controls>
  <source src="podcast.mp3" type="audio/mpeg">
</audio>
<a href="transcript.html">Read transcript</a>
```

## Interactive Component Checklist

For each interactive component, verify:

- [ ] **Keyboard accessible** - all functions work with keyboard only
- [ ] **Focus visible** - clear focus indicator on all interactive elements
- [ ] **ARIA labels** - proper labels for screen readers
- [ ] **State communicated** - expanded/collapsed, selected, etc.
- [ ] **Error handling** - errors are associated with fields
- [ ] **Color independent** - info conveyed beyond just color
- [ ] **Contrast meets AA** - all text and UI elements
- [ ] **Logical tab order** - follows visual layout
- [ ] **No keyboard trap** - user can always escape
- [ ] **Loading states** - communicated to screen readers

## Testing Workflow

### Manual Testing
1. **Keyboard only navigation**
   - Unplug mouse, navigate entire page with keyboard
   - Tab through all interactive elements
   - Test all keyboard shortcuts

2. **Screen reader testing**
   - macOS: VoiceOver (Cmd+F5)
   - Windows: NVDA (free) or JAWS
   - Test critical user flows

3. **Zoom testing**
   - Test at 200% zoom (WCAG requirement)
   - No horizontal scrolling
   - No content cut off

4. **Color blindness simulation**
   - Chrome DevTools > Rendering > Emulate vision deficiencies
   - Test all color combinations

### Automated Testing Tools
**Browser Extensions:**
- axe DevTools (Chrome/Firefox)
- WAVE (Chrome/Firefox/Edge)
- Lighthouse (Chrome DevTools)

**Run on:**
- Every page build
- After major component changes
- Before deployment

### Testing Checklist
- [ ] Keyboard navigation tested
- [ ] Screen reader tested on key flows
- [ ] Automated tool scan (0 errors)
- [ ] 200% zoom tested
- [ ] Color contrast verified
- [ ] Color blindness simulated
- [ ] Focus indicators visible
- [ ] ARIA labels validated
- [ ] Semantic HTML structure checked
- [ ] Forms fully accessible

## Common Accessibility Mistakes

1. **Low contrast text** - Test every color combination
2. **Missing focus indicators** - Never remove without alternative
3. **Icon-only buttons without labels** - Always provide aria-label
4. **Color-only information** - Add text/icons/patterns
5. **Skipped heading levels** - Maintain hierarchy
6. **Div soup** - Use semantic HTML elements
7. **Placeholder as label** - Always use actual labels
8. **Unassociated error messages** - Use aria-describedby
9. **Keyboard traps** - Test all modal/dropdown escapes
10. **Missing alt text** - Required on all images

## Resources

### Documentation
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MDN Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM Resources](https://webaim.org/resources/)

### Tools
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [WAVE](https://wave.webaim.org/)
- [Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [Who Can Use](https://whocanuse.com/)

### Testing
- [VoiceOver User Guide](https://support.apple.com/guide/voiceover/welcome/mac)
- [NVDA Download](https://www.nvaccess.org/)
- [Chrome DevTools Accessibility](https://developer.chrome.com/docs/devtools/accessibility/)
