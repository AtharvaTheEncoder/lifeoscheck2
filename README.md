# LifeOS

LifeOS is a responsive personal workspace built with React, strict TypeScript, Vite, Tailwind CSS, Lucide React and Framer Motion. Phase 1 includes the dashboard, navigation, section search, a local profile panel and twelve module destinations.

## Development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to type-check and produce `dist/`. Run `npm run preview` to serve that build locally. Netlify reads the build command and publish directory from `netlify.toml`. The fallback rule in `public/_redirects` supports bookmarks and refreshes on individual routes. For manual Netlify deployment, upload the built dist directory.

## Structure

| Location              | Responsibility                                                               |
| --------------------- | ---------------------------------------------------------------------------- |
| src/app/navigation.ts | Section titles, paths, icons, groups, descriptions and quick-access ordering |
| src/app/App.tsx       | Shared shell, routes, overlay state, keyboard shortcut and navigation focus  |
| src/components        | Sidebar, accessible native dialog, search and reusable section icons         |
| src/modules           | Dashboard and section page implementations                                   |
| src/styles/tokens.css | Base surfaces, typography, spacing and theme variables                       |
| src/styles/shell.css  | Component styles, responsive layouts and reduced-motion overrides            |
| public                | Bundled artwork, brand mark and static-host routing rule                     |

## Extending the workspace

Add a section to the navigation configuration to create its route, searchable entry and sidebar link. Add its path to quickPaths if it belongs on the dashboard. Implement a module under src/modules when its behavior is ready and mount it at that section’s route. Keep module-specific forms and state inside that module.

## Repository data

Edit the top-level `data/` directory in GitHub. Once Netlify is connected to the repository with automatic builds on the production branch, committing a JSON edit triggers a rebuild. Refresh the app after the deploy succeeds. The build validates JSON syntax and publishes the files under the same paths in `dist/data/`. Anyone with access to the deployed site can read those files.

| Path | Contents |
| --- | --- |
| `data/profile.json` | Display name and workspace label used by the shell |
| `data/dailylog/YYYY/mmm.json` | Daily log entries keyed by ISO date |
| `data/habittracker/habits.json` | Habit definitions |
| `data/habittracker/YYYY/mmm.json` | Habit completions by date |
| `data/journal/YYYY/mmm.json` | Journal entries by date |
| `data/{tasks,health,wealth,archive}/YYYY/mmm.json` | Separate monthly records for each section |
| `data/academic.json`, `data/planning.json`, `data/rulebook.json` | Courses, planning items and rule categories |

January through December 2026 start empty. For a new year, create its four-digit folder and add monthly files as needed. Use lowercase three-letter months, for example `data/dailylog/2027/jan.json`. A January daily log file can contain:

```json
{
  "2026-01-01": {
    "mood": "",
    "sleep": "",
    "focusedTime": "",
    "summary": "",
    "journal": ""
  }
}
```

Dashboard and Life Analytics can derive their summaries from the section files. Future modules should read only the files they need, reuse the current shared shell and theme tokens, and keep personal records in the repository. The profile already reads its JSON file. Tracking pages are placeholders for future updates.

## Interaction

The sidebar collapses on desktop and becomes a modal drawer at widths of 900px and below. Search sections with Ctrl+K or Command+K. Tab navigates controls, Enter follows links and Escape dismisses dialogs. Navigation moves focus to the new page. All artwork is bundled locally.

## Appearance

Settings → Appearance switches between dark and light themes. Dark is the initial theme. The selected mode is stored under `lifeos.theme` in this browser and applied before the first paint. Both modes share the same navigation and layout. The display and body fonts ship with the app.
