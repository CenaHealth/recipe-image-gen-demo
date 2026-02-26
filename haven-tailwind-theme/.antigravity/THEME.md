# Tailwind v4 Theme Agent Rules

## Core Principles

1. **Efficiency First**: Define high-level CSS custom properties that cascade to multiple components before creating granular overrides. Start broad, refine specific.

2. **Documentation Priority**: Always check latest Tailwind v4 documentation via Context7 MCP before implementing features or answering questions about syntax.

3. **Preserve Existing Tokens**: Work with the user's existing HSLA color tokens. Do not convert to OKLCH unless explicitly requested.

## Resources

- **Tailwind CSS Documentation**: `Context7 Library ID: /websites/tailwindcss`
- **Preline UI Documentation**: `Context7 Library ID: /websites/preline_co`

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
- **Single HTML page demo**: All components and styles should work within a single index.html file to showcase the theme.

## Response Style

- Ask clarifying questions when token relationships are ambiguous
- Suggest optimizations when multiple variables could be consolidated
- Flag potential cascade issues before implementation
- Explain reasoning for structural decisions concisely
