# jamesgerhard.com

## Architecture

- Use Astro static output for Cloudflare Pages. Build with `npm run build`, publish `dist/` with the Node version in `.node-version`, and use `npm run dev` for local preview.
- Use vanilla CSS and keep all browser TypeScript under 100 lines. Avoid React, Framer Motion, and UI component libraries.
- Keep project content in `src/content/projects/*.md`. Use the collection for homepage cards, dialog content, and static pages. Store replaceable hero artwork in `public/images/hero/` and project covers in `public/images/projects/`.
- Serve canonical project pages at `/projects/[slug]` with unique title, description, and Open Graph metadata. Generate a sitemap with `@astrojs/sitemap`. Keep `socialImage` frontmatter in sync when replacing a cover.
- Use standard anchors for project cards. Enhance ordinary homepage clicks with native dialogs and the History API. Closing a dialog returns to the homepage URL. Direct visits and modified clicks use the static page. Reserve `#work` for section navigation.

## Design system

- Canvas `#0B0C10`, elevated surfaces `#11131A`, borders and traces `#23283D`, and vias and hover borders `#3B426E`.
- Primary text `#F3F4F6`, muted copy `#9CA3AF`, and secondary metadata `#6B7280`. Use Google Fonts Inter for display and body with `-0.025em` heading tracking, and JetBrains Mono for metadata and controls.
- Skip the traditional top navigation. Use a 42/58 split hero up to 1440px wide, with a sticky intro rail and a dense three-column asymmetric mosaic. Stack on narrow screens.
- Put 4:3 cards in a responsive four-column schematic frame with chamfered traces and hollow vias. Keep traces decorative and non-interactive. Use full-bleed covers, a bottom scrim, and monospace indices.
- Use a native dialog up to 740px wide with a dim, blurred backdrop. Share the case study layout with the standalone page. Use a 16:9 cover, date, role and location, external links, and rendered Markdown.
- Keep keyboard focus visible, honor reduced motion, and use native browser navigation semantics.
