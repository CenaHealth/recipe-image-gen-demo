# Angular Integration Guide

This guide shows how to integrate the Haven Tailwind Theme (Tailwind CSS v4 + Preline UI) into your Angular application.

## Quick Start Checklist

- [ ] Install dependencies: `npm install preline @tailwindcss/forms`
- [ ] Add Preline script to `angular.json`
- [ ] Add type definitions for Preline
- [ ] Copy theme token files to your project
- [ ] Update `src/styles.css` with imports
- [ ] Add component reinitialization code to `app.component.ts`

## Prerequisites

Your Angular project needs Tailwind CSS installed first. If you haven't set this up yet, follow the [official Tailwind + Angular guide](https://tailwindcss.com/docs/guides/angular).

## 1. Install Dependencies

```bash
npm install preline @tailwindcss/forms
```

## 2. Configure Scripts

Add Preline's JavaScript to `angular.json` to enable interactive components (modals, dropdowns, etc.):

```json
"projects": {
  "your-app-name": {
    "architect": {
      "build": {
        "options": {
          "scripts": [
            "node_modules/preline/dist/index.js"
          ]
        }
      }
    }
  }
}
```

## 3. Add Type Definitions

Create or update `src/global.d.ts`:

```typescript
import type { IStaticMethods } from 'preline/dist';

declare global {
	interface Window {
		HSStaticMethods: IStaticMethods;
	}
}
export {};
```

## 4. Add Theme Files

Copy the `styles/tokens` directory from this theme to your project's `src/styles/` folder.

Your structure should look like:

```
src/
  styles/
    tokens/
      colors.css
      typography.css
      spacing.css
```

## 5. Update Global Styles

Update `src/styles.css` (or `styles.scss`):

```css
@import 'tailwindcss';
@import '../node_modules/preline/preline.css';

/* Haven Theme Tokens */
@import './styles/tokens/colors.css';
@import './styles/tokens/typography.css';
@import './styles/tokens/spacing.css';

/* Custom Theme Styles */
@import './styles/haven.css';
```

## 6. Add Component Reinitialization

Update `app.component.ts` to ensure Preline components work correctly during navigation:

```typescript
import { Component, OnInit } from '@angular/core';
import { Router, Event, NavigationEnd } from '@angular/router';
import { IStaticMethods } from 'preline/preline';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
	constructor(private router: Router) {}

	ngOnInit() {
		this.router.events.subscribe((event: Event) => {
			if (event instanceof NavigationEnd) {
				setTimeout(() => {
					if (window.HSStaticMethods) {
						window.HSStaticMethods.autoInit();
					}
				}, 100);
			}
		});
	}
}
```

## Migrating from Clarity Design

### Running Alongside Clarity

Preline and Clarity work fine together during migration. Tailwind's CSS reset may affect some global styles, but this rarely causes issues in practice.

If you notice style conflicts, they're typically isolated to specific components and easy to fix on a case-by-case basis.

### Replacing Clarity Components

To replace Clarity components:

1. Map Clarity color variables (`--clr-primary`) to Haven tokens (`--color-primary`)
2. Replace Clarity components (`<clr-modal>`) with Preline equivalents (see `partials/section-overlays.html` for examples)

## Reference Links

- [Preline UI Angular Guide](https://preline.co/docs/frameworks-angular.html)
- [Tailwind CSS Angular Guide](https://tailwindcss.com/docs/guides/angular)
