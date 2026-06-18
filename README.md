# IT-RANKS Technology Icons

Highly optimized React icon components for the IT-RANKS Technology design system. Icons are generated from SVG sources, tree-shakeable when imported individually, and typed for autocomplete-friendly usage.

## Requirements

- React 18 or 19
- A bundler that supports ES modules

## Installation

```bash
npm install it-ranks-technology-icons
```

## Usage

### Dynamic icon by name

Use the `Icon` component when the icon name comes from data or configuration:

```tsx
import { Icon } from "it-ranks-technology-icons";

export function Example() {
  return (
    <Icon name="settings-01" width={24} height={24} className="text-gray-900" />
  );
}
```

### Direct component import

Import only the icons you need for the smallest bundle:

```tsx
import { Settings01, ChevronDown } from "it-ranks-technology-icons";

export function Example() {
  return (
    <>
      <Settings01 width={20} height={20} />
      <ChevronDown aria-hidden />
    </>
  );
}
```

### Subpath imports

```tsx
import { Icon } from "it-ranks-technology-icons/Icon";
import type { IconName } from "it-ranks-technology-icons/types";
import { Activity } from "it-ranks-technology-icons/components";
```

## Props

All icon components accept standard SVG props (`width`, `height`, `className`, `aria-*`, and so on). Icons use `currentColor` for fills and strokes, so color is controlled through CSS.

The `Icon` component also accepts:

| Prop          | Type                  | Description                                      |
| ------------- | --------------------- | ------------------------------------------------ |
| `name`        | `IconName`            | Kebab-case icon name, for example `chevron-down` |
| `...svgProps` | `SVGSVGElement` props | Passed through to the rendered icon              |

## Development

```bash
npm install
npm run build
```

Build pipeline:

1. Convert SVGs in `src/svgs` to React components
2. Generate `IconName` union types and `iconMap`
3. Bundle ESM output and TypeScript declarations into `dist/`

## Publishing

```bash
npm run build
npm pack --dry-run
npm login
npm publish
```

`prepublishOnly` runs the full build automatically before publish.

## License

MIT
