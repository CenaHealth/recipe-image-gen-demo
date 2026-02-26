# Component Standards & Organization

## Demo Page Structure

### Section Hierarchy
```html
<body>
  <nav id="main-nav">
    <!-- Jump links to sections -->
  </nav>
  
  <main>
    <!-- Tokens Section -->
    <section id="design-tokens">
      <div id="colors">...</div>
      <div id="typography">...</div>
      <div id="spacing">...</div>
    </section>
    
    <!-- Component Sections -->
    <section id="buttons">...</section>
    <section id="forms">...</section>
    <section id="navigation">...</section>
    <section id="feedback">...</section>
    <section id="data-display">...</section>
    <section id="overlays">...</section>
  </main>
</body>
```

### Section Naming Conventions
Use kebab-case for all IDs:

**Design Tokens:**
- `#design-tokens` - Parent container
- `#colors` - Color palette display
- `#typography` - Font samples and scales
- `#spacing` - Spacing scale visualization
- `#borders` - Border radius and width samples

**Component Categories:**
- `#buttons` - All button variants
- `#forms` - Inputs, selects, checkboxes, radio buttons, textareas
- `#navigation` - Navbars, breadcrumbs, tabs, pagination
- `#feedback` - Alerts, toasts, progress bars, badges
- `#data-display` - Tables, lists, cards, stats
- `#overlays` - Modals, dropdowns, popovers, tooltips

### Component Sub-sections
Within each section, group variants:

```html
<section id="buttons">
  <h2>Buttons</h2>
  
  <div class="component-group">
    <h3>Solid Buttons</h3>
    <!-- Primary, secondary, etc. -->
  </div>
  
  <div class="component-group">
    <h3>Outline Buttons</h3>
    <!-- Variants -->
  </div>
  
  <div class="component-group">
    <h3>Button States</h3>
    <!-- Hover, active, disabled, loading -->
  </div>
  
  <div class="component-group">
    <h3>Button Sizes</h3>
    <!-- xs, sm, base, lg, xl -->
  </div>
</section>
```

## Component Variant Naming

### State Modifiers
Use Preline's built-in state classes:
- `:hover` - Hover state
- `:active` - Active/pressed state
- `:focus` - Focus state
- `:disabled` - Disabled state
- `aria-*` - ARIA states

**Example:**
```html
<!-- Good: Using standard states -->
<button class="py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50">
  Submit
</button>

<!-- Bad: Custom state classes -->
<button class="btn btn-primary btn-hover-dark btn-disabled">
  Submit
</button>
```

### Size Variants
Standard sizes (from smallest to largest):
- `xs` - Extra small
- `sm` - Small
- `md` or base - Medium (default, often no modifier)
- `lg` - Large
- `xl` - Extra large

Apply consistently:
```html
<button class="py-1 px-2 text-xs">XS Button</button>
<button class="py-2 px-3 text-sm">SM Button</button>
<button class="py-2.5 px-4 text-base">Base Button</button>
<button class="py-3 px-6 text-lg">LG Button</button>
<button class="py-3.5 px-7 text-xl">XL Button</button>
```

### Color/Style Variants
Use semantic naming aligned with theme:
- `primary` - Main brand color
- `secondary` - Supporting brand color
- `success` - Positive actions
- `warning` - Caution actions
- `error`/`danger` - Destructive actions
- `info` - Informational
- `neutral`/`gray` - Neutral actions

**Example:**
```html
<button class="bg-primary-600 text-white">Primary</button>
<button class="bg-success-600 text-white">Success</button>
<button class="bg-error-600 text-white">Error</button>
```

## Custom Classes (Use Sparingly)

### When to Add Custom Classes
Only add custom classes for:
1. Layout helpers specific to demo page
2. Component grouping containers
3. Visual documentation needs

**Allowed custom classes:**
```css
/* Demo page layout helpers */
.component-group { /* Container for variant groups */ }
.component-demo { /* Individual component showcase */ }
.color-swatch { /* Color token display */ }
.type-sample { /* Typography sample */ }
.spacing-demo { /* Spacing visualization */ }
```

### Naming Convention for Custom Classes
- Use kebab-case
- Prefix with purpose: `demo-`, `layout-`, `doc-`
- Be descriptive and specific

**Examples:**
```css
/* Good */
.demo-section-header { }
.layout-grid-3col { }
.doc-code-sample { }

/* Bad */
.header { }  /* Too generic */
.blue-box { }  /* Describes style, not purpose */
.thing { }  /* Not descriptive */
```

## Component Documentation

### Inline Documentation Format
Add comments above each component group:

```html
<!-- Buttons: Solid Primary -->
<!-- Usage: Main CTAs, form submissions -->
<button class="py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
  Primary Button
</button>

<!-- Buttons: Outline Secondary -->
<!-- Usage: Secondary actions, cancel buttons -->
<button class="py-3 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
  Secondary Button
</button>
```

### State Documentation
Show all interactive states:

```html
<div class="component-group">
  <h3>Button States</h3>
  
  <!-- Default state -->
  <button class="...">Default</button>
  
  <!-- Hover state (show with note) -->
  <button class="... hover:bg-blue-700">Hover State</button>
  <span class="text-sm text-gray-500">↑ Hover to see</span>
  
  <!-- Active state -->
  <button class="... active:bg-blue-800">Active</button>
  
  <!-- Disabled state -->
  <button class="... opacity-50 cursor-not-allowed" disabled>Disabled</button>
  
  <!-- Loading state -->
  <button class="..." disabled>
    <svg class="animate-spin h-5 w-5 mr-2">...</svg>
    Loading...
  </button>
</div>
```

