# HireMe! — GitHub Pages

Static landing page for **HireMe!**, based on the Home page of
[HireMe-Frontend](https://github.com/HireMeOrganisation/HireMe-Frontend). It
also features **HireMe! Mobile**, the dedicated iOS and Android app
([source](https://github.com/HireMeOrganisation/HireMe-Mobile)).

It is plain HTML, CSS and JavaScript with no build step, framework or runtime
dependency. All assets are local (logo, showcase images and Roboto fonts).

## Files

| File                     | Purpose                                                                        |
| ------------------------ | ------------------------------------------------------------------------------ |
| `index.html`             | Page structure with English fallback content, including the mobile app section |
| `styles.css`             | Light/dark theme, responsive layout, CSS phone mockup, local Roboto fonts      |
| `script.js`              | Theme toggle, language switcher, interpolation and organization link rendering |
| `i18n.js`                | English, German and Polish Home copy synced from the frontend locales          |
| `assets/`                | Logo, favicon, showcase screenshots and Roboto font files (`OFL.txt`)          |
| `LICENSE`                | AGPL-3.0-only license text for this site                                       |
| `THIRD-PARTY-NOTICES.md` | Roboto and Material icon license notices                                       |
| `.nojekyll`              | Tells GitHub Pages to serve the files without Jekyll processing                |

## Preview locally

Open `index.html` directly, or serve the directory:

```bash
python3 -m http.server 8080
# http://localhost:8080/
```

## Behavior

- **Languages:** English, German and Polish (from the frontend `home.ts`
  translations). The saved choice in `localStorage["hireme.language"]` wins,
  then the browser language, then `DEFAULT_LANGUAGE` in `script.js` (English).
  Shared keys such as `home.mobile.*`, `home.source.mobile.*` and
  `home.license.summary` use the same strings as the frontend `home.ts`, so the
  website and web app stay in sync.
- **Theme:** Light and dark palettes match `src/themes.ts` in the frontend.
  The choice is saved under `localStorage["mui-mode"]`; without a saved choice
  the page follows `prefers-color-scheme`.
- **App link:** `Get started` points to `https://hireme.anims.club/login`.
  Update that `href` value in `index.html` if the hosted app moves.
- **Mobile app:** The secondary hero CTA ("Open mobile app") and the dedicated
  mobile section link to the hosted PWA at
  `https://mobile.hireme.anims.club`. The "View mobile source on GitHub" link
  and the third repository card point to
  [HireMe-Mobile](https://github.com/HireMeOrganisation/HireMe-Mobile). The
  section includes the install hint (no app store; open in Safari or Chrome and
  add it to the Home Screen; enter the server URL on first launch) and three
  highlights: Quick Capture, the full workflow and the installable PWA. Update
  the hosted URL in `index.html` and in this file if the app moves.
- **Accessibility:** Sticky header, keyboard-operable language menu, focus
  styles, skip link, localized labels/alt text and reduced-motion support.

## Publishing on GitHub Pages

Commit and push these files to `master`, then in the repository settings open
**Pages** and deploy from the `master` branch root. Since the repository lives
under `HireMeOrganisation` and is named `hireme.github.io`, GitHub serves it as
a project page (`https://hiremeorganisation.github.io/hireme.github.io/`) by
default. To serve it at `https://hireme.github.io/`, configure that as a custom
domain in Pages and add a `CNAME` file containing `hireme.github.io`.
