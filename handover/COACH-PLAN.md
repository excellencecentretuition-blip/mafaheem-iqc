# Form Coach – build plan (agreed 12 Dec 2026, exam soon, 2 days to master forms)

Adeel's request (his words, summarised): a "Next → Next" coach inside the Mafaheem Trainer that teaches ONE thing at a time:
explanation with the pattern highlighted (fa' / 'ayn / lam with their vowels, e.g. فَعِلَ "fa with fatha, 'ayn with kasra, lam with fatha = He did, simple past"),
then words from the books (and their verse), with **I know** and the answer buttons side by side for easy clicking;
**✓ I was right** / **✗ I was wrong**; on wrong he types what he thought (saved for the report) and the rule is shown again with the clue highlighted;
he can skip a form once confident; after 2 forms, mixed items from earlier forms are slipped in without saying so; everything goes into a report Claude can analyse.

## Where
Learn tab, first card: **🎯 Form coach** (above the study guide card). View `V.coach`, state `S.coach` (sanitised in `cleanState` with its OWN key lists – never reference later `const`s there; see Stage 12 warning).

## Screen flow (one thing per screen, big "Next" at the bottom, thumb reach)
1. **Unit list** – 9 units in order (below), each with: status (not started / learning / ✓ confident / skipped), accuracy, "Start" / "Continue", "Skip (I'm confident)". Units unlock in order but any unit can be opened. A "Mixed test" button appears after 2 units are confident.
2. **Teach screens** (2–4 per unit, Next → Next): the pattern word huge, letters coloured – root letters **ف blue, ع green, ل orange**, added letters (prefix/ending/extra) **red** – and under each letter a small chip with its vowel name ("fatha", "kasra", "damma", "sukun", "long ā"…). One plain sentence what it means. Then 2–3 real book words in the same colours with their book meaning.
3. **Practice item** (8 per unit to start):
   - Top: unit name small, progress dots.
   - The Arabic word large, no colours yet. Small "📜 Verse" button (book's verse via `WSV.find`, Arabic first, English hidden) – viewing it is fine, it is just marked in the log.
   - Bottom bar (fixed, side by side): **I know** (reveals). After reveal the bar becomes **✓ I was right** | **✗ I was wrong** (same place, same size).
   - Reveal shows: book meaning, the word in pattern colours, a one-line "why" (e.g. "kasra on ع is still past – short past verbs start with a fatha on ف"), and the clue highlights from `w.verb.readings[0].hl`.
   - **✗ I was wrong** → a box "What did I think?" (text, optional, Enter = save) + "Show me the rule again" card (the unit's teach screen for that clue, with THIS word coloured) → Next.
4. **Unit end**: score, the words missed (again button). ≥ 7/8 twice in a row → suggest "Mark confident"; he decides. Confident units still feed the mixed items.
5. **Mixed items**: from the 3rd unit on, 1 in every 4 items is taken silently from an earlier unit; if he gets it wrong, the rule shown is that earlier unit's rule (with the unit name).
6. **Mixed test** (after 2 confident units): 15 items across all confident units, same buttons; misses show their unit's rule.

## Units (order = his weakest first where they build on each other)
Each unit: teach text (Claude wrote it below – use it as is), and how to pick its words from the data.

1. **Past – He, and the three vowels**
   Teach: فَعَلَ is only the model word: ف = 1st root letter, ع = 2nd, ل = 3rd. A short past verb has a **fatha on ف** and a fatha on ل; the vowel on **ع can be fatha, kasra or damma**: كَفَرَ (fatha), عَمِلَ · عَلِمَ (kasra), كَبُرَ (damma) – all "(He) …ed", simple past. Nothing added = He.
   Words: verb reading tense past, form plain, person he, token without prefix (3 root letters only, or + hamza/weak).
2. **Past – who did it (the endings)**
   Teach: the ending tells who: فَعَلَ He · فَعَلَتْ She/it · فَعَلْتَ You · فَعَلْتُمْ You all · فَعَلْتُ I · فَعَلْنَا We · فَعَلُوا They. Watch: ـَتْ (she) vs ـْتَ (you) – كُنْتَ = You were (he wrote "she was").
   Words: past plain, any person ≠ he.
3. **Present / future – the front letter**
   Teach: يَفْعَلُ – the front letter tells who: يَـ He · تَـ You / She · أَ I · نَـ We; يَـ…ونَ They · تَـ…ونَ You all. One form = present AND future ("does / will do"); the book often gives both. Only "will" in the book: يَأْتِي، يَجْمَعُ، يُدْخِلُ، تَجِدُ، تُرْجَعُونَ، يُحْشَرُونَ؛ only "shall": يَنْفَعُ، تُجْزَى، نَجْعَلُ.
   Words: present plain (not passive).
4. **Command or past "they"? (ـُوا)**
   Teach: Step 1 – look at the START: short verb with a fatha on ف = past (عَمِلُوا They did, كَفَرُوا); extra اِ / اُ + sukun, or a damma on the first letter = command (اِعْمَلُوا، اُذْكُرُوا، قُولُوا، خُذُوا). Step 2 – only for longer verbs (start with اِ / أَ / آ): the letter before the last root letter – i-sound = command (آمِنُوا، اِتَّبِعُوا، اَقِيمُوا), a-sound = past (آمَنُوا، اِتَّبَعُوا، اَقَامُوا). One person command has no ending (قُلْ، سَبِّحْ). Trap: a damma at the start can also be a past passive (اُوتُوا, أُنْزِلَ) – there the 2nd letter has a vowel, not sukun.
   Words: command readings + past "they" readings, mixed half/half; twin pairs from `FD_FAM` together.
5. **The small word in front: لَمْ · لَنْ · لَا · لْ / لِـ**
   Teach: لَمْ + verb = did not (past!) · لَنْ = will not / never · لَا تَـ…(وا) = You (all) do not …! · لَا يَـ… = does not · وَلْ / فَلْ = must / let him · لِـ = so that. Pair: لَمْ يَحْكُمْ did not judge vs وَلْيَحْكُمْ must judge.
   Words: forms lam, lan, forbid, neg, lam_amr.
6. **Passive – was done / be done**
   Teach: past passive = damma on the first letter + kasra before the last (فُعِلَ): أُنْزِلَ، كُتِبَ، اُوتُوا. Present passive = يُـ/تُـ + fatha before the last (يُفْعَلُ): يُطَاعُ، يُشْرَكَ، تُجْزَى. Pair: يُشْرِكُونَ (kasra, they ascribe) vs يُشْرَكَ (fatha, be ascribed).
   Words: form passive.
7. **Longer verbs – making someone do it (أَفْعَلَ / يُفْعِلُ) and the اِفْتَعَلَ / اِسْتَفْعَلَ / تَفَعَّلَ family**
   Teach: أَفْعَلَ / يُفْعِلُ = makes someone do it: دَخَلَ enter → يُدْخِلُ admits; ضَلَّ went astray → يُضِلُّ leads astray. The family card: أَتَى came · يَأْتِي will come · آتَى gave · يُؤْتِي gives · آتُوا give! · أُوتُوا were given. اِفْتَعَلَ (اِتَّبَعَ followed, اِتَّخَذَ took), اِسْتَفْعَلَ (اِسْتَكْبَرَ acted arrogantly, اِسْتَغْفِرْ ask forgiveness), تَفَعَّلَ (تَوَكَّلْ put trust).
   Words: verbs whose token has a prefix-hamza أ/آ with sukun pattern or يُـ + kasra, or اِسْتَ / اِتَّ / تَـ…َّ – use the roots field; include the `FD_FAM` families.
8. **Nouns made from verbs**
   Teach: فَاعِل doer (كَافِر Disbeliever, صَادِق), مُفْعِل doer of a longer verb (مُؤْمِن، مُشْرِك، مُصْلِح Reformer), مَفْعُول done to (مَعْرُوف), أَفْعَل most/-est (اَتْقَى Most God wary, اَكْرَم Noblest); ـُونَ / ـِينَ on these = "‑ers / ones", never "they …". Nouns he turned into verbs: بَشَر, حَرَام, حَلَال, عَمَل, صِدْق.
   Words: type noun, pattern مُـ… or فَاعِل or أَفْعَل, plus plural -ūn/-īn nouns.
9. **The book's exact words: They / They all, twins, look-alikes**
   Teach: lessons 1–5 They · 6–20 They all (except قَالُوا، خَسِرُوا، اِتَّقَوْا) · 21–32 They (except يَكْذِبُونَ); verses follow their own translation. Twins (اَجْر Reward / جَزَاء Requital, نَار / جَهَنَّم, مَوْلَى / أَوْلِيَاء …) and look-alikes (تَعْمَلُونَ / تَعْلَمُونَ, بَعْث / بَعْض, زَاد / زَادَ …) – see the study guide sections 2, 9, 10.
   Words: all "They" verbs + the twin and look-alike ids.

Within a unit, take his weak words first: no first-try ✓ in `S.ws`, or wrong in the coach log, then the rest.

## Pattern colouring (the فَعَلَ view)
For a word, map its root letters (`w.roots[0]`, letters separated by spaces; normalise أ إ آ ء ؤ ئ → one hamza class, ى→ي) onto the token's letters, in order, after skipping the prefix highlighted in `hl` (role prefix). Colour root letters ف/ع/ل, everything else red. Show the "model" line: the same word with the root letters replaced by ف ع ل (e.g. عَمِلُوا → فَعِلُوا, يَعْلَمُونَ → يَفْعَلُونَ). **Only show the model line when the mapping is certain** (3 root letters found once each, in order, none of them و / ي / ا / doubled); otherwise show the colours that are certain and no model line. Never guess. Test every one of the 290 verbs: list the ones without a model line and spot-check 30 with a model line by eye (screenshots).

## Data (S.coach)
`{ u: { [unit]: { st: 'new'|'learn'|'conf'|'skip', ok, n, streak } }, log: [{ t, id, unit, mixed (bool), k: 'right'|'wrong', x: what I thought, verse (bool) }] (last 5,000), pos: { unit, i, ids } }`.
Report: "Save coach report" (CSV: date_time, unit, mixed, item_id, book, lesson, arabic, book_meaning, verdict, what_I_thought, verse_seen) + coach rows in the mistakes sheet ("Form coach – unit N").

## UX rules
One idea per screen; big Arabic; buttons in a fixed bottom bar, side by side, ≥ 48 px tall, same place every time (I know → then ✓ / ✗ in the same spot); colours legend small under the word; light + dark; 360 px wide with no sideways scroll; no blocking dialogs.

## Tests
`tests/coach.mjs`: teach → practice → wrong with text → rule shown → log saved; skip; mixed items appear from unit 3; mixed test unlock after 2 confident; report CSV; cleanState repair (junk coach); reload keeps place; no console errors; light + dark.

## Extra ideas from Claude (Adeel said yes: "add your idea in this too") – build these in the same batch
A. **Misses come back soon (spacing inside a session):** a word marked ✗ returns 3 items later and again ~10 items later; it counts as learned only after 2 rights in a row. The unit ends only when its misses are cleared.
B. **Third button "≈ Close, not the book's words":** next to ✓ and ✗ after reveal (same bar, 3 equal buttons). Counts as not right, logged as `k: 'close'`, and the reveal shows the book's exact wording big with the differing words highlighted against what he types (optional box). Reason: 523 of his round-1 answers were self-marked "I know", and his typed errors show synonyms (oppression / Injustice, limits / Bounds) – self-marking is too kind on wording.
C. **Name the form before the meaning (verbs only, on by default, can be switched off):** before "I know", one quick tap row of 3–4 chips ("Past · They", "Command · You all", …, same generator as Form detective `fdOptions`). Wrong chip → the clue letters flash and the one-line rule shows; then he continues to the meaning. Logged separately (`form_ok`), so the report shows form errors vs meaning errors.
D. **Verse step at the end of each unit:** 3 short pieces of the books' verses containing that unit's words (`WSV.find`), the word highlighted; he says the meaning of the highlighted word in that verse → reveal the verse's own English (the highlighted part bold) → ✓ / ≈ / ✗. This bridges words to verses (verse wording may differ from the word list, e.g. "they" not "they all", "those who" after الَّذِينَ).
E. **Exam check (typed, strict):** 20 mixed words from confident units + 2 verses, typed answers marked by `judgeTyped` (no "I know"), shows % at the end; meant once a day from Day 2. Results in the coach log (`k: 'exam_ok' / 'exam_bad'`).
F. **"My traps" sheet for the exam morning:** auto-built from his ✗ / ≈ answers (coach + Word sheet + Recheck): the 30 words he missed most, grouped by unit, each with the book meaning and the one-line rule; printable (same print CSS as the study guide).

## MOST IMPORTANT (Adeel, 12 Dec 21:22): ONE continuous stream – no switching between parts
He does not want to move between the guide, Form detective, Word sheet and Recheck himself. Build the coach as **one stream**:
- The Learn tab (and the Today tab) shows ONE big button: **▶ Continue my study** (with "Step N of M · about X min left today"). It opens the stream exactly where he stopped.
- The stream runs the whole plan in order by itself, one screen at a time, only Next / I know / ✓ / ≈ / ✗:
  for each unit 1→9: teach screens → practice (with A–C) → verse step (D) → then that unit's **Word sheet not-yet words** (from `S.ws`, typed, strict, the same I know flow) → next unit.
  Built into the stream: from unit 3 the mixed items; after unit 4 and after unit 9 a short **Recheck** block of ~40 of his first-try ✓ words (`S.wr` / `wsFirstIds`); the **Exam check** (E) appears by itself once a day from Day 2; the **My traps** sheet (F) is offered at the end.
- Short "break" screens every ~25 minutes ("Good – 25 minutes done. Take 5 minutes."), and a "That's today's plan" screen when the day's part is done; he can always continue.
- Results from the stream also update the Word sheet, Recheck and the normal word progress, so the separate parts stay correct if he ever opens them; but he never needs to.
- The other parts (study guide, Form detective, Word sheet, Recheck) stay in the app, just lower on the Learn tab.
