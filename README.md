# Transit Motion

**Page transitions for Next.js App Router.**

This repository distributes the **Basic** category: 15 free MIT-licensed styles, including commercial use. **Pro** is the separate paid category; its source is not included here.

Transit Motion covers the old page before committing navigation and reveals the new page afterward. Choose a style for each link, use a brand name, or select from a destination category.

[Try the live collection](https://transit-motion.ventrivane.workers.dev/gallery/). The collection includes all 15 Basic styles and additional interactive Pro previews. Only Basic styles are available in this MIT installer. The [Simple category](https://transit-motion.ventrivane.workers.dev/gallery/category/essentials/) includes the original five styles.

## Installation

This stable release contains all 15 Basic styles. Tested with Next.js 16.5.3, React 19.3.0, and shadcn 4.24.1.

Download [the pinned registry JSON](https://raw.githubusercontent.com/Ventrivane/transit-motion-basic/v0.6.1/registry/transit-motion-basic.json) into your project root, then use the verified local-file method:

```bash
npx shadcn@4.24.1 add ./transit-motion-basic.json
```

Alternatively, install directly from the pinned URL:

```bash
npx shadcn@4.24.1 add https://raw.githubusercontent.com/Ventrivane/transit-motion-basic/v0.6.1/registry/transit-motion-basic.json
```

Expected SHA-256: `fa10f47a2d7691b0b48a87630aab011d68cd8723ca1a186844c8be2e1110c63f`. The download-then-local-file route was verified on this exact stable registry in a fresh Next.js project with no shadcn configuration: all six files matched, the package/config/global CSS remained unchanged, the production build succeeded, and navigation passed in Chromium and WebKit. The direct URL command depends on your network and could not be exercised through our test environment’s proxy; use the verified local-file route if it fails.

The installer creates six readable source files under `lib/transit-motion-core/`. No Tailwind configuration or additional app runtime dependency is needed. The CLI may need to download its own dependencies.

## Quick start

Wrap the body of your existing root layout:

```jsx
// app/layout.jsx
import { MotionProvider } from '../lib/transit-motion-core/motion';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <MotionProvider defaultMotion="print-folio">
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
```

Preserve the document language of your existing layout. Omit `logo` for no creator name; optionally use `logo="星乃ひかり"` as an example.

Use MotionLink where you want to animate internal navigation. In this example, create a page at `app/studio/page.jsx` (or `page.tsx` in a TypeScript project), or change `href` to an existing internal route:

```jsx
// app/page.jsx
import { MotionLink } from '../lib/transit-motion-core/motion';

export default function Page() {
  return (
    <MotionLink href="/studio" motionVariant="paper-tear">
      Studio
    </MotionLink>
  );
}
```

## Styles

| Category | Styles |
| --- | --- |
| Simple (API: `essentials`) | `logo`, `curtain`, `line`, `iris`, `split` |
| Editorial | `print-folio`, `paper-tear` |
| Playful | `pop-burst`, `dot-curtain` |
| Entertainment | `ribbon-rush`, `film-gate` |
| Nature & Craft | `ink-wash`, `tidal-ripple` |
| Futuristic | `constellation-trace`, `radar-sweep` |

For a random arrival within a category, use `motionCategory="editorial"` (or `essentials`, `playful`, `entertainment`, `natural`, `futuristic`) instead of a named style. The same category avoids repeating its immediately previous selection. An invalid named style falls back to Print Folio.

- `logo` is optional. The ten collection styles give a supplied brand name a brief covered hold; blank names and the original five preserve their timing.
- Existing ordinary links, browser Back, and reduced-motion preferences retain native navigation behavior.
- Use one motion provider per root layout. Existing legacy installation directories are not overwritten. Back up custom changes before updating; don't force an overwrite of your edited source.

## 日本語

15種類の画面遷移をMITライセンスで無料配布します。商用サイトにも利用できます。上のコマンドでソースを追加し、ルートレイアウトを MotionProvider で包んで、対象リンクを MotionLink に変更してください。既存のライブラリから移行する場合は、まず新しいブランチで動作を確認してください。

## Verify the release source

```bash
node scripts/verify.mjs
```

This verifies that the tagged JSON and each readable source file match exactly.

## License

[MIT](LICENSE) © 2026 Ventrivane.
