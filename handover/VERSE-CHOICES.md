# Which meaning does the book use in the verse? (analysis of 12 Dec 2026, chat 17)

Adeel's question (from the Form Coach, B1L05V01 فَقَالَ): the word list gives several meanings (e.g. فَ = "Then – so"), the verse uses one. Is there a pattern, so the app can teach it?

**Method.** All 343 verses (`vdata`) checked against the 298 multi-meaning word rows (792 words). A verse use is found by letters (harakat ignored, same prefix/suffix lists as `WSV`). Only Book 1 verses have word-by-word tables; for Books 2 and 3 the chosen meaning was read from the verse English. Numbers are therefore approximate (±2) and every rule below still needs a spot check before it is taught as fact. Nothing was changed in the app.

## What the data shows

**1. The book is steady inside a lesson (the strongest finding).** For words used with different meanings in different verses, two verses of the SAME lesson agree in 213 of 281 pairs (76%); any two verses of the whole book agree about half the time. Example: أَنْزَلَ is "sent down" in L9 (10 of 10) and L12 (7 of 8), "revealed" in L28 (3 of 3) and L24, 25, 26, 29; only L11 is mixed. So for many words the choice follows the lesson the verse sits in, not the grammar.

**2. Rules that hold (use in the drill, with the exceptions named):**
- **لَا + verb = "not / do not / don't"** (33 of 33 clear cases, plain لَا; 42 counting وَلَا and فَلَا). **لَا + noun = "no"** (15 of 16; exception B2L15V09 "don't have a protector"). **وَلَا + noun = "nor / not / neither"**.
- **ما:** after a preposition or a verb (بِمَا، لِمَا، خُذُوا مَا، لَهُ مَا فِي) = "that which"; at the start of a clause (وَمَا، فَمَا، first word) followed by كَانَ / a verb / هُوَ / لَكُمْ مِنْ = "not" (about 18 of 28; the rest are "and that which is between them" lists and the questions); question (مَا أَدْرَاكَ مَا، فَمَا جَزَاءُ) = "what". Needs care: وَمَا is the confusing one.
- **ذٰلِكَ:** فِي ذٰلِكَ = "in this" (6 of 6); بَعْدَ / دُونَ ذٰلِكَ = "after / besides that"; at the start "This (is)…" (most) but "That is because…" for ذٰلِكَ بِأَنَّ in B2L15V09 and B3L28V04 (B3L22V07-08 print "This is in relation to"); كَذٰلِكَ is "like that" in B1L09V07, B3L29V08 but "like this" in B3L26V12, V16.
- **فَ (so / then):**
  - فَ + command (or "do not") = **"so"** in 14 of 16 (exceptions: B1L03V06 and B2L16V02 "then").
  - Two actions one after the other in a story: **"then"** in Books 2-3 (5 of 5: B2L20V05 فَكَذَّبُوهُ "then they denied him", B3L27V02, V04, V06, B3L28V09); the result of that is **"so"**: in the same verse B2L20V05 فَأَخَذَهُمُ "so the punishment seized them". Book 1 prints "so" even for sequence (2 of 2: B1L05V01 فَقَالَ "so he said", B1L05V06).
  - فَ at the head of a nominal sentence (فَلِلَّهِ، فَتَعَالَى، فَاللَّهُ، فَالَّذِينَ) = "so".
  - **No rule:** فَ answering an "if / whoever / those who" clause: "then" 16, "so" 7 (plus فَإِنْ, فَلْ, فَقَدْ habits), and it follows the lesson, not the Arabic. Proof: the same verse is "so those are the Transgressors" in B2L12V06 and "then they themselves are transgressors" in B3L28V05. B3L25 (so) vs B3L21, 22, 26:02, 28, 30, 31 (then).
  - فَإِنْ = "so if" (B2L16) or "then if" (B3L28V06); فَقَدْ = "so certainly" (B1) or "then certainly" (B3L26, B3L28); فَلْ (command-lam) "then … should" (B3L22V10, B3L23V04, B3L26V07) but "So upon Allah … should" in B3L22V01.
  - In the app, "so" and "then" are in `VSTOP` (ignored words), so a wrong choice costs nothing in the app's score; the drill is for fidelity to the book / judges.

**3. No reliable rule (learn per verse or per lesson):** مَنْ (whoever / he who / who: does not follow "conditional with فَ" cleanly), اِنْ (if / not), إِلَّا (except / but), إِلَى (to / towards: "to" in B2L17 and with repent/return, "towards" for النُّور، صِرَاط، مَغْفِرَة and after وَ with a dropped "sent" in B3L26V13, B3L29V13, but mixed), present verbs "does / will do" (about 2 in 3 verses use the plain present; "will" shows with conditions, "Day" and سَ / لَنْ but not reliably), "made / appointed" (جَعَلَ), "Fire / Hellfire", "Heaven / Sky / Garden".

## Proposed build (not built)
1. **Choice drill:** a verse with the word highlighted, the word-list meanings as 2-4 chips, he picks (or types), then the verse's own English with the choice in bold + "Rule" (one of the rules above) or "This lesson's habit" (lesson fingerprint) or "Just this verse".
2. **Rule cards** for the reliable rules (لَا, ما, ذٰلِكَ, فَ) with the exceptions listed and a few real verses each.
3. **Lesson habit cards:** per lesson, the habits (e.g. L9 "sent down", L28 "revealed", L21-22 "then" after if/who).
4. Coach step: in the "In the verses" step show a one-line chip under a word that has several meanings.

Before building: spot-check the rules (especially ما and فَ counts) against the printed book pages; Adeel to confirm the lesson habits against his book.


## BUILT (chat 17, 13 Dec 2026) – see Stage 14 in Mafaheem_Notes.md
The drill, rule cards, lesson habits and the Coach chip are built as "🧭 Which meaning here?". The numbers in the app are counted live from the 223 drill items, so they are the exact ones (this note's earlier figures were first counts).
