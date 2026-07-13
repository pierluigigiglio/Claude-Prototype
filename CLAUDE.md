# Beroe Bilaterals — prototype conventions

Pixel-perfect interactive prototype built from Figma (Figma Dev Mode MCP).
Stack: **React + Vite + Tailwind CSS v4** (config lives in the `@theme` block in
`src/index.css` — there is no `tailwind.config.js`).

## Screen layout — ALWAYS use `AppShell` for signed-in screens

Every signed-in screen (Home, Dashboard, and any new ones) must be wrapped in
`src/components/AppShell.jsx`. Do **not** re-create the outer panel / sidebar /
background markup by hand — use the shell so all screens stay consistent.

`AppShell` renders: gray page background → white rounded panel → left `Sidebar`
→ the background-photo card **inset with a white band (padding) around it** and
its own rounded corners. Screen content goes inside as children, on top of the
background card.

```jsx
import AppShell from './AppShell.jsx'

export default function MyScreen({ onNavigate }) {
  return (
    <AppShell active="my-screen" onNavigate={onNavigate} showLogout>
      <div className="relative mx-auto flex min-h-full max-w-[1440px] flex-col px-8 pt-8 pb-6">
        {/* screen content */}
      </div>
    </AppShell>
  )
}
```

- `active` — which sidebar item is highlighted.
- `onNavigate(screen)` — sidebar navigation callback (wired through `App.jsx`).
- `showLogout` — show the red logout item at the bottom of the sidebar.
- Wrap content in a `relative mx-auto flex min-h-full max-w-[...] flex-col`
  container so it fills and centers on the background card.

The **Login** screen is deliberately different (full-bleed background, centered
auth card, no sidebar) and does not use `AppShell`.

## Assets

The background photo and logo are **baked into the repo** and imported through
Vite, so the prototype is fully standalone (no dependency on Figma being open):

- `src/assets/background.jpg` → re-exported by `src/assets/background.js` as `BG_IMAGE`.
- `src/assets/logo.png` → imported by `src/components/Logo.jsx`.

When pulling a **new** image from Figma Dev Mode, its `http://localhost:3845/assets/...`
URL only resolves while Figma is open, and the hash goes stale between sessions.
To bake a new asset in: select the node in Figma, call `get_design_context` on it
to re-register the asset, `curl` the fresh URL into `src/assets/`, downscale with
`sips` (backgrounds → JPEG ~2600px; logos/transparent → PNG ~512px), then import
the local file. Downloading is a file write, so confirm with the user first.

## Verify changes

- `npm run build` must compile clean.
- Dev server: `npm run dev` (port 5173). Visually diff screens against the Figma
  frames before considering a change done.
