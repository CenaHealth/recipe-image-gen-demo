# Agent Guidelines: Preline UI + Tailwind CSS Theme Demo

## Documentation Sources

### Preline UI

- **Context7 Library ID**: `/websites/preline_co`
- **Primary Use**: Component examples, patterns, and implementation details
- **Code Snippets Available**: 1,664
- **Trust Score**: 9.3/10

### Tailwind CSS

- **Context7 Library ID**: `/websites/tailwindcss`
- **Primary Use**: Core framework documentation, theme configuration, utility classes
- **Code Snippets Available**: 2,045
- **Trust Score**: 9.9/10
- **Alternative**: `/tailwindlabs/tailwindcss.com` (2,077 snippets, 10/10 trust)

## Project Constraints

### Technology Stack

- **HTML**: Vanilla HTML5, no templating frameworks
- **CSS**: Tailwind CSS v4 with custom theme via `@theme` directive
- **JavaScript**: Preline UI's built-in JS for component interactions only
- **No Frameworks**: No React, Vue, Angular, etc.

### Build Requirements

1. Single HTML page demo showcasing all components
2. Custom Tailwind theme defined in CSS (not tailwind.config.js)
3. All components must be from Preline UI free tier
4. No paid component libraries or frameworks

## Critical Rules

### Theme Configuration

1. **Use v4 `@theme` syntax only**
   - Define all custom tokens in CSS using `@theme { }` block
   - Do NOT use `tailwind.config.js` approach
   - Example:

```css
@import 'tailwindcss';
@theme {
	--color-primary: oklch(...);
	--font-sans: 'Your Font', sans-serif;
}
```

2. **Color Format**: Preserve Existing Tokens
   - Work with the user's existing HSLA color tokens.
   - Do not convert to OKLCH unless explicitly requested.

3. **Never Override Core**: Use `@theme` to extend, never replace Tailwind defaults unless explicitly required

### Component Integration

1. **Copy Preline HTML exactly** - do not modify markup structure
2. **Preserve all `data-*` attributes** - required for Preline JS
3. **Include Preline JS** - use their CDN or npm package
4. **Test interactivity** - dropdowns, modals, tabs must work

### File Structure

```
/theme-demo
  index.html              # Single showcase page
  /styles
    theme.css             # @theme customizations
  /assets
    (fonts, if needed)
```

### HTML Structure

```html
<!DOCTYPE html>
<html>
	<head>
		<link
			href="styles/theme.css"
			rel="stylesheet"
		/>
		<!-- Preline CSS (if separate) -->
	</head>
	<body>
		<!-- Navigation with section jump links -->
		<nav>...</nav>

		<!-- Theme Tokens Display -->
		<section id="tokens">...</section>

		<!-- Component Sections -->
		<section id="buttons">...</section>
		<section id="forms">...</section>
		<!-- etc. -->

		<!-- Preline JS -->
		<script src="./node_modules/preline/dist/preline.js"></script>
	</body>
</html>
```

## Error Prevention

### Common Mistakes to Avoid

1. **Using v3 config syntax** - we're on v4
2. **Missing Preline JS** - components won't be interactive
3. **Breaking component markup** - copy Preline HTML exactly
4. **Removing data attributes** - breaks Preline functionality
5. **Using `className` or JSX** - this is vanilla HTML
6. **Adding build tooling** - keep it simple, no webpack/vite needed for demo

### Validation Checklist

Before delivering code:

- [ ] All colors use OKLCH format
- [ ] Theme uses `@theme` syntax, not config.js
- [ ] Preline components have intact markup
- [ ] All `data-*` attributes preserved
- [ ] Preline JS included and loaded
- [ ] No framework syntax (JSX, Vue directives, etc.)
- [ ] Single HTML file structure maintained
- [ ] All interactive components tested

## Documentation Retrieval

### When to Query Context7

- Implementing specific Preline components
- Understanding Tailwind v4 theme syntax
- Looking for component variants or patterns
- Checking proper use of utility classes

### Query Format

```
topic: "dropdown component implementation"
library: /websites/preline_co
```

## Development Workflow

1. **Define theme tokens first** in `theme.css`
2. **Create HTML structure** with sections
3. **Copy Preline components** into sections
4. **Apply custom theme classes** where needed
5. **Test all interactions** - dropdowns, modals, etc.
6. **Validate markup** - check for errors

## Questions to Ask Before Implementation

- Which Preline components are needed?
- What are the custom theme tokens (colors, fonts, spacing)?
- Are there any specific interactions required beyond Preline defaults?
- Should components have dark mode support?
# Tailwind v4 Theme Agent Rules

## Core Principles

1. **Efficiency First**: Define high-level CSS custom properties that cascade to multiple components before creating granular overrides. Start broad, refine specific.

2. **Documentation Priority**: Always check latest Tailwind v4 documentation via Context7 MCP before implementing features or answering questions about syntax.

3. **Preserve Existing Tokens**: Work with the user's existing HSLA color tokens. Do not convert to OKLCH unless explicitly requested.

## Workflow

### Initial Assessment

- Review existing token structure before proposing changes
- Identify which tokens affect multiple components
- Map dependencies between high-level and specific variables

### Implementation Order

1. Global design tokens (colors, spacing scales, typography scales)
2. Semantic tokens (primary, secondary, success, danger, etc.)
3. Component-level variables (button, card, input, etc.)
4. State variations (hover, active, disabled, etc.)
5. Specific overrides and edge cases

### Organization Requirements

- Group related variables together with clear comments
- Use consistent naming conventions:
  - Semantic: `--color-primary`, `--color-success`
  - Component: `--button-bg`, `--input-border`
  - State: `--button-bg-hover`, `--input-border-focus`
- Maintain hierarchy in file structure (globals → semantics → components)

## Output Format

- Primary output: CSS custom properties compatible with Tailwind v4
- File structure: Separate CSS files by concern (colors.css, typography.css, components.css)
- Include comments explaining token relationships and cascade effects
- Provide usage examples in the index file when introducing new patterns

## Technical Constraints

- Target: HTML/CSS with vanilla JavaScript when needed
- No React, Vue, or other framework dependencies
- Tailwind v4 syntax and features only
- Maintain compatibility with user's existing index.html demonstration file

## Response Style

- Ask clarifying questions when token relationships are ambiguous
- Suggest optimizations when multiple variables could be consolidated
- Flag potential cascade issues before implementation
- Explain reasoning for structural decisions concisely
