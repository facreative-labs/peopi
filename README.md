# Peopi

Public website for [Peopi](https://peopi.com), an AI usability testing tool in development. Built with Next.js App Router, React and TypeScript.

The illustrated demo replays a fictional checkout in the browser. All three paths are scripted. This site does not run remote browsers, contact an AI service or collect form submissions.

## Local development

Use Node.js 22.22 or later and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables or service credentials are required.

## Checks

```sh
npm run lint
npm run typecheck
npm run build
npm test
```

Build first. The tests cover the replay controls and check the generated pages, internal links, sample report, sitemap and social preview.

## Vercel

Import the repository with the Next.js preset. Use the repository root and default build and output settings. Connect the domain in the Vercel project after reviewing the deployment.

Early access links open an email draft to hello@peopi.com. Make sure that mailbox or alias receives mail before launch. The site has no waitlist database. Pricing and the release date are planned values.

## Content

- `app/page.tsx` contains the proposed plans.
- `components/demo.tsx` and `lib/replay.ts` drive the interactive demo.
- `lib/example.ts` holds the shared persona stories, report evidence and contact address.
- `components/characters.tsx` and `components/tote.tsx` contain the original SVG illustrations.
- `app/about`, `app/privacy` and `app/terms` contain the informational pages.

DM Sans is served locally under the [SIL Open Font License](public/DM-Sans-LICENSE.txt). Icons come from [Lucide](https://lucide.dev/license).
