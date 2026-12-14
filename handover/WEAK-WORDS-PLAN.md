# Stage 15 plan – "🔗 My weak words" section in the Trainer (agreed 14 Dec 2026)

**Source:** analysis of the 14 Dec Word sheet (round 1), Recheck and Mistakes sheet: 209 weak words = 178 not yet + 24 Recheck slips + 7 right only later. Of the 85 with typed text: ~40 verb-form slips, ~16 look-alikes, ~15 "right idea, not the book's word", ~14 no link. The 124 untyped ones Adeel did not know at all, so they go to hooks (140 hook words in total).
The revision page already exists as a chat artifact: `weak-words/weak_words_page.html`. All its content is in `weak-words/weak_words_data.json`:
- `R` 5 form rules (`n` name, `how`, `ex` = [arabic, what he wrote, book meaning])
- `A` the "all" by lesson note
- `P` 19 pairs: [his word, the clue, meaning, the twin, the twin's clue, twin meaning, note]
- `B` 15 book-word fixes: [arabic, what he wrote, book meaning]
- `H` 140 hooks: {id, b (book), ar, m (book meaning), r (root), t ('r' root link / 's' sound trick), l (link), p (picture)}
(`hooks.py` + `build.py` + `tpl.html` rebuild the page.)

## What to build (one batch, then re-test everything)
1. **Where:** Learn tab card "🔗 My weak words" (near the Study guide / Word sheet). Own view, 4 tabs the same as the page: Form rules · Pairs · Book word · Hooks.
2. **Practice mode (same as the page):** cards with the answers hidden; tap to show. Hooks have "Tick when learned" and a filter (Book 1/2/3, not ticked only, search).
3. **Test mode (per tab and "Test all, mixed"):**
   - Form rules: show the verb; 3 choices = book meaning, what he wrote, and one other form of the same verb. After answering, show the rule line.
   - Pairs: show one word of the pair; choose between the two meanings (both words get asked, in random order).
   - Book word: typed, strict `judgeTyped` (same as the Word sheet; his own accepted answers count).
   - Hooks: typed, strict `judgeTyped`; after answering, show root, link, picture and book meaning. ✗ = the card comes back later in the same test and loses its tick.
   - The end of a test shows the score, the misses, and "Again with my misses".
   - Typed answers also feed normal word progress (`record`, qt `type`), like the Word sheet.
4. **Report:** "Save report" → `mafaheem_weak_words_DATE.csv`: one row per item: part, item id or Arabic, book meaning, practice ticks, tests asked, right, wrong, everything typed or chosen, last result. Also add the test events to the Mistakes sheet as "Weak words – <part>".
5. **State:** `S.ww = { k: {ticks}, c: {part: [right, asked]}, log: [last 3000] }` with `cleanWw` (own key list, start-up safe, as in `cleanFd` / `cleanMc`), included in Save backup / Restore / Reset.
6. **Rules:** Arabic exactly as in the data; the book is always right; no student names; light + dark, 360 px; new test file `tests/weak.mjs`; re-run coach, choice, guide3, sheet2.
7. **Release:** build (`cd build && node build.mjs ../Mafaheem_Trainer_source.html ../mafaheem-trainer.html`), copy it to `index.html` on `main`, update `Mafaheem_Notes.md` (Stage 15) and `START_HERE.md`, push both branches.
