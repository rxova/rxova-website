/// <reference types="astro/client" />

// Not referencing `@astrojs/starlight/locals`: it imports `virtual:starlight/*` modules that
// only exist in an Astro build, so plain `tsc` fails. Route data is narrowed structurally instead.

// Set by the `ThemeProvider.astro` of Starlight before 0.43, called by ThemeSelect.astro. Absent since.
declare global {
  interface StarlightThemeProvider {
    updatePickers(theme?: string): void;
  }
  var StarlightThemeProvider: StarlightThemeProvider | undefined;
}

export {};
