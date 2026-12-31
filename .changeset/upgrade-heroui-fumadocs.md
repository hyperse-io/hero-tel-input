---
'@hyperse/hero-tel-input': patch
'@hyperse/hero-tel-input-website': patch
---

Upgrade `@heroui/react` to `3.2.9`, align React/Tailwind peer dependencies, and
export `HeroTelInputClassNames` for consumers and API docs.

Migrate the country selector to HeroUI's native `Autocomplete` composition,
remove the deprecated `dialog` / `dialogContent` / `modal` / `overlay` class
names, and improve the mobile picker with larger touch targets, viewport-aware
sizing, and mobile search keyboard hints.

Migrate the documentation website from Nextra to Fumadocs (MDX 16 Macro API)
with static search and generated API type tables, and refresh the CI workflows to
Node 26 with official GitHub Pages deployment and Changesets v3.