## Preline Component Integration

### Preserve Preline Structure
**Critical:** Do NOT modify Preline component markup structure.

```html
<!-- Good: Exact Preline markup preserved -->
<div class="hs-dropdown relative inline-flex">
  <button id="hs-dropdown-default" type="button" class="...">
    Actions
  </button>
  <div class="hs-dropdown-menu ...">
    <!-- Menu items -->
  </div>
</div>

<!-- Bad: Modified structure -->
<div class="my-dropdown">
  <button class="...">Actions</button>
  <div class="menu">
    <!-- Menu items -->
  </div>
</div>
```

### Required Data Attributes
Never remove Preline's `data-*` attributes:

**Essential attributes:**
- `data-hs-*` - Preline component identifiers
- `id` - Referenced by Preline JS
- `aria-*` - Accessibility attributes
- `role` - ARIA roles

```html
<!-- Good: All attributes preserved -->
<button 
  type="button"
  id="hs-dropdown-toggle"
  data-hs-dropdown-toggle
  aria-expanded="false"
  class="...">
  Dropdown
</button>

<!-- Bad: Missing data attributes -->
<button class="...">
  Dropdown
</button>
```

### Customization Points
You CAN customize:
- Tailwind utility classes (colors, spacing, sizing)
- Text content
- Icons (if structure allows)

You CANNOT change:
- HTML structure (div → span, etc.)
- Data attributes
- Component nesting hierarchy
- Event handler attributes

## Component States Display

### Required States to Show
For each interactive component, display:

1. **Default** - Resting state
2. **Hover** - Mouse hover (with note to interact)
3. **Focus** - Keyboard focus (show focus ring)
4. **Active** - Pressed/clicked state
5. **Disabled** - Non-interactive state
6. **Loading** - Processing state (if applicable)
7. **Error** - Validation error (for forms)
8. **Success** - Validation success (for forms)

### State Display Pattern
```html
<div class="component-group">
  <h3>Input States</h3>
  
  <div class="space-y-4">
    <div>
      <label class="block text-sm mb-2">Default</label>
      <input type="text" class="..." placeholder="Enter text">
    </div>
    
    <div>
      <label class="block text-sm mb-2">Focus (click to see)</label>
      <input type="text" class="... focus:ring-2 focus:ring-blue-500" placeholder="Click me">
    </div>
    
    <div>
      <label class="block text-sm mb-2">Error</label>
      <input type="text" class="... border-red-500" value="invalid@">
      <p class="text-sm text-red-600 mt-1">Invalid email address</p>
    </div>
    
    <div>
      <label class="block text-sm mb-2">Success</label>
      <input type="text" class="... border-green-500" value="valid@example.com">
      <p class="text-sm text-green-600 mt-1">Email is valid</p>
    </div>
    
    <div>
      <label class="block text-sm mb-2">Disabled</label>
      <input type="text" class="... opacity-50 cursor-not-allowed" disabled placeholder="Disabled">
    </div>
  </div>
</div>
```

## Responsive Behavior Documentation

### Breakpoint Display
Show how components adapt at different breakpoints:

```html
<div class="component-group">
  <h3>Responsive Button Group</h3>
  <p class="text-sm text-gray-600 mb-4">
    Stacks vertically on mobile, horizontal on tablet+
  </p>
  
  <div class="flex flex-col sm:flex-row gap-2">
    <button class="...">Action 1</button>
    <button class="...">Action 2</button>
    <button class="...">Action 3</button>
  </div>
</div>
```

### Breakpoint Reference
Document Tailwind's default breakpoints in demo:

```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

## Organization Best Practices

### Logical Grouping
Group by function, not by visual similarity:

```html
<!-- Good: Grouped by function -->
<section id="forms">
  <div class="component-group">
    <h3>Text Inputs</h3>
    <!-- All text input variants -->
  </div>
  
  <div class="component-group">
    <h3>Selection Controls</h3>
    <!-- Checkboxes, radios, toggles together -->
  </div>
</section>

<!-- Bad: Grouped by appearance -->
<section id="forms">
  <div class="component-group">
    <h3>Blue Components</h3>
    <!-- Mixed types, same color -->
  </div>
</section>
```

### Display Density
Balance visual clarity with completeness:
- **High density**: Token displays (colors, fonts)
- **Medium density**: Buttons, badges, small components
- **Low density**: Complex components (forms, modals)

Add whitespace between groups:
```html
<section id="buttons" class="space-y-8">
  <div class="component-group">...</div>
  <div class="component-group">...</div>
</section>
```

## Common Mistakes to Avoid

1. **Modifying Preline markup** - Always copy exactly
2. **Removing data attributes** - Breaks functionality
3. **Inconsistent naming** - Use established conventions
4. **Missing states** - Show all interactive states
5. **Generic custom classes** - Be specific and purposeful
6. **Poor grouping** - Organize by function, not looks
7. **No documentation** - Add usage comments
8. **Skipping responsive display** - Show breakpoint behavior

## Validation Checklist

Before committing component code:
- [ ] Preline markup structure preserved exactly
- [ ] All `data-*` and `aria-*` attributes intact
- [ ] All interactive states displayed
- [ ] Components grouped logically by function
- [ ] Consistent naming conventions used
- [ ] Custom classes follow naming rules
- [ ] Usage comments added where helpful
- [ ] Responsive behavior demonstrated
- [ ] Section IDs follow hierarchy
- [ ] No generic or ambiguous names
