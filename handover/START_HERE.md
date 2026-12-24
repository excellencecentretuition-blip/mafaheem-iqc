# Mafaheem Trainer: handover for a new chat

Read this first, then `Mafaheem_Notes.md` (all stages, rules, decisions).

**Done 19 Dec: Stage 18 = Release 1 (📜 Verse sheet + app cleaned for sharing) and Stage 19 = Release 2 (full in-app user guide with browser audio, replaces the picture guide); see the end of `Mafaheem_Notes.md`.** **24 Dec: Stage 20 overall audit, batch A (matching fixes, labels, dimmed joined letters) is done. Batch B (navigation: phone Back, return to the same place) and batch C (day plan from 3 to 90 days, words re-ordered inside each lesson so every day completes at least one verse; `audit/plan.mjs --write` regenerates the verse→words table `vw`) are done too (24 Dec). Open: the unwanted / duplicate parts listed at the end of batch B (for discussion), the matching gaps listed at the end of batch C. Stage 16b–d word hooks (Book 1 222, Book 2 155, Book 3 219) only when Adeel asks.** Built: Form Coach (13), Which meaning here? (14), My weak words (15), pair + rule hooks shown everywhere (16a), 56 hooks for the 18 Dec word sheet report (16a+).

- `Mafaheem_Trainer_source.html` is the readable app. All changes are made here.
- Build the file that goes online: `cd build && node build.mjs ../Mafaheem_Trainer_source.html ../mafaheem-trainer.html` (needs Node and esbuild). Copy the result to `index.html` on the `main` branch (that is what GitHub Pages shows).
- The repo is public on GitHub now (was private); GitHub Pages is not switched on yet.
- Navigation: every new screen must have a key in `navKey()` (NAVIGATION block); new "‹ Back" / close buttons go in the `navWrap` list. Test: `tests/nav.mjs`.
- Day plan: `DAY PLAN` block (`PLAN_ORDER`, `planBuild`, `PL`); after any change to the word list or to `WSV`, run `node audit/plan.mjs Mafaheem_Trainer_source.html --write` (from `handover/`) to refresh the `vw` / `vx` data, then `tests/plan.mjs`.
- `tests/` has the Playwright test files (run with `node <name>.mjs <path to built html>`; the app opens with `#mf-selftest` for tests).
- Rules from the owner: keep replies short; say at the start of each reply which model to use next; warn before token-heavy steps; say when the chat is long; never write any student's name anywhere; the book is always right (the notes are the authority); do a whole stage as one batch and then re-test everything.
- Never put the readable source on the `main` branch (only the scrambled `index.html`).
- Open items: see the end of `Mafaheem_Notes.md` (small-word and pair drills not built; `learning-app.html` link; switching on GitHub Pages for `main`, the repo is public).

Prompt to start a new chat: "Continue the Mafaheem Trainer. Read START_HERE.md and Mafaheem_Notes.md in the `handover` folder of the `handover` branch of the mafaheem-iqc repo, then do: [what you want]."
