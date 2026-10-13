# CLAUDE.md — tbilisioffroad.ge (Buggyland website #2)

> Guide for coding chats opened in this folder. The vault's own `CLAUDE.md` (two folders up) also loads: who Matex is and how he likes to work.

## What this is
One of two marketing websites for **Buggyland Tbilisi** (CMG Group). Live: **https://tbilisioffroad.ge**. Forest green & gold design, multilingual. The other site is `../atvgeorgia-ge` (atvgeorgia.ge). Main business site: buggy.ge.
- Plan, ideas and log: `../Buggyland Websites.md`
- GitHub: github.com/matekaca007/buggyland-website-2

## Tech
- **Next.js 14** (App Router) + React 18 + TypeScript + Tailwind + framer-motion + lucide-react
- **Static export** (`output: "export"`): `npm run build` creates the `out/` folder
- Hosted on **Hostinger**: upload the contents of `out/` (earlier deploys used `hostinger-build.zip`)
- Images come from the Zyro CDN (assets.zyrosite.com), `images.unoptimized: true`

## Deploy (Hostinger)
⚠️ Hostinger's file manager: **Extract always needs a folder name** and **dragging folders flattens them**. What works (same as atvgeorgia.ge, 2026-10-13):
1. `npx tsc --noEmit`, then `npm run build` creates `out/` (this site has only one folder: `_next`)
2. Zip the *contents* of `out/_next` into `fix-_next.zip`
3. Hostinger → File Manager → `public_html` of tbilisioffroad.ge. Delete the old files (keep `.htaccess` / Google verification files if any)
4. Drag in the loose files from `out/`: `404.html`, `index.html`, `index.txt`, `robots.txt`, `sitemap.xml`
5. Upload `fix-_next.zip` → Extract → folder name `_next` (Overwrite ticked). Delete the zip from the server
   - Do this while **in `public_html` itself**: don't open the `_next` folder first. *Type* `_next` in the name box; the file manager puts the files into `public_html/_next`. (Extracting from inside `_next` made an extra `_next/fix-_next` copy on 2026-10-13.)
6. Open https://tbilisioffroad.ge, Ctrl+F5. Claude can check every live file against `out/`

## Where things are
- `src/app/`: `layout.tsx` (SEO metadata), `page.tsx`, `sitemap.ts`, `robots.ts`
- `src/components/sections/`: page sections · `src/components/ui/`: small building blocks
- `src/data/`: texts and content · `public/`: images and icons

## Known issues
- ✅ Fixed 2026-10-13: sitemap, robots and metadata use **tbilisioffroad.ge** with an own title (different from atvgeorgia.ge).
- The app's preview launcher fails on this PC. Workaround: run `node node_modules/next/dist/bin/next dev -p 3002` and open http://localhost:3002.

## Working rules
- Run `npm run dev` to preview (or ask Claude to "start the site")
- Test phone widths (375 / 360 / 320px)
- Prices and rules must match the bots and the CRM (see `../Buggyland Bots.md`)
- After changes: commit to git with a clear message
- Explain changes simply: Matex is not a professional developer
