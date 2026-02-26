import '../styles/main.css';
import 'preline';

// Dark Mode Toggle Script
(function () {
	const toggle = document.getElementById('dark-mode-toggle');
	const html = document.documentElement;

	// Check saved preference or system setting
	if (
		localStorage.theme === 'dark' ||
		(!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
	) {
		html.classList.add('dark');
		if (toggle) toggle.setAttribute('aria-pressed', 'true');
	} else {
		html.classList.remove('dark');
		if (toggle) toggle.setAttribute('aria-pressed', 'false');
	}

	// Toggle handler
	// Note: We use capturing or check availability because this script might run before DOM is fully ready if in head,
	// but type="module" defers it. However, the toggle button might be inside a partial not yet loaded?
	// Vite injects partials at build time, so DOM will be ready.
	// For dev (plugin-html-inject), it also injects.
	// So standard DOMContentLoaded is safest.
	window.addEventListener('load', () => {
		const toggleBtn = document.getElementById('dark-mode-toggle');
		if (toggleBtn) {
			toggleBtn.addEventListener('click', function () {
				html.classList.toggle('dark');
				const isDark = html.classList.contains('dark');
				localStorage.theme = isDark ? 'dark' : 'light';
				toggleBtn.setAttribute('aria-pressed', String(isDark));
			});
		}
	});
})();
