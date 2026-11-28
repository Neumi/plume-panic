# plume-panic

Fly an ROV along the seafloor: collect, dodge, go deeper.

**▶ Play in your browser: https://neumi.github.io/plume-panic/**

Runs entirely in the browser (HTML + three.js, WebGL). Nothing to install. High scores are shared worldwide through a free Supabase database (once set up, see below); your stats stay in your browser.

Controls: ← → change lane, ↑ climb, ↓ dive (or swipe on touch screens). P pauses, M mutes, N toggles music.

## Hosting

Served by GitHub Pages from the `main` branch root. To run it locally, serve the folder with any static server, e.g. `python3 -m http.server`, and open http://localhost:8000.

## Global high scores (Supabase)

Until this is set up, high scores stay on each device.

1. Create a free project at [supabase.com](https://supabase.com).
2. In the project: **SQL Editor → New query**, paste all of [`supabase/setup.sql`](supabase/setup.sql), click **Run**.
   It creates the `scores` table: anyone can read and add scores, nobody can change or delete them from the browser, and impossible scores are rejected.
3. **Project Settings → API** (or the **Connect** button): copy the **Project URL** and the **anon / publishable key** into [`js/config.js`](js/config.js). Both are public by design.
4. Commit and push; GitHub Pages picks it up in a minute or two.

To remove a fake score: Supabase → **Table Editor → scores**, select the row, delete.
If the free project gets paused after a week without visits, click **Restore** in the Supabase dashboard; meanwhile the game shows the local scores.
