# Mafaheem Trainer: handover for a new chat

Read this first, then `Mafaheem_Notes.md` (all stages, rules, decisions).

**Form Coach built (Stage 13). "🧭 Which meaning here?" built (Stage 14, 13 Dec). Next: whatever Adeel asks after using them (he will share the coach report).**

- `Mafaheem_Trainer_source.html` is the readable app. All changes are made here.
- Build the file that goes online: `cd build && node build.mjs ../Mafaheem_Trainer_source.html ../mafaheem-trainer.html` (needs Node and esbuild). Copy the result to `index.html` on the `main` branch (that is what GitHub Pages shows).
- `tests/` has the Playwright test files (run with `node <name>.mjs <path to built html>`; the app opens with `#mf-selftest` for tests).
- Rules from the owner: keep replies short; say at the start of each reply which model to use next; warn before token-heavy steps; say when the chat is long; never write any student's name anywhere; the book is always right (the notes are the authority); do a whole stage as one batch and then re-test everything.
- Never put the readable source on the `main` branch (only the scrambled `index.html`).
- Open items: see the end of `Mafaheem_Notes.md` (small-word and pair drills not built; `learning-app.html` link; making the repo public for GitHub Pages).

Prompt to start a new chat: "Continue the Mafaheem Trainer. Read START_HERE.md and Mafaheem_Notes.md in the `handover` folder of the `handover` branch of the mafaheem-iqc repo, then do: [what you want]."
