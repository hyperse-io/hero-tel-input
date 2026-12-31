---
'@hyperse/hero-tel-input': patch
---

Upgrade `@heroui/react` to `3.2.9`, align React/Tailwind peer dependencies, and
export `HeroTelInputClassNames` for consumers and API docs.

Migrate the country selector to HeroUI's native `Autocomplete` composition,
remove the deprecated `dialog` / `dialogContent` / `modal` / `overlay` class
names, and improve the mobile picker with larger touch targets, viewport-aware
sizing, and mobile search keyboard hints.
