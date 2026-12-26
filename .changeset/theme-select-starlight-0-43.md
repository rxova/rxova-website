---
"@rxova/astro-ui": patch
---

Support Starlight 0.43, which removed `StarlightThemeProvider.updatePickers()`: `ThemeSelect` threw when a page was restored from the back/forward cache and left the picker on the old theme. Starlight before 0.43 keeps working.
