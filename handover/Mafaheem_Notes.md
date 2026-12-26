# Mafaheem_Notes.md

Notes for the Mafaheem e Qur'an learning app (International Qur'an Competition "Mafaheem").

**App rules (from Adeel)**
1. The book is always correct.
2. Nothing beyond the books.
3. No logins, simple app, excellent UI/UX.
4. A word that appears in two lessons/books stays in ONE book, with both meanings.

**Books**
- Book 1: vocabulary, Lessons 1–10. Section below (read in chat 2).
- Book 2: vocabulary, Lessons 11–20. Section below (read in chat 3).
- Book 3: vocabulary, Lessons 21–32. Section below (read in chat 4).
- Book 4: "Language of the Qur'an" (grammar). Section below.
- Apps: Combined 3-Books app + Verb Coach. "The apps" section below (read in chat 5).
- Judging criteria (competition marking). Section below (read in chat 5).
- Trainer plan (agreed in chat 5). Section below – start here for the next build.
- Stage 1 result (chat 6): data fixed and tagged. Section below, right after the Trainer plan.
- Stage 2 result (chat 7): trainer built. Section below, right after the Stage 1 result.
- Stage 3 step 1 (chat 8): verse data checked. Step 2 (chat 9): verse feature built, Level 1. Step 3 (chat 10): Level 2. Step 4 (chat 11): Level 3 + return from a word card. All at the end of this file.

---

## Book 1 – Mafaheem e Qur'an (vocabulary, Lessons 1–10)

**Source file:** `001_Mafaheem_e_Quran_Book_1_WF_Final.pdf`. 141 PDF pages. Translated by Sheikh Ali Hemani and Sheikh Salman Bhojani. Same Ma'aref × World Federation edition as Book 4.

**How it was checked**
- I read all the text with a text tool. English extracts well; Arabic is badly garbled (missing letters, e.g. رحمن → "رْحن").
- **All 10 word lists were checked against page images.** The Arabic below is copied from the images.
- Exercise and verse pages: only the English was used. Their Arabic and the verse reference numbers (digits come out scrambled) were **not** image-checked. Do that before building the verse feature (about 60 pages, many tokens, so ask first).
- Page numbers are **PDF page numbers**.

### Front matter (pp. 1–8)
- p. 3 collaboration note, p. 4 free for circulation / imaaref.com / Teammaaref@gmail.com.
- pp. 5–7 Introduction: hadith "The best of those amongst you are the ones who learn the Qur'an and then teach it to others."
  - Course running 5+ years, 3000+ participants aged 7–73.
  - "understand almost **68%** of the Holy Qur'an" (see Questions).
  - Table: total words 77,797 (with repetition) / 7000 (without); words repeated more than 10 times 63,548 / 1000; 82% / 16%. Total ayat 6236.
  - Text: about 78,000 words, "less than 2,000" unique; course teaches 1,000+ words (750 common); ≈61,000 of 78,000; close to 60% of unique words and 78% of total words.
  - 32 lessons (word list + exercise + translation of verses). 16 lessons ≈ 50,000 (65%), 32 ≈ 61,000 (78%). One lesson per week.
- p. 8 Method: 1) memorize the word list, 2) practise the exercise, 3) translate the verses, 4) next chapter.

### Lesson list

| # | Title (as in book) | Word list | Exercise | Verse answers | Words |
|---|---|---|---|---|---|
| 1 | Allah's Signs | 9–11 | 12–16 | 17–21 | 33 |
| 2 | Allah's Attributes (1) | 22–24 | 25–29 | 30–34 | 28 |
| 3 | Attributes of Allah (swt) (2) | 35–37 | 38–42 | 43–47 | 24 |
| 4 | Worship of Allah | 48–49 | 50–53 | 54–58 | 17 |
| 5 | Prophethood | 59–61 | 62–67 | 68–75 | 26 |
| 6 | Prophet Ibrahim (AS) | 76–78 | 79–83 | 84–89 | 32 |
| 7 | Prophet Musa (AS) | 90–92 | 93–97 | 98–102 | 25 |
| 8 | Prophet (SAWS) of Islam | 103–104 | 105–109 | 110–115 | 23 |
| 9 | Revelation of Qur'an | 116–118 | 119–123 | 124–129 | 25 |
| 10 | Attributes of Qur'an (1) | 130–131 | 132–136 | 137–141 | 19 |
| | **Total** | | | | **252 rows** |

"Words" = rows in the word list. Some rows hold 2–4 forms (e.g. أَبِي – أَب – أَبَا – أَبُو).

**Every lesson has the same exercise pattern:**
- 1A: 5 Arabic words → pick English (A/B). 1B: 5 English → pick Arabic (A/B).
- 2: 5–7 short Qur'anic phrases → pick the correct translation (A/B).
- 3: 9–11 short phrases to translate. 4: 4–5 fill-in-the-blank verses.
- 5: about 10 verses to translate. **Ex 5 has full answers** on the "verse answers" pages (word-by-word table + full sentence). Ex 1–4 have **no answer key**.

### Word lists (image-checked; Arabic as printed)

**Lesson 1 – Allah's Signs (33)**
آيَة Sign · آيَات Signs · تُرَاب Dust · نَهَار Day · اِخْتِلَاف Difference · أَرْض Earth · الله Allah · أَلْسِنَة Languages · أَلْوَان Colors · اِسْم Name · خَلْق Creation · رَحْمٰن Beneficent · رَحِيم Merciful · سَمَاوَات Heavens – Skies · شَمْس Sun · قَمَر Moon · قَوْم People · لَيْل – لَيْلَة Night · مُؤْمِنِينَ – مُؤْمِنُونَ Believers · ذٰلِكَ This – That · كُم You all · هِ – هُ He – His – Him – It · وَ And · بِ With – In · مِنْ From · لَ Certainly · لِ For · فِي In · أَنْ That · إِنَّ Certainly · خَلَقَ (He) created · يَتَفَكَّرُون They reflect – They ponder · يَعْقِلُون They apply reason

**Lesson 2 – Allah's Attributes (28)**
إِلٰه God · بَصِير All Seeing · حَمْد Praise · حَيّ Living · رَؤُوف Most kind – Affectionate · رَبّ Lord · شَيْء Thing · عَالَمِين Worlds · حَكِيم All Wise · خَبِير All Aware · سَمِيع All Hearing · عِبَاد Servants · عَلِيم All Knowing · عَلِيّ All Exalted · غَفُور Oft Forgiving · قَدِير All Powerful · قَيُّوم Self-Subsisting – All-Sustainer · عَزِيز All Mighty · عَظِيم All Supreme · كُلّ All · نَاس People – Mankind · هُوَ He · لَا No – Not · مَا That which – That · إِلَّا Except – But · بِ In relation to · اِسْتَغْفِر You seek forgiveness (Imperative) · كَانَ Was – Is

**Lesson 3 – Attributes of Allah (swt) (2) (24)**
آخِرَة Hereafter – End · جَمِيعًا All – All of them/that/those/you/it · دِين Retribution – Religion · صِرَاط Path · قَبْل Before · مَالِك Master · مُسْتَقِيم Straight · مُلْك Kingdom · يَوْم Day · وَاحِد – وَاحِدَة One · حُكْم Judgment – Ruler ship · وَلِيّ Guardian · أُولَىٰ World-Beginning – First¹ · ی My – Me – Mine · هٰذِهِ – هٰذَا This (Female) – This (Male) · الَّذِي He who · الَّذِينَ Those who · إِلَىٰ Towards – To · مَنْ Whoever – He who · يَا أَيُّهَا – أَيُّهَا – يَا O · فَ Then – so · اُعْبُدُوا You all worship (Imperative) · يَهْدِي (He) guides · يَشَاءُ (He) wishes

**Lesson 4 – Worship of Allah (17)**
سَلَامٌ Peace · طُلُوع (Sun) Rise – To come out · غُرُوب (Sun) Set · مُرْسَلِين Messengers – Apostles · نا We – Our – Us · هُدَی Guidance · بِ With – With the help of/by means of/Through – In · عَلی Upon – Over – On · إِيَّاكَ – كَ – كِ You – Your¹ · نَسْتَعِينُ We seek help · نَعْبُدُ We worship · آمَنُوا They believed · اِسْتَغْفِرُوا You all seek forgiveness (Imperative) · اِهْدِ You guide (Imperative) · تُوبُوا You all repent – You all turn (to) (Imperative) · سَبِّحْ You Glorify (Imperative) · سَبِّحْ بِ Celebrate (His) praise (Imperative)

**Lesson 5 – Prophethood (26)** *(harakat only partly printed, as below)*
اَخُو – اَخی – اَخا – اَخ Brother · اُمَّة Nation · اَمِين Trustworthy · رَسُول Messenger · رُسُل Messengers · شاهِد Witness · شُعَيب Shu'ayb (AS) · الطَّاغُوت Fake gods/Idols – Shaitaan – One who is rebellious (against Allah) · كِتاب Book – Quran · نُوح Nuh (AS) · بَيِّنات Clear evidences · هُم They all – Them · اِذ When · قَد Certainly · مَعَ With · لكِنَّ – لكِن But – However · اِتَّقُوا You all be (God) wary/Pious – You all be wary of · اِجتَنِبُوا You all keep away · اَرسَلنا We sent · اَطيعُوا You all obey (Imperative) · اَنذِر You Warn (Imperative) · اَنزَلنا We revealed – We sent down · بَعَثنا We raised – We sent · جاءُوا بِ They brought · قالَ (He) said · يُسَلِّطُ (He) gives authority to

**Lesson 6 – Prophet Ibrahim (AS) (32)**
آدَم Adam (AS) · آل Family – Progeny · إِبْرَاهِيم Ibrahim (AS) · أُسْوَة Exemplar · بَيت House · حَسَنَة Good – Good deed – Virtue · حِكْمَة Wisdom · عِمْرَان I'mran (AS) · عِيسَىٰ I'saa (AS) · مَرْيَم Maryam (SA) · مُسْلِم Muslim – One who submits · مُسْلِمِينَ – مُسْلِمُونَ Muslims – Those who submit · مُوسَىٰ Musa (AS) · مِيثَاق Covenant · نَبِيّ Prophet · نَبِيِّينَ – نَبِيُّونَ Prophets · أَبِي – أَب – أَبَا – أَبُو Father · اِبْن Son · أَوْلَىٰ Nearest – More/most deserving · حَنِيف Hanif (True in Faith) · سَمَّىٰ (He) named · صِدِّيق (Very) Truthful · مِلَّة Faith/Religion · نَصْرَانِيّ Christian · يَهُودِيّ Jew · آتَيْنَا We gave · اِتَّبَعُوا They all followed · أَخَذْنَا We took – We seized · اُذْكُرْ You remember – You mention – You celebrate/glorify/laud (Imperative) · اِصْطَفَىٰ (He) chose · كَانَتْ (She) was/is / (It – feminine) was/is · مَا كَانَ (He) was not/is not

**Lesson 7 – Prophet Musa (AS) (25)**
آخَرِينَ Others · بَنِي Children · دُون Besides – Other than · سُلْطَانٍ Authority – Proof · مُبِين Manifest – Clear · أَجْمَعِينَ All of it – All of them · إِسْرَائِيل Israel (AS) / Yaqub (AS) · أَنْبِيَاء Prophets · ظُلُمَات Darkness' (Plural) · فِرْعَوْنَ Fira'on · مُلُوك Kings · نِعْمَة Blessing · نُور Light · وَزِير Minister – Aider · وَكِيل Guardian – Disposer of Affairs · هَارُون Haroon (AS) · مُخْلَص Sincere – Purified – Dedicated · هُمَا Those two – Both of them · ثُمَّ Then · أَخْرِجْ You bring out · اُذْكُرُوا You all remember · أَغْرَقْنَا We drowned · أَنْجَيْنَا We delivered · جَعَلَ (He) made – (He) appointed · جَعَلْنَا We made – We appointed · لَا تَتَّخِذُوا You all don't take

**Lesson 8 – Prophet (SAWS) of Islam (23)** *(different font; harakat partly printed and shifted. Check this list again in print.)*
اَحَد One – Alone · اَحمَد Name of the Prophet (SAWS) · بعد After · حق Right – Truth · خاتَم (He) who seal · رحمة Mercy · مُحَمَّد Mohammed (SAWS) · يس Ya Seen · بشير Giver of glad tidings · رِجال Men · مُبَشِّراً Giver of glad tidings · نَذير Warner · و And – Swear · انّما Certainly Only · اَنّما That (which) · ما Not · يأتی (He) will come – (It) will come · يُحيی (He) gives life · يُميت (He) gives death · يُوحی It has been revealed · آمنُوا You All Believe (Imperative) · اَرسَل (He) sent · قُل You say (Imperative)

**Lesson 9 – Revelation of Qur'an (25)**
شَهْرُ Month · إِذْن Permission · رَمَضَانَ Ramadh'an · عَبْد Servant · عَرَبِيّ Arabic · قَدْر Ordainment – Determination · قُرْآن Qur'an · مُبَارَكَ – مُبَارَكَةٍ Blessed · مُخْلِصاً Sincere – Pure · مُنْذِرِينَ Warners · كَذٰلِكَ In this way – Like that · لَعَلَّ May be · مَا What · بَين Between · اِتَّبِعُوا You all follow (Imperative) · اُعْبُدْ You worship (Imperative) · أَنْزَلَ (He) sent down – (He) revealed · أُنْزِلَ (It) was sent down – (It) was revealed · تُخْرِجُ You bring out – You take out · تُرْحَمُونَ You all be granted mercy · تَعْقِلُونَ You all apply reason · كُنَّا We were – We are · مَا أَدْرَاكَ What will show you · يُؤْمِنُونَ They all believe · نَزَّلَ (He) sent down – (He) revealed

**Lesson 10 – Attributes of Qur'an (1) (19)**
رِضْوَان Pleasure · مُتَّقِينَ – مُتَّقُونَ God wary – Pious · مَثَل Example · مَوْعِظَة Admonition · يَدَا – يَدَيْ Two hands¹ · مُصَدِّق Confirmer · بُشْرَىٰ Glad Tidings · بَصَائِر Eye-openers · بَيَان Clear statement · رَيْب Doubt · سُبُل Ways · تِلْكَ Those – That – These · يُوقِنُونَ They all are certain · يُخْرِجُ (He) brings out · يَتَذَكَّرُونَ They all take admonition · اِتَّبَعَ (He) followed · أَوْحَيْنَا We revealed – We sent down · جَاءَ (He/it) came · ضَرَبْنَا We hit – We gave²

### Notes, footnotes and grammar remarks in Book 1 (not plain word list)
- **L1 fn 1:** "all" in a meaning marks a plural pronoun: "You all" = 2nd person plural; "You" = singular.
- **L1 fn 2:** لِ joined to a pronoun takes a fatha but still means "For": لِ + هُ = لَهُ For him; also لَهَا، لَهُمَا، لَهُمْ، لَكَ، لَكُمَا، لَكُمْ، لَنَا.
- **L1 fn 3–4:** "He"/"They" point to the doer. يَتَفَكَّرُونَ = (They) ponder; in "لِقَوْمٍ يَتَفَكَّرُونَ" → "the people who ponder".
- **L1 Note:** translate verses word by word first; fluency comes with practice.
- **L1 Attention:** إِنَّ and لَ are both emphasis. When both appear, translate only one: "Certainly in that (are) signs".
- **L2 Attention:** هُوَ after a proper noun (e.g. Allah) only emphasises it; it need not be translated: "Certainly Allah (is) All hearing, All knowing".
- **L3 fn:** أُولَىٰ literally "First"; in the verse it means "the world – Duniya" (vs the hereafter).
- **L4 fn:** إِيَّاكَ means "you", but placed before the verb (نَعْبُدُ) it means "only you": "we worship only you".
- **L5 notes:** أَطِيعُونِ was أَطِيعُونِي (ن extra, ی dropped) = "obey me"; جَاءُوا … بِ = "They brought" even with a word between (جاءوهم بالبينات = They brought them); إِنَّا = إِنَّ + نَا "Certainly We"; لَقَدْ = لَ + قَدْ = Certainly; يَا قَوْمِ was يَا قَوْمِي "O my people".
- **L8 notes:** وَ before a word ending in kasra = swear (e.g. وَالْقُرْآنِ; see Surah 91 and 95). One meaning of بِ is "IN" (not yet taught; "WITH" is accepted).
- **L9 note:** الَّذِي for a living thing = "He who"; for a non-living thing = "That / That which".
- **L10 fn 1:** يَدَيْهِ = his two hands; with بَيْنَ it means "(that which is) before him/it".
- **L10 fn 2:** ضَرَبَ = hit; with مَثَل (ضَرَبْنَا مَثَل) = "We gave (an) example".

### Verses (Ex 5, answers given in the book) – English only, refs not yet checked
- **L1 (10):** Bismillah (1:1) · signs for people who ponder · … who apply reason · a sign … ponder · a sign … apply reason · a sign for the believers · created you all from dust · creation of heavens and earth, difference of languages and colors · Night, Day, Sun, Moon · creation of heavens and earth
- **L2 (10):** All Praise for Allah, Lord of the worlds · Most Kind, Merciful to people · no God but Him, Living, Self-Subsisting · All Knowing of all things · All Mighty, All Wise · seek forgiveness, Oft Forgiving, Merciful · All Knowing, All Powerful · All Aware, All Seeing of His servants · All Hearing, All Seeing · All Exalted, All Supreme
- **L3 (10):** Master of the Day of Retribution · O People worship your Lord · created for you all that is in the earth · your God is One God · guides whoever He wishes · my Lord and your Lord · Guardian of the believers · Kingdom of heavens and earth · His is the Religion · His is Praise in this world and Hereafter
- **L4 (10):** Only You we worship · guide us to the straight path · This is the guidance of Allah · repent all of you, O believers · Peace upon the Apostles · for Allah All Praise, Lord of heavens and earth · celebrate praise before sunrise and sunset · O those who believed, repent · seek forgiveness, Oft Forgiving · celebrate praise and seek forgiveness
- **L5 (10):** Nuh sent to his people · for all nations a messenger · raised in all nations a messenger; keep away from fake gods · Nuh: trustworthy messenger, obey me · Shu'ayb: same words · messengers brought clear evidences · sent messengers with clear evidences and the Book · Allah gives authority to His messengers · sent Nuh: warn your people · sent a messenger, a witness upon you
- **L6 (10):** Allah chose Adam, Nuh, family of Ibrahim and Imraan · Ibrahim not Jew nor Christian · nearest to Ibrahim · gave family of Ibrahim Book, wisdom, kingdom · Ibrahim very truthful prophet · faith of your father Ibrahim, named you Muslimeen · Ibrahim: worship Allah · took covenant from prophets · Peace upon Ibrahim · good exemplar in Ibrahim
- **L7 (10):** remember Allah's blessings · appointed prophets and kings · Musa sent to bring people from darkness to light · Book as guidance for Children of Israel · don't take a guardian other than Me · Musa sincere, messenger, prophet · Musa and Haroon with signs to Fir'aon · Haroon as minister · delivered Musa, drowned others · Peace upon Musa and Haroon
- **L8 (10):** sent you with truth, giver of glad tidings and warner · He gives life and death; believe in Allah and His Messenger · "O people, I am Messenger of Allah to you all" · sent His Messenger with guidance and true religion · mercy for the worlds; your Lord is one Lord · Muhammad not father of any of your men; seal of messengers · O Prophet, witness and giver of glad tidings · Ya Seen; swear by the Qur'an · Issa: messenger to Children of Israel · glad tidings of a messenger named Ahmad
- **L9 (10):** Month of Ramadhan, Qur'an sent down · believe in Allah, His Prophet and the Book · blessed Book, follow it · Arabic Qur'an · Alif Laam Ra: darkness to light · praise for Allah who sent the Book · like that We sent down the Book · sent with truth, worship Allah sincerely · Ha Meem: Blessed Night · Night of Ordainment
- **L10 (≈10):** Alif Laam Meem: no doubt in it · clear statement for people · light and clear Book · guides to ways of peace · brings out from darkness to light · Ta Seen: signs of Qur'an · what We revealed is the truth · confirmer of what is before it · gave every example · eye openers for people

### Links between Book 1 and Book 4
- Book 4 L1's examples come from Book 1 L5 verses: أَرْسَلْنَا، أَنْذِرْ، بَعَثْنَا، أَنْزَلْنَا، يُسَلِّطُ، شُعَيْب، رُسُل، طَاغُوت، شَاهِد، كِتَاب.
- **طَاغُوت:** Book 1 L5 = "Fake gods/Idols – Shaitaan – One who is rebellious (against Allah)"; Book 4 L1 = "Rebels". (Rule 4 – see Questions.)
- **"He sent down":** Book 1 L9 lists **both** أَنْزَلَ and نَزَّلَ as "(He) sent down – (He) revealed". This answers Book 4 Question 5 (both are book-correct).
- **32 lessons:** Book 1 holds Lessons 1–10 only, so the intro's 32 lessons are spread over Books 1–3. This answers Book 4 Question 8.
- Book 4 L12 broken plurals match Book 1 pairs: رَسُول/رُسُل (L5), نَبِيّ (L6)/أَنْبِيَاء (L7).
- Book 1 also uses Persian ی / ک (اَخی، عَلی، هُدَی، يُحيی). The ک = ك, ی = ي matching rule below applies to Book 1 too.

### Same Arabic word in more than one Book 1 lesson (rule 4)
- بِ: L1 "With – In", L2 "In relation to", L4 "With – With the help of/by means of/Through – In"
- مَا: L2 "That which – That", L8 "Not", L9 "What" (also مَا كَانَ L6, مَا أَدْرَاكَ L9)
- Related forms that are **different entries** (not merges): آمَنُوا They believed (L4) vs آمِنُوا You all believe (L8); اِتَّبَعُوا (L6) / اِتَّبِعُوا (L9) / اِتَّبَعَ (L10); اُذْكُرْ (L6) / اُذْكُرُوا (L7); أَخْرِجْ (L7) / تُخْرِجُ (L9) / يُخْرِجُ (L10); اُعْبُدُوا (L3) / اُعْبُدْ (L9); اِسْتَغْفِر (L2) / اِسْتَغْفِرُوا (L4); أَرْسَلْنَا (L5) / أَرْسَلَ (L8); يَعْقِلُون (L1) / تَعْقِلُونَ (L9).
- **Look-alikes to drill:** أُولَىٰ First/World (L3) vs أَوْلَىٰ Nearest (L6); مُخْلَص (L7) vs مُخْلِصاً (L9); نَبِيِّينَ (L6) vs أَنْبِيَاء (L7) both "Prophets"; "Certainly" = لَ، إِنَّ (L1), قَد (L5), إِنَّمَا "Certainly only" (L8); "Giver of glad tidings" = بَشِير and مُبَشِّراً (L8).

### Ideas for the app from Book 1 (nothing added)
- Word quiz both ways (Arabic → English and English → Arabic), like the book's Ex 1A / 1B.
- When the English answer has several Arabic words ("Certainly", "Prophets", "Giver of glad tidings"), accept all the book's words or show the lesson as a hint.
- Phrase quiz (Ex 2 style) and verse translation using the book's Ex 5 answers (word-by-word + full sentence) – this fits the planned verse feature.
- Show the book's footnotes (above) as tips on the matching words.
- **Verb-person drill:** Book 1 already has He/They/You/You all/We/I forms (e.g. خَلَقَ، آمَنُوا، اُعْبُدُوا، أَرْسَلْنَا، يَهْدِي، يُؤْمِنُونَ) – combine with Book 4 L17–25.

---

## Book 2 – Mafaheem e Qur'an (vocabulary, Lessons 11–20)

**Source file:** `002_Mafaheem_e_Quran_Book_2_WF_Final.pdf`. 120 PDF pages. Translated by Sheikh Ali Hemani and Sheikh Salman Bhojani. Same Ma'aref × World Federation edition as Books 1 and 4.

**How it was checked (chat 3)**
- I read all the text with a text tool. English extracts well. Arabic is garbled, and in Lessons 13–16 the word-list Arabic does not extract at all.
- **All 10 word lists were checked against page images.** The Arabic below is copied from the images, with harakat as printed (some words have partial harakat).
- Footnotes on exercise/answer pages (L12, L14, L15, L16, L18) were also image-checked.
- Exercise and verse pages: only the English was used. Their Arabic and verse reference numbers were **not** image-checked (about 85 pages, many tokens – ask first).
- Page numbers are **PDF page numbers**.

### Front matter (pp. 1–8)
Same as Book 1 (collaboration note, free circulation, imaaref.com, Introduction with the same statistics and "68%"/"78%" figures, "World list" typo, Method of the Course). Nothing new.

### Lesson list

| # | Title (as in book) | Word list | Exercise | Verse answers | Words |
|---|---|---|---|---|---|
| 11 | Attributes of Qur'an (2) | 9–10 | 11–15 | 16–18 | 19 |
| 12 | The Torah and Bible in the Qur'an | 19–20 | 21–25 | 26–27 | 19 |
| 13 | Ownership & Sovereignty of God | 28–29 | 30–36 | 37–38 | 22 |
| 14 | Guidance of Allah (swt) | 39–41 | 42–48 | 49–50 | 23 |
| 15 | Authority of Allah (swt) | 51–52 | 53–58 | 59–60 | 21 |
| 16 | Authority of Prophets and Infallibles (as) | 61–62 | 63–68 | 69–70 | 18 |
| 17 | The Occurrence of Resurrection | 71–72 | 73–79 | 80–82 | 13 |
| 18 | The Resurrection Day | 83–85 | 86–92 | 93–95 | 26 |
| 19 | Heaven and Its Dwellers | 96–98 | 99–105 | 106–108 | 31 |
| 20 | Hell and its dwellers | 109–110 | 111–117 | 118–120 | 21 |
| | **Total** | | | | **213 rows** |

"Words" = rows in the word list. Some rows hold 2 forms (e.g. فَاسِقُونَ – فَاسِقِينَ). Lesson titles: L12 is printed "Lesson 12" (digits); the others are written in words.

**Exercise pattern (same idea as Book 1, small changes):**
- 1A: 5 items, Arabic → pick English (A/B). In **L17–20** each item is a set of 3 words (e.g. "A) If – When – Like / B) …").
- 1B: 5 items. L11–12 = English word → Arabic; **L13–20 = an English phrase/verse → pick the Arabic**.
- 2: 5 Qur'anic phrases → pick the correct translation (A/B).
- 3: short phrases to translate – **16** in L11–12, **14** in L13–20.
- 4: fill-in-the-blank verses, English given – 5 per lesson (**6** in L20). **L17–20 add a word bank** above the blanks.
- 5: 10 verses to translate. **Full answers** (Arabic + verse ref + English) on the "verse answers" pages.
- Ex 1–4 have **no answer key**.
- L14: the Ex 4 page is printed twice (p. 46 and again on p. 48).

### Word lists (image-checked; Arabic as printed)

**Lesson 11 – Attributes of Qur'an (2) (19)**
اَحسَن Best · بُرهان Proof · حَديث Discourse · ذِكر Reminder – Quran · شِفاء Cure · ميزان Balance – Scale · اَقوَم Most upright · اَلَّتی That which – One who – One whom (female) · تِبيان Clarification · حافِظُون – حافِظِين Protectors – Guardians · نَحنُ We – Us · هِیَ She – Her – It · لَمَّا When · اِختَلَفُو They all differed *(printed without final ا)* · كَفَرُوا They all rejected – They all disbelieved · نَزَّلنا We sent down – We revealed · نُنَزِّلُ We send down – We reveal · يَحكُمُ (He) judges · يَدَّبَّرُوا They all ponder

**Lesson 12 – The Torah and Bible in the Qur'an (19)**
اِنجِيل Evangel – Bible · اَهل Family – People of · تَوراة Torah · وَالِدَة Mother · اُولئِکَ Those – These · فاسِقُونَ – فاسِقِينَ Transgressors · فُرقان Distinguisher – Quran · وَعد Promise · اَنَّ That · ها Her – It (Female) · لَو If · اَقاموا¹ They all up hold – They all established · عَلَّمتُ I taught · قالُوا They Said · قِيلَ (It) was said · لَم يَحكُم (He) did not Judge · نُؤمِنُ We believe · وَلْيَحكُم And (He) must Judge · يُعَلِّمُ (He) Teaches

**Lesson 13 – Ownership & Sovereignty of God (22)**
رِزْق Sustenance · شَفَاعَة Intercession · عَرْش Throne · غَيْر Other(than) · كَرِيم Honorable – Noble · مَلِك Sovereign · تَعَالَى Exalted · مَصِير Return – End · نَصِير Helper · وَاسِع – وَاسِعَة Extensive¹ · وَاصِب Enduring · اَكثَر Many – More – Most · أَ (Question)² · أَلَا Be informed! · يَمْلِكُ (He) owns · يَخْلُقُ (He) creates · يَعْبُدُونَ They all worship · يَعْلَمُونَ They all know · أَعُوذُ I seek protection – I seek refuge · تَتَّقُونَ You all are (God) wary · تُرْجَعُونَ You all will be returned · يُؤْتِي (He) gives

**Lesson 14 – Guidance of Allah (swt) (23)**
أَمْن Safety · اِيمَان Belief · ظُلْم Injustice · قَلْب Heart · كَثِير – كَثِيرَة Many · مُرْشِد Guide · مَشْرِق East · مُشْرِكِينَ – مُشْرِكُونَ Polytheists · مَغْرِب West · صَالِحَات Righteous deeds · قِيَمًا Upright · مُحْسِنِينَ – مُحْسِنُونَ Virtuous ones · مُهْتَد (مُهْتَدِي) Rightly guided one · مُهْتَدُونَ – مُهْتَدِينَ Rightly guided ones · أَعْطَىٰ (He) Bestowed · تَجِدُ – (لَنْ) تَجِد You will find – You will (never) find · جَاهَدُوا They all strived · عَمِلُوا They all did · لَمْ يَلْبِسُوا They all did not taint · نَهْدِي We guide · هَدَى (He) guided · يُضِلُّ – يُضْلِلْ (He) leads astray · يُؤْمِنُ (He) Believes

**Lesson 15 – Authority of Allah (swt) (21)**
أَصْحَاب Companions · زَكَاة Zakat · شَيَاطِينَ Satans – Devils – Evil ones · صَالِحِينَ Righteous ones · صَلَاة Prayer – Salat · مَوْلَى Protector · نَصَارَى Christians · يَهُودَ Jews · اَم However – Or – Have they? · أَوْلِيَاء Guardians – Friends · خَالِدُونَ – خَالِدِينَ Those who remain forever · رَاكِعُونَ Those who bow down · عَدُوّ Enemy · كَافِرِينَ – كَافِرُونَ Disbelievers – Rejecters of faith · مَوْتَىٰ Dead ones (Plural) · نَار Fire – Hellfire · اِتَّخَذُوا They all took · يَتَوَلَّى (He) takes up guardianship of – (He) takes care of · يُخْرِجُونَ They all bring out · يُقِيمُونَ They all establish · يُؤْتُونَ They all give

**Lesson 16 – Authority of Prophets and Infallibles (as) (18)**
اُمَّهَات Mothers · اِنْ If · اَنْفُس Selves¹ (plural of نَفْس) · اُولِي – اُولُو Those vested with – Those who possess · بَلَاغ To deliver – To communicate · لَدُنْ From – Near – Side² · اَزْوَاج Wives (Plural of زَوْج) · اَعْمَال Deeds – Works · اَمْر Authority – Command – Affair – Act · آتُوا You all give · اِجْعَلْ You appoint · اَقِيمُوا You all establish · تَوَلَّوْا They all turned away³ – You turn away (command) · تَوَلَّيْتُمْ You all turned away · جِئْتُ(كُمْ) بِ I brought (to you all) · لَا تُبْطِلُوا You all do not render void · يُحِبُّ (He) likes – loves · يُطَاعُ (He) to be obeyed

**Lesson 17 – The Occurrence of Resurrection (13)**
زَلْزَلَة Earthquake · قِيَامَة (Day of) Resurrection · نَفْس Self – Individual – Soul · السَّاعَة (سَاعَة) Resurrection (Time) · بَعْث Resurrection · اِذَا When · کَ¹ Like · خَلَقْنَا We created · خَسِرُوا (They) ruined · كَتَبَ (He) wrote – (He) made incumbent · يَجْمَعُ (He) will gather · اِتَّقُوا You all be (God) wary · كُنْتُمْ You (all) were – You (all) are

**Lesson 18 – The Resurrection Day (26)**
بَعْض Some · حِسَاب Reckoning · خَيْر Better – Best – Goodness – Wealth · صِدْق Truthfulness · ظَالِمِينَ Oppressors – Wrong-doers (Plural of ظَالِم) · لَعْنَة Curse · مَال Wealth · مَعْذِرَة Excuse · سَرِيع Swift · سُوء Ill – Bad – Badness · صَادِقِينَ Truthful people (Plural of صادق) · أَهْلِي¹ Families (Plural of اهل) · سَلِيم Sound – In good condition · دَار House – Abode · بَنُون Children – Sons (Plural of ابن) · خَاسِرِينَ – خَاسِرُونَ Losers · نِعْمَ How nice – How good · عَسِير Hard · يَوْمَئِذ That day – Such a day · خُسْرَان Loss · أَتَى (He) came · اِتَّقَوْا They became God wary · يَنْفَعُ (He/it) shall benefit · تُجْزَى (She/it) shall be requited · كَسَبَتْ (She/it) earned · كُنْتُمْ تَخْتَلِفُونَ You all used to differ – You all used to have differences

**Lesson 19 – Heaven and Its Dwellers (31)**
أَكْبَر Greater – Greatest · أَنْهَار Streams (Plural of نَهْر) · تَحْت Under – Below – Beneath – Underneath · مُؤْمِنَات Believing women · سَمَاء Heaven · جَنَّة Garden – Heaven · جَنَّات Gardens – Heavens (Plural of جَنَّة) · حَرِير Silk · حَيَاة Life · خَالِصَة – خَالِص Pure – Immaculate (Feminine and masculine)¹ · دُنْيَا World · زِينَة Adornment · عَرْض Vastness – Breadth · لِبَاس Dress – Clothing · مَسَاكِن Dwellings – Houses (Plural of مَسْكَن) · مُطَهَّرَة Chaste – Pure · طَيِّبَة – طَيِّب Good – Pure (Feminine and masculine) · طَيِّبَات Good things – Pure things · عَدْن Eternal – Everlasting · فَوْز Success · مَغْفِرَة Forgiveness · مَنْ Who? (Singular and plural) · أَخْرَجَ (He) brought forth – (He) brought out · أُعِدَّتْ (She/It) is prepared² · بَشِّرْ You give glad tidings (Imperative) · تَجْرِی (She/It) is flowing – Running³ · حَرَّمَ (He) forbade – (He) made prohibited · سَابِقُوا You all take lead (Imperative) · سَارِعُوا You all hasten – You all hurry (Imperative) · وَعَدَ (He) Promised · يُدْخِلُ (He) will admit

**Lesson 20 – Hell and its dwellers (21)**
أَعْدَاء Enemies (Plural of عَدُوّ) · بَاطِل Falsehood · جَزَاء Requital – Reward or Punishment · عَذَاب Punishment – Torment · أَلِيم Painful · بِئْسَ How bad · خِزْی Disgrace · خُلْد Everlasting – Eternal – Eternity – Forever · لِقَاء Encounter – Meeting · مُحْضَرُونَ Those who are brought · نَاصِرِينَ Helpers (Plural of نَاصِر) · بِغَيْرِ حَقٍّ Unjustly · أَمَّا But · عَنْ From · أَخَذَ (It/He) seized – (It/He) took · اِسْتَكْبَرُوا They all be disdainful (of) – They all be proud (against) · حَبِطَتْ (It/She) be ruined – (It/She) failed · كَذَّبُوا They all rejected – They all denied · يَئِسُوا They all despaired – They all lost hope · يَقْتُلُونَ They all kill · يَكْفُرُونَ They all reject – They all disbelieve

### Notes, footnotes and grammar remarks in Book 2 (not plain word list)
- **L12 fn 1:** اَقامُوا = "they established", but after لَو (verse 5:66) = "If they **had** established". لَو = the "if" of the past perfect.
- **L12 note (Ex 2):** يَدَيْهِ = his two hands; with بَيْنَ = "(that which is) before him/it". *(Same note as Book 1 L10 fn 1.)*
- **L13 fn 1:** وَاسِع in the verse is an attribute of Allah's bounties; may be translated "All-bounteous".
- **L13 fn 2:** أَ asks a question: "are?", "is?", "What?" depending on the sentence.
- **L14 note (Ex 2):** إِنَّنِي = إِنَّ + نِي ("Certainly + I"); the extra letter is emphasis, so translate إِنَّنِي as "Certainly".
- **L15 fn 3 (answers):** وَ can mean "in a state of / while" (وَهُمْ رَاكِعُونَ = while bowing down).
- **L15 fn 4:** هُوَ used for emphasis is translated "HIMSELF".
- **L15 fn 5:** أَنَّ = "That"; ذٰلِكَ also = "That"; بِأَنَّ = "Such that". After a "That", translate بِأَنَّ as "because".
- **L16 fn 1:** أَنْفُسَهُم = themselves, أَنْفُسَكُم = yourselves.
- **L16 fn 2:** مِنْ لَدُنْكَ = from you / from your side / from near you.
- **L16 fn 3:** تَوَلَّوْا is past tense, but after إِنْ it is translated as future.
- **L16 fn (answers):** مَا followed by إِلَّا → translate مَا as NEGATIVE (No, Not). مِنْ in a sentence with مَا and إِلَّا → translate مِنْ as ANY (meaning none). Also repeats the وَ = "while" note.
- **L17 fn 1:** کَ at the **start** of a word = Like (کَالْحَجَر like stone); کَ at the **end** = you (لَکَ for you).
- **L18 fn 1:** أَهْلِي was أَهْلِين; the ن is dropped by a grammar rule.
- **L18 note (Ex 2 / answers):** يَوْم has two meanings: with ال (الْيَوْم) = Today; without ال = Day.
- **L19 fn 1:** خَالِصَة in the verse means "Purely / Entirely / Merely for them".
- **L19 fn 2:** أُعِدَّتْ is used for female persons and for **muannas-e-majaazi**; here for "Heaven".
- **L19 fn 3:** تَجْرِی is used for the flowing streams; أَنْهَار is muannas-e-majaazi. *(Links to Book 4 L9 and L18.)*

### Verses (Ex 5, answers given in the book) – English only, refs not yet checked
- **L11 (10):** revealed the Book with truth to judge where they differed · a proof came, clear light sent · Qur'an guides to what is most upright · cure and mercy for believers · Book a clarification for all things · We sent down the Qur'an, We are its guardians · blessed Book so they ponder its signs · Allah revealed the best discourse / guidance of Allah · those who rejected the Qur'an; a Mighty Book · revealed the Book with truth and the Scale
- **L12 (10):** "we believe in what was sent down upon us" · Torah and Evangel as guidance, and the Distinguisher · He teaches him Book, Wisdom, Torah, Evangel · Torah: guidance and light, prophets judge by it · Evangel: guidance, light, verifier, admonition · people of Evangel must judge; who doesn't judge are transgressors · if they had established Torah and Evangel · O Isa, remember My blessings on you and your mother · when I taught you the Book… · a true promise in Torah, Evangel and Qur'an
- **L13 (10):** Allah gives His kingdom to whom He wishes · kingdom of heavens and earth; He creates what He wishes · towards Him the return · gives life and death; no guardian nor helper · Be informed! Allah's promise is true · enduring religion; be wary of other than Allah? · they worship what owns no sustenance for them · Exalted is Allah, True Sovereign, Lord of the Noble Throne · intercession all for Allah; you will be returned · I seek refuge with Lord, Sovereign, God of the people
- **L14 (10):** leads many astray / guides many; only transgressors astray · east and west are Allah's · did not taint belief with injustice: safety, rightly guided · guidance of Allah · my Lord guided me to straight path, faith of Ibrahim (AS) · believed and did righteous deeds, guided by belief · whom Allah guides / leads astray · bestowed everything its creation then guided · those who strive, We guide; Allah with the virtuous · whoever believes, He guides his heart
- **L15 (10):** Allah guardian of believers, darkness → light · disbelievers' guardians are rebels; companions of fire · don't take disbelievers as guardians · don't take Jews and Christians as guardians · only your guardian is Allah, His Messenger and those who … give Zakat while bowing · satans as guardians for those who don't believe · my guardian is Allah who sent down the Book · have they taken guardians besides Him? · Allah protector of believers · don't take My enemy and your enemy as guardians
- **L16 (10):** obey Allah and Messenger; if they turn away · I brought you a sign, be wary, obey me · obey Allah, Messenger and those vested with authority · no messenger except to be obeyed · appoint for us from Your side a guardian/helper · only your guardian (wilayah verse) · establish prayers, give zakat, obey · Prophet nearer to believers than themselves; his wives their mothers · don't render void your deeds · if you turn away, Messenger's duty is to communicate clearly
- **L17 (10):** be wary of a day you will be returned · He will gather you to Day of Resurrection · made mercy incumbent on Himself · Be informed! promise true; life and death · earthquake of the Hour · if in doubt about resurrection, We created you from dust · your creation and resurrection like a single soul · intercession all Allah's · gives life, death, gathers · promise true; the Hour no doubt
- **L18 (10):** this day truthfulness benefits the truthful · abode of the hereafter better for the God-wary · how nice the abode of the God-wary · He judges where you differed · kingdom that day for the Beneficent; hard on disbelievers · neither wealth nor children, only a sound heart · losers ruined themselves and families; clear loss · today every soul requited; swift reckoning · excuse won't benefit oppressors; curse, worst abode · that day friends enemies except the God-wary
- **L19 (10):** glad tidings: gardens with streams · chaste wives, forever · hasten to forgiveness; garden vast as heavens and earth · truthfulness benefits, gardens · who forbade Allah's adornment and pure things · purely theirs on Resurrection Day · promised believing men and women gardens, pure dwellings · pleasure from Allah greatest; supreme success · admitted to gardens; dress of silk · take lead to forgiveness; prepared for believers in Allah and His Messengers
- **L20 (10):** reject signs, kill prophets unjustly; deeds ruined, no helpers · disgrace here, painful punishment hereafter · rejected signs, disdainful; companions of fire · don't believe in signs; not guided · messenger came, they denied, punishment seized · rejected signs and meeting; despaired of My mercy · believed in falsehood – the losers · rejected signs and encounter; brought to punishment · requital of Allah's enemies: the fire, everlasting abode · disbelieved and rejected; how bad the return

### Same Arabic word in more than one place (rule 4)
**Book 2 word that is also in Book 1 (same form):**
- اِتَّقُوا: Book 1 L5 "You all be (God) wary/Pious – You all be wary of"; Book 2 L17 "You all be (God) wary". → keep in Book 1 L5.
- مَنْ: Book 1 L3 "Whoever – He who"; Book 2 L19 "Who? (Singular and plural)". → keep in Book 1 L3 with both meanings?
- کَ: Book 1 L4 "You – Your" (attached at end); Book 2 L17 "Like" (at start). The L17 footnote itself explains both. → one entry or two?

**Book 2 word that is also in Book 4 (meaning differs):**
- ذِكْر: Book 2 L11 "Reminder – Quran"; Book 4 L5 "remembrance".
- كَسَبَتْ: Book 2 L18 "(She/it) earned"; Book 4 L17 "She gained".
- اِسْتَكْبَرُوا: Book 2 L20 "They all be disdainful (of) – They all be proud (against)"; Book 4 L23 اِسْتَكْبَرَ "He was proud".
- Same meaning in both (no conflict): خَسِرُوا (They) ruined (B4 L17); وَعَدَ promised (B4 L17); أَخَذَ took (B4 L22); يَكْفُرُونَ (B4 L25); يَعْلَمُونَ (B4 L5/25); broken plurals شَيَاطِين، مَوْتَىٰ، أَوْلِيَاء، أَزْوَاج (B4 L12); نَاصِرِين، أَلِيم، رَحْمَان-type words (B4 L8 exercise).

**Related forms – different entries (not merges):** كَفَرُوا (L11) / يَكْفُرُونَ (L20) · نَزَّلْنَا / نُنَزِّلُ (L11) and Book 1 نَزَّلَ · وَعْد Promise (L12) / وَعَدَ He promised (L19) · أَقَامُوا (L12) / يُقِيمُونَ (L15) / أَقِيمُوا (L16) · يُؤْتِي (L13) / يُؤْتُونَ (L15) / آتُوا (L16), Book 1 آتَيْنَا · يَتَوَلَّى (L15) / تَوَلَّوْا، تَوَلَّيْتُمْ (L16) · عَدُوّ (L15) / أَعْدَاء (L20) · نَصِير Helper (L13) / نَاصِرِين Helpers (L20) · نَفْس (L17) / أَنْفُس (L16) · جَنَّة / جَنَّات (L19) · أَهْل (L12) / أَهْلِي (L18) · كُنْتُمْ (L17) / كُنْتُمْ تَخْتَلِفُونَ (L18) · خَاسِرِين، خُسْرَان (L18) / خَسِرُوا (L17) · يُؤْمِنُ (L14), نُؤْمِنُ (L12), Book 1 يُؤْمِنُونَ · مُؤْمِنَات (L19), Book 1 مُؤْمِنِينَ · سَمَاء Heaven (L19), Book 1 سَمَاوَات Heavens – Skies.

**Look-alikes to drill:**
- هَدَى (He) guided (B2 L14) vs هُدًى Guidance (B1 L4).
- أَخْرَجَ (He) brought out (B2 L19) vs أَخْرِجْ You bring out (B1 L7).
- اِتَّقُوا You all be wary (L17) vs اِتَّقَوْا They became God wary (L18).
- أَقْوَم Most upright (L11) vs قِيَمًا Upright (L14).
- مَلِك Sovereign (L13) vs مُلْك Kingdom / مَالِك Master (B1 L3).
- اَنَّ That (L12) vs أَنْ That (B1 L1); اِنْ If (L16) vs لَو If (L12).
- **Same English, several Arabic:** "When" = لَمَّا (L11), اِذَا (L17), إِذْ (B1 L5) · "From" = مِنْ (B1), لَدُنْ (L16), عَنْ (L20) · "Wealth" = خَيْر and مَال (both L18) · "Heaven" = سَمَاء and جَنَّة (both L19) · "Best" = اَحسَن (L11), خَيْر (L18) · "Eternal – Everlasting" = عَدْن (L19), خُلْد (L20) · "Pure" = خَالِص، مُطَهَّرَة، طَيِّب (L19) · "Many" = كَثِير (L14), اَكثَر (L13) · "They all rejected" = كَفَرُوا (L11), كَذَّبُوا (L20) · "Guardians" = حَافِظُون (L11), أَوْلِيَاء (L15) · "You all give" = آتُوا (L16) vs "They all give" يُؤْتُونَ (L15).

### Ideas for the app from Book 2 (nothing added)
- Same quiz modes as Book 1 (both directions). L17–20's 3-word sets (Ex 1A) could be a "match 3" round.
- Ex 4 word bank (L17–20) suits a tap-to-fill mode.
- Footnotes above as tips on the matching words (لَو، کَ، يَوْم/الْيَوْم، مَا…إِلَّا، وَ = while).
- Verb-person drill: Book 2 adds many forms (نَهْدِي، هَدَى، تُرْجَعُونَ، يُدْخِلُ، تَوَلَّيْتُمْ، عَلَّمْتُ، كَسَبَتْ، اِتَّخَذُوا…).

---

## Book 3 – Mafaheem e Qur'an (vocabulary, Lessons 21–32)

**Source file:** `003_Mafaheem_e_Quran_Book_3_WF_Final.pdf`. 173 PDF pages. Translated by Sheikh Ali Hemani and Sheikh Salman Bhojani. Same Ma'aref × World Federation edition as Books 1, 2 and 4.

**How it was checked (chat 4)**
- I read all the text with a text tool. English extracts well. Arabic is garbled (harakat out of order); on pp. 131–133 it comes out as junk characters.
- **All 12 word lists were checked against page images.** The Arabic below is copied from the images, with harakat as printed.
- Footnotes were read from the text (and p. 83 from the image). Their Arabic words were not all image-checked.
- Exercise and verse pages: only the English was used. Their Arabic and verse reference numbers were **not** image-checked (about 130 pages, many tokens – ask first).
- Page numbers are **PDF page numbers**. From p. 148 (L31–32) the page layout and font change.

### Front matter (pp. 1–8)
Same as Books 1 and 2 (collaboration note, free circulation, imaaref.com, Introduction with the "68%"/"78%" figures, "World list" typo, Method of the Course). Nothing new.

### Lesson list

| # | Title (as in book) | Word list | Exercise | Answers | Words |
|---|---|---|---|---|---|
| 21 | Effects of Faith (Imaan) | 9–10 | 11–17 | 18–20 | 24 |
| 22 | Attributes of Believers | 21–22 | 23–29 | 30–32 | 21 |
| 23 | Individual responsibilities of Believers | 33–34 | 35–41 | 42–44 | 17 |
| 24 | Social responsibilities of Believers | 45–46 | 47–53 | 54–56 | 18 |
| 25 | Unbelief and Unbelievers *(exercise and answer pages: "Disbelief and Disbelievers")* | 57–59 | 60–68 | 69–71 | 32 |
| 26 | Polytheism and Polytheists | 72–74 | 75–82 | 83–87 | 36 |
| 27 | Hypocrisy and Hypocrites *(exercise page: "Hypocrits")* | 88–91 | 92–100 | 101–104 | 36 |
| 28 | Transgression and Disobedience | 105–106 | 107–115 | 116–119 | 26 |
| 29 | Invitation to piety | 120–122 | 123–130 | 131–133 | 32 |
| 30 | Effects and blessings of Piety (1) | 134–136 | 137–144 | 145–147 | 37 |
| 31 | Effects and blessings of Piety (2) *(exercise page: "The effects and …")* | 148–150 | 151–158 | 159–160 | 29 |
| 32 | The pious ones | 161–163 | 164–171 | 172–173 | 28 |
| | **Total** | | | | **336 rows** |

"Words" = rows in the word list. Some rows hold 2–3 forms (e.g. ذُو – ذَا – ذِی). Lesson 25's answer page is headed "Lesson 25" in digits; the others are written in words.

**Exercise pattern (changes from Book 2):**
- **L21–24:** 1A = 5 items, each a set of 3 Arabic words → pick the English (A/B). 1B = 5 English phrases → pick the Arabic. 2 = 5 phrases → pick the translation. 3 = **14** short phrases. 4 = fill-in-the-blank verses with a word bank, English given (L21–22: 4, L23–24: 5). 5 = 10 verses to translate; full answers on the answer pages.
- **L25–29:** 1A (5 sets of 3) · **1B = 5 English word pairs → pick the Arabic** · **2A** = 5 phrases → translation · **2B** = 5 English phrases → pick the Arabic · 3 = **12** phrases · 4 = 5 items (L28: 6) where the Arabic verse is given and the **blanks are in the English translation** · **5 = verses to translate** · **6 = more verses** ("answers sent with the next lesson").
- **L30–32:** 1A, 1B, 2A, 2B as above · 3 = phrases (L30: 11, L31: 12, L32: 12) · 4 = fill-in (L30: 4, L31: 5, L32: 5) · 5 = 10 verses.
- **New: some answer keys beyond Ex 5.** Ex 4 answers are printed for L27 (p. 101), L29 (p. 131), L30 (p. 145), L31 (p. 159) and L32 (p. 172). L30 also prints Ex 3 answers (rows 05–11 on p. 145). Ex 1–2 still have no key.
- Verse answers per lesson: L21–24: 10 each · L25: 10 · L26: 18 · L27: 4 + 10 · L28: 16 · L29: 5 + 10 · L30–32: 10 each. About **143 verses** in all.

### Word lists (image-checked; Arabic as printed)

**Lesson 21 – Effects of Faith (Imaan) (24)**
آخِر Last – Resurrection · اَبَداً Forever · اَجْر Reward · ثَابِت Immutable – Permanent – Firm · خَوْف Fear · صَالِح Righteous – Righteous deed · قَوْل Word · كَبِير – كَبِيرَة Great – Big · مُصِيبَة Affliction · صَابِئِينَ Sabaeans – Followers of Hazrat Yahya(as) · عِنْدَ Near – With · فَضْل Grace · هَادٍ (هَادِی) Guide – One who guides · آمَنَ (He) Believed · اَحْسَنَ (He) made (something) excellent – (He) made (something) good · اَصَابَ (He/it) reached · عَمِلَ (He) did – (He) acted – (He) performed · نُدْخِلُ We admit – We will admit · نَنْصُرُ We help – We will help · هَادُوا They became Jews · يُثَبِّتُ (He) fortifies – (He) makes firm – (He) will fortify · يَجْزِی (He) rewards – (He) will reward · يَحْزَنُونَ They grieve – They will grieve · يَعْمَلُ (He) does

**Lesson 22 – Attributes of Believers (21)**
أَمْوَال Possessions – Wealth · خَيْرَات Blessings – Goodness · دَرَجَات Ranks – Degrees (Plural of دَرَجَة) · غَالِب Overpowering – Dominant – Victorious – Overcome · قُلُوب Hearts (Plural of قَلْب) · مُؤْمِن Believing man · مُؤْمِنَة Believing woman · خِيَرَة Option – Choice – Right · سَبِيل Way · مُفْلِحُونَ Those who are Felicitous – Those who are Successful (Plural of مُفْلِح) · مَنْ ذَا Who? · تَطْمَئِنُّ (She/it) finds rest/tranquility (in something) · رَزَقْنَا We provided – We have provided · فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ Then all the faithful should put their trust (in something) – Then all the faithful should rely (on something) · قَضَى (He) decided/passed judgment – (He) has decided/passed judgment · لَمْ يَرْتَابُوا They did not doubt – They have not doubted · يَخْذُلُ (He) forsakes – (He) will forsake · يُقَاتِلُونَ They fight/combat – They will fight/combat · يَكُونُ Be · يَنْصُرُ (He) helps – (He) will help · يُنْفِقُونَ They pay/spend in charity – They will pay/spend in charity

**Lesson 23 – Individual responsibilities of Believers (17)**
إِيَّاهُ Only Him (Object of a verb) · إِيَّایَ Only Me, Me Alone (Object of a verb) · صِيَام Fasting · كَمَا As it is/was · لِمَ (لِ + مَا) For what? – Why? · اَحْسَنُوا They did good deeds · اِسْتَجِيبُوا You all answer (the call) · اُشْكُرُوا You all thank (Imperative) · اِهْتَدَيْتُمْ You all are guided · تَعْبُدُونَ You all worship – You all will worship · تَفْعَلُونَ You all do – You all will do · تَقُولُونَ You all say – You all will say · دَعَا (He) called – (He) summoned · ضَلَّ (He) went astray – (He) is misled · كُتِبَ (He/it) is prescribed – (He/it) has been made obligatory · كُلُوا You all eat (Imperative) · يَضُرُّ (He) hurts – (He) will hurt

**Lesson 24 – Social responsibilities of Believers (18)**
اِحْسَان Kindness – Doing good · عَدْل Justice · غَيْب Unseen · قِصَاص Retribution · مَعْرُوف Good deed – Good – Recognized · اِثْم Sin · اَلْبَاب¹ Intellects – Wisdoms (Plural of لُبّ) · سَدِيد Upright – Firm – Strong · ظَنّ Guess – Conjecture · قِسْط Justice · مُنْكَر Bad/evil deed – Evil · قُولُوا You all speak – You all say (Imperative) · كُونُوا You all be (Imperative) · لَا تَأْكُلُوا You all do not eat – You all do not consume (Imperative) · يَأْمُرُ (He) commands/orders/enjoins – (He) will command/order/enjoin · يَأْمُرُونَ They command/order/enjoin – They will command/order/enjoin · يَقُومُ (He/it) rises/stands up – (He/it) will rise/stand up · يَنْهَوْنَ They forbid/prohibit – They will forbid/prohibit

**Lesson 25 – Unbelief and Unbelievers (32)**
آبَاء Fathers · اَنْتُمْ You(all) · اِنْسَان Human – Mankind · اَوَّلِينَ – اَوَّلُونَ Predecessors – First ones (Plural of اَوَّل) · جَوَاب Answer · حَلَال Permissible · دُعَاء Prayer – To call · شَرّ Worst – Worse – Bad – Evil · فَتْح Victory · كُفَّار Disbelievers (Plural of كَافِر) · نَصْر Help · نَصِيب Profit – Share · دَوَابّ Beasts – Animals (Plural of دَابَّة) · سَعِير Blaze – Ablaze fire · ضَلَال State of being misled · لَنْ Never · رَزَقَ (He) provided – (He) gave sustenance · ضَلُّوا They are misled · كَسَبُوا They earned · اَعْتَدْنَا We prepared · اُقْتُلُوا You all kill (Imperative) · تَشْهَدُونَ You all testify – You all will testify · تَكْفُرُونَ You all disbelieve/Reject – You all will disbelieve/Reject · تُؤْمِنُونَ You all believe – You all will believe · صَدُّوا They prevented – They held back · لَا يَحْسَبَنَّ (He) does not suppose at all · لَمْ يُؤْمِنْ (He) did not believe · لِيَزْدَادُوا So that they increase · مَاتُوا They died · نُمْلِی We give respite – We will give respite · يَغْفِرُ (He) forgives – (He) will forgive · يَفْعَلُ (He) does – (He) will do

**Lesson 26 – Polytheism and Polytheists (36)**
اَحْزَاب Factions – Groups · اَنَا I · اِنْس Humans · بَشَر Human being · بَلْ Rather – But · جِنّ Jinn · جَهَنَّم Hell · ثَمُود (The people of) Thamud · ذُرِّيَّة Descendants – Offspring · شَرِيک Partner · شُرَكَاء Partners (Plural of شَرِيک) · عِبَادَة Worship · عَمَل Act · اَنْصَار Helper *(as printed)* · مَأْوَىٰ Place – Dwelling – Abode · وَلَد Son · هَلْ (Question) · مِثْل Like · مُجْرِمِينَ – مُجْرِمُونَ Guilty ones · مُشْرِكَات Those women who ascribe partners to Allah – Polytheist women · مُنَافِقَات Hypocrite women · مُنَافِقِينَ – مُنَافِقُونَ Hypocrite men · مُؤْمِنَات Faithful/believing women · اِتَّخَذَ (He) has taken – (He) took · مَنْ كَانَ يَرْجُوا Whoever expects – Whoever hopes · كَفَرَ (He) rejected faith – (He) disbelieved – (He) was ungrateful · لَمْ يَتَّخِذْ (He) did not take – (He) has not taken · فَلْيَعْمَلْ Then (he) should work/act – Then let (him) work/act · لَمْ يَكُنْ Was not – Is not · يَتُوبُ (He) repents – (He) accepts repentance/forgives · يُشْرِكُ (He) ascribes partner – (He) takes partner · يُشْرَكَ بِهِ Partner be ascribed to him · يُشْرِكُونَ They ascribe partners – They take partner · يُعَذِّبُ (He) will punish – (He) punishes · كَذَّبَتْ (She/it) denied · يُكَذِّبُ (He) denies – (He) will deny

**Lesson 27 – Hypocrisy and Hypocrites (36)**
بَلَىٰ Yes · جَامِع Gatherer – One who gathers · خَزَائِن Treasures (Plural of خَزِينَة) · دَاوُود Hazrat Daawud(AS) · سُلَيْمَان Hazrat Sulaymaan(AS) · سَمَاء Sky · شَهَادَة Manifest – Perceptible – Witness · سُفَهَاء Fools (Plural of سَفِيه) · غُرُور Delusion · كَاذِبِينَ – كَاذِبُونَ Liars · مُقِيم Lasting · عَاقِبَة End – Outcome · عِزَّة Honor · مَاءً Water · مَرَض Sickness · مُصْلِحُونَ – مُصْلِحِينَ Reformers · مُفْسِدُونَ – مُفْسِدِينَ Corrupters – Agents of corruption · نَبَات That which grows · يَشْعُرُونَ They realize – They will realize · يَشْهَدُ (He) bears witness – (He) will bear witness · يَفْقَهُونَ They understand – They will understand · يَقُولُ (He) says – (He) will say · اِسْتَكْبَرْتَ You acted arrogantly · زَادَ (زَادَتْ) (He) increased ((She) increased) · كُنْتَ You were · لَا تُفْسِدُوا You all do not cause corruption · لَعَنَ (He) cursed · نَشْهَدُ We bear witness – We will bear witness · يَكْذِبُونَ They all deny – They all will deny · كَذَّبْتَ You denied [Lesson 20 – كَذَّبُوا] · هَدَيْنَا We guided [Lesson 14 – هَدَىٰ] · يَعْلَمُ (He) knows – (He) will know [Lesson 13 – يَعْلَمُونَ] · آمَنَّا We have faith – We have believed [Lesson 21 – آمَنَ] · اَخْرَجْنَا We brought forth – We brought out [Lesson 19 – اَخْرَجَ] · جَاءَتْ (She/it) came [Lesson 10 – جَاءَ] · جِئْنَا بِ We brought [Lesson 16 – جِئْتُ بِ]

**Lesson 28 – Transgression and Disobedience (26)**
بُيُوت Houses (Plural of بَيْت) · حَتَّىٰ Till – Until · حَرَام Sacred – Prohibited · رَجُل Man · شَدِيد Severe · فَاسِق Transgressor · قِيَام (Means of) Firmness/stabilization · كَعْبَة Ka'aba · مَلَائِكَة Angels (Plural of مَلَک) · نِسَاء Women · اَنْعَام Cattles – Quadrupeds · بَرِیءٌ Absolved – Free (of responsibility) · جُلُود Skins · حَاكِمِينَ Judges · خَسَارًا Loss · قَالَتْ (She) said [قَالَ – 5] · يَكْفُرُ (He) defies/denies – (He) becomes unbeliever [يَكْفُرُونَ – 20] · اَنْسَىٰ (He) made them forget · تَعْمَلُونَ You all do – You all perform · تَوَكَّلْ You put your trust (Imperative) · عَصَوْا They disobeyed · لَا تَكُونُوا You all do not be · لَمْ يَزِدْ (He) did not increase – (He) did not add · نَسُوا They forgot · يَسْتَوُونَ They are equal · يَعْصِ (يَعْصِی) (He) disobeys

**Lesson 29 – Invitation to piety (32)**
اِيَّاكُمْ You (plural) · حُدُود Bounds / Boundaries · ذُنُوب Sins · شَفِيع Intercessor · عَاد The people of Aad · غَافِل Oblivious – Unaware · قُوَّة Strength – Power · مَسْجِد Masjid · مَكَان Place · وُجُوه Faces · هُود Hazrat Hud(AS) · ذٰلِكُمْ That · لَيْسَ Not · يُحْشَرُونَ They will be gathered – They will be mustered · يُحْشَرُوا They be mustered – They be gathered · يَخْلُقُونَ They create [يَخْلُقُ – 13] · اَسْئَلُ I ask · اُوتُوا They were given · تَفَرَّقَ بِ (He) separates – (He) separated · خُذُوا You all take (Imperative) · لَا تَتَّبِعُوا You all do not follow (Imperative) · لَا تَقْرَبُوا You all don't approach (Imperative) · وَصَّىٰ (He) enjoined · وَصَّيْنَا We enjoined · يُبَيِّنُ (He) clarifies – (He) expresses · يَتَّقُونَ They become (God) wary · يَقُولُونَ They say [يَقُولُ – 27] · يَخَافُونَ They fear · يَدْعُونَ They call · يَظْلِمُونَ They do injustice – They oppress · يَعْمَلُونَ They do – They perform · يَكْسِبُونَ They earn

**Lesson 30 – Effects and blessings of Piety (1) (37)**
اَصْل Root · اَصْوَات Voices · لُوط Hazrat Lut(AS) · تَبْدِيل Altering · تَقْوَىٰ God wariness – Piety · ثَوَاب Reward · زَاد Provision · شَجَرَة Tree · شَعَائِر Sacraments · عِلْم Knowledge · عَنْكَبُوت Spider · فَرْع Branch · قَرِيب Near – Close · كَلِمَات Words · كَلِمَة Word · كَيْفَ How · اَتْقَىٰ Most God wary · اَقْرَب Nearer – Nearest – Closer – Closest · اَكْرَم Noblest – Most honored · اُنْثَىٰ Female · ذَكَر Male · مَثُوبَة Reward · مَوْت Death · مَيِّت Dead · وَيْل Woe · ضَرَبَ (He) hit [ضَرَبْنَا – 10] · اِعْدِلُوا You all be just – You all be fair · اَمَرَ (He) commanded · اِمْتَحَنَ (He) tested · تَزَوَّدُوا You all take provisions (Imperative) · تَوَلَّىٰ (He) turned away · رَاَيْتَ You saw · كَذَّبَ (He) lied – He denied · لَمْ تَرَ You did not see · يَرَىٰ (He) sees · يُعَظِّمُ (He) venerates · يَغُضُّونَ They lower

**Lesson 31 – Effects and blessings of Piety (2) (29)**
اِسْحٰق Prophet Is'haaq(AS) · اِسْمٰعِيل Prophet Ismaail(AS) · اَوْلَاد Children (Plural of وَلَد) · بَرَكَات Blessings · حُسْن Good – Goodness – Beauty · عَهْد Treaty – Covenant · فِتْنَة Test – Trial · قُرَىٰ Towns (Plural of قَرْيَة) · يَعْقُوب Prophet Ya'qoob(AS) · يُوسُف Prophet Yusuf(AS) · حَسْب Suffice – Sufficient · حَيْثُ¹ Whence · ذُو – ذَا – ذِی Possessor – Bearer · سَيِّئَات Misdeeds – Sins (Plural of سَيِّئَة) · مَاذَا What is it..? · مَخْرَج Way out · يُسْر Ease · آتَىٰ (He) gave · يَجْعَلُ (He) appoints – (He) made – (He) will appoint – (He) will make [جَعَلَ – 7] · يَرْزُقُ (He) provides – (He) will provide [رَزَقْنَا – 22] · اِعْلَمُوا You all know (Imperative) · اِنْ تَتَّقُوا If you acquire piety · اِنْ تُؤْمِنُوا If you believe · تُفْلِحُونَ You all be felicitous/successful – You all will be felicitous/successful · فَتَحْنَا² We opened – We have opened · لَا يَحْتَسِبُ (He) does not reckon – (He) does not imagine · يَتَّقِ (يَتَّقِی) (He) is Godwary · يُكَفِّرُ (He) conceals/covers – (He) absolves (sins) · يَتَوَكَّلْ (He) puts his trust – (He) will put his trust

**Lesson 32 – The pious ones (28)**
اَرْحَام Relatives · اَنْتَ You · اَيام Days *(printed without shadda)* · بَعِيد Distant · دِيَار Homes – Homeland · زَوْج Mate – Spouse · سِحْر Magic · ضِيَاء Light · فَسَاد Corruption – Mischief · مَقَام Place · آمِنِينَ – آمِنُونَ (Those who are) in security/safety (Plural of آمِن) · اَخِلَّاء Friends (Plural of خَلِيل) · اِنْ Not – No · اَنْبَاء Accounts – Reports (Plural of نَبَأ) · عُلُوّ Domineer – Superiority · عُيُون Springs – Eyes (Plural of عَيْن) · مَعْدُودَات Appointed – Fixed (Plural of مَعْدُودَة) · نَعِيم Blessings – Bliss · تَعْلَمُ You know [يَعْلَمُ – 27] · جَعَلُوا They appointed [جَعَلَ – 7] · نَجْعَلُ We shall appoint – We shall place [جَعَلْنَا – 7] · اُدْخُلُوا You all enter · اُزْلِفَتْ (She/it) will be brought near · اِصْبِرْ Be patient · لَنْ تَنْفَعَ (She/it) will not avail – (She/it) will not benefit · نُوحِي We reveal · يُرِيدُونَ They desire – They seek · يُورِثُ (He) gives inheritance

### Notes, footnotes and grammar remarks in Book 3 (not plain word list)
- **New in Book 3 – cross-references in the word list (L27–32).** 17 rows print a related word from an earlier lesson in brackets, e.g. كَذَّبْتَ [Lesson 20 – كَذَّبُوا], قَالَتْ [قَالَ – 5]. All 17 point to the right lesson in my Book 1–3 notes. They are hints, not extra words (not counted).
- **L22 fn 1 (p. 31):** مَا كَانَ in 33:36 shows the believers have no right to choose once Allah and His Prophet (SAWS) have decided; so "(any)" is added before "choice".
- **L22 fn 2–3 (pp. 25–26, 31–32):** "This ayat is in continuation to the previous ayat in Surah Muhammad (SAWS)."
- **L23 fn (pp. 38, 43):** "It can also be translated as 'VAST'" – on the "my earth (is) vast" verses (29:56 / 39:10). The Arabic word it marks was not image-checked.
- **L23 word list:** لِمَ is shown as لِ + مَا = "For what? – Why?".
- **L24 fn 1:** أُولِي الْأَلْبَاب = "those who possess intellect".
- **L24 fn 2 (p. 56):** يَقُومُ literally "He rises/stands up", but in 57:25 it means "Establish", just as يُقِيمُونَ الصَّلَاة = "They establish prayers".
- **L25 fn 1 (p. 69):** وَ has several meanings; one is a **state of being** (وَأَنْتُمْ تَشْهَدُونَ = "While you all yourselves testify"). *(Same as Book 2 L15 fn 3.)*
- **L26 (p. 83):** a footnote number 1 is placed on the وَ of وَهُمْ مُشْرِكُونَ (12:106, "except in the state of ascribing partner"), but the footnote line is **blank** in the book (image-checked).
- **L26 fn 2 (p. 86):** "This ayat is in continuation with the previous ayat."
- **L31 fn 1:** حَيْثُ has several meanings; in 65:3 it means "Whence".
- **L31 fn 2:** فَتَحْنَا in 7:96 means "We **would have** opened", because it is the "then" part of a past "if-then" sentence. Example: "If you had informed me before, (then) I would have brought money." *(Links to Book 2 L12 fn on لَو.)*
- **Two forms in one row:** هَادٍ (هَادِی), يَتَّقِ (يَتَّقِی), يَعْصِ (يَعْصِی) – a shortened form with the full form in brackets; زَادَ (زَادَتْ) masc with fem in brackets.

### Same Arabic word in more than one place (rule 4)
**Book 3 word that is also in Book 2 (same form):**
- سَمَاء: Book 2 L19 "Heaven"; Book 3 L27 "Sky". → keep in Book 2 L19 with both meanings?
- مُؤْمِنَات: Book 2 L19 "Believing women"; Book 3 L26 "Faithful/believing women". → keep in Book 2 L19?
- اِنْ: Book 2 L16 "If"; Book 3 L32 "Not – No". → keep in Book 2 L16 with both meanings?

**Book 3 word that is also in Book 4 (meaning differs):**
- يَكْفُرُ: Book 3 L28 "(He) defies/denies – (He) becomes unbeliever"; Book 4 L24 "He disbelieves".
- اَمَرَ: Book 3 L30 "(He) commanded"; Book 4 L20 "He ordered" (L24 يَأْمُرُ "He commands").
- يَعْمَلُ: Book 3 L21 "(He) does"; Book 4 L24 "He performs".
- اِسْتَكْبَرْتَ: Book 3 L27 "You acted arrogantly"; Book 4 L23 lists اِسْتَكْبَرْتَ in its exercise, with اِسْتَكْبَرَ = "He was proud".
- Same meaning in both (no conflict): آمَنَ، كَفَرَ، رَزَقَ، يَنْصُرُ، يَجْعَلُ، يَعْلَمُ، يَفْعَلُ، يَقُولُ، ضَرَبَ، اِمْتَحَنَ، عِلْم، يَفْقَهُونَ (B4 L25), and the plural pairs كُفَّار/كَافِر، بُيُوت/بَيْت، مَيِّت (B4 L12), زَوْج (B4 L12), عَيْن → عُيُون (B4 L9–10).
- **Book 3 L29 lists إِيَّاكُمْ = "You (plural)".** Normally كُمْ is masculine; this supports Book 4 Question 1 (the L16 table row looks swapped).

**Related forms – different entries (not merges):** آمَنَ (L21) / آمَنَّا (L27) / تُؤْمِنُونَ (L25) / لَمْ يُؤْمِنْ (L25) / اِنْ تُؤْمِنُوا (L31) · عَمِلَ، يَعْمَلُ (L21) / عَمَل (L26) / فَلْيَعْمَلْ (L26) / تَعْمَلُونَ (L28) / يَعْمَلُونَ (L29) · اَحْسَنَ (L21) / اَحْسَنُوا (L23) / اِحْسَان (L24) / حُسْن (L31) · كَذَّبَتْ، يُكَذِّبُ (L26) / كَذَّبْتَ، يَكْذِبُونَ (L27) / كَذَّبَ (L30) · ضَلَّ (L23) / ضَلَال، ضَلُّوا (L25) · شَرِيک، شُرَكَاء، يُشْرِكُ، يُشْرَكَ بِهِ، يُشْرِكُونَ، مُشْرِكَات (all L26) · يَشْهَدُ، نَشْهَدُ، شَهَادَة (L27) / تَشْهَدُونَ (L25) · مُفْسِدُونَ، لَا تُفْسِدُوا (L27) / فَسَاد (L32) · تَوَكَّلْ (L28) / يَتَوَكَّلْ (L31) / فَلْيَتَوَكَّلِ (L22) · تَقْوَىٰ، اَتْقَىٰ (L30) / يَتَّقُونَ (L29) / يَتَّقِ، اِنْ تَتَّقُوا (L31) · وَلَد (L26) / اَوْلَاد (L31) · كَلِمَة / كَلِمَات (L30) · مَوْت / مَيِّت (L30) / مَاتُوا (L25) · يُحْشَرُونَ / يُحْشَرُوا (L29) · وَصَّىٰ / وَصَّيْنَا (L29) · يَأْمُرُ / يَأْمُرُونَ (L24) / اَمَرَ (L30) · قَالَتْ (L28), يَقُولُ (L27), يَقُولُونَ (L29), تَقُولُونَ (L23), قُولُوا (L24) · and from Books 1–2: قُلُوب / قَلْب (B2 L14), كُفَّار / كَافِرِين (B2 L15), اَنْصَار / نَصِير (B2 L13), خَيْرَات / خَيْر (B2 L18), كَبِير / اَكْبَر (B2 L19), سَبِيل / سُبُل (B1 L10), يَتُوبُ / تُوبُوا (B1 L4), كُتِبَ / كَتَبَ (B2 L17).

**Look-alikes to drill:**
- سَدِيد Upright – Firm (L24) vs شَدِيد Severe (L28).
- زَاد Provision (L30) vs زَادَ (He) increased (L27).
- اَحْسَنَ (He) made excellent (L21) vs اَحْسَن Best (B2 L11).
- كُتِبَ is prescribed (L23) vs كَتَبَ (He) wrote (B2 L17).
- خِيَرَة Choice (L22) vs خَيْرَات Blessings (L22).
- مَلَائِكَة Angels (plural of مَلَک) (L28) vs مَلِك Sovereign (B2 L13).
- كَذَّبَ (He) lied – denied vs يَكْذِبُونَ They all deny vs يُكَذِّبُ (He) denies.
- اَقْرَب Nearer – Nearest (L30) vs أَوْلَىٰ Nearest (B1 L6).
- **Same English, several Arabic:** "Reward" = اَجْر (L21), ثَوَاب، مَثُوبَة (L30) · "Justice" = عَدْل، قِسْط (both L24) · "Word" = قَوْل (L21), كَلِمَة (L30) · "Place" = مَأْوَىٰ (L26), مَكَان (L29), مَقَام (L32) · "Blessings" = خَيْرَات (L22), بَرَكَات (L31), نَعِيم (L32), and نِعْمَة "Blessing" (B1 L7) · "Near" = عِنْدَ (L21), قَرِيب (L30) · "Not" = لَيْسَ (L29), اِنْ (L32), لَا (B1 L2), مَا (B1 L8) · "Light" = ضِيَاء (L32), نُور (B1 L7) · "Helper" = اَنْصَار (L26), نَصِير (B2 L13) · "Sin(s)" = اِثْم (L24), ذُنُوب (L29), سَيِّئَات (L31) · "Like" = مِثْل (L26), کَ (B2 L17) · "Question" = هَلْ (L26), أَ (B2 L13) · "Loss" = خَسَارًا (L28), خُسْرَان (B2 L18) · "Children" = اَوْلَاد (L31), بَنُون (B2 L18), بَنِي (B1 L7) · "You" = اَنْتَ (L32), اَنْتُمْ "You(all)" (L25), اِيَّاكُمْ "You (plural)" (L29) · "Human" = اِنْسَان (L25), بَشَر، اِنْس (L26) · "Hell" = جَهَنَّم (L26), نَار (B2 L15) · "(He) does" = يَعْمَلُ (L21), يَفْعَلُ (L25) · "Good" = مَعْرُوف (L24), حُسْن (L31), حَسَنَة (B1 L6).

### Links between Book 3 and Book 4 (verb-person drill material)
Book 3 adds many book-given forms for the Book 4 L17–25 drill:
- **She (L18 rule, +تْ):** كَذَّبَتْ (L26), زَادَتْ (L27), جَاءَتْ (L27), قَالَتْ (L28), اُزْلِفَتْ (L32).
- **You (L20, +تَ):** اِسْتَكْبَرْتَ، كَذَّبْتَ، كُنْتَ (L27), رَاَيْتَ (L30).
- **You all (L21, +تُمْ):** اِهْتَدَيْتُمْ (L23).
- **We (L22, +نَا):** رَزَقْنَا (L22), اَعْتَدْنَا (L25), هَدَيْنَا، آمَنَّا، اَخْرَجْنَا (L27), وَصَّيْنَا (L29), فَتَحْنَا (L31).
- **They (L19, +وا):** هَادُوا (L21), اَحْسَنُوا (L23), ضَلُّوا، كَسَبُوا، صَدُّوا، مَاتُوا (L25), عَصَوْا، نَسُوا (L28), جَعَلُوا (L32).
- **He does / They do (L24–25):** يَعْمَلُ، يَجْزِی (L21), يَنْصُرُ، يَخْذُلُ (L22), يَضُرُّ (L23), يَأْمُرُ / يَأْمُرُونَ (L24), يَغْفِرُ، يَفْعَلُ (L25), يَتُوبُ / يُشْرِكُونَ (L26), يَشْهَدُ، يَقُولُ (L27) / يَقُولُونَ (L29), يَرَىٰ (L30), يَجْعَلُ، يَرْزُقُ (L31).
- **You all do / will do:** تَعْبُدُونَ، تَفْعَلُونَ، تَقُولُونَ (L23), تَشْهَدُونَ، تَكْفُرُونَ، تُؤْمِنُونَ (L25), تَعْمَلُونَ (L28), تُفْلِحُونَ (L31).
- **We do / will do:** نُدْخِلُ، نَنْصُرُ (L21), نُمْلِی (L25), نَشْهَدُ (L27), نَجْعَلُ، نُوحِي (L32).
- **Pronouns (B4 L13–16):** اَنَا (L26), اَنْتَ (L32), اَنْتُمْ (L25), إِيَّاهُ، إِيَّایَ (L23), إِيَّاكُمْ (L29).

### Ideas for the app from Book 3 (nothing added)
- Same quiz modes as Books 1–2. Ex 1A "sets of 3" fit a "match 3" round; Ex 2B (English → Arabic phrase) fits the English → Arabic mode.
- Show the book's own **[Lesson N]** cross-references as a "related word" hint and link to that lesson.
- L25–29 Ex 4 (blanks in the English) suits a "complete the translation" mode, using the book's answers where printed.
- Footnotes above as tips (مَا كَانَ "(any) choice", يَقُومُ "Establish", وَ "while", حَيْثُ "Whence", فَتَحْنَا "would have opened").

---

## Book 4 – Language of the Qur'an (grammar)

**Source file:** `004_Language_of_Q_English_WF_Final.pdf`. It has 75 PDF pages. Translated by Sheikh Ali Hemani and Sheikh Salman Bhojani. This is the Ma'aref Learning Academy × World Federation edition for the International Qur'an Competition "هَلْ مِنْ مُدَّكِرٍ".

**How it was checked**
- I read all the text with a text tool.
- I checked Arabic against page images for Lessons 1, 2, 7, 8, 9, 10, 11, 22, 23, 24 and 25, and for the Lesson 16 pronoun table.
- Lessons 3–6 and 12–21 come from the text copy only. Their Arabic extracted readably, but harakat can be slightly out of order. Check these against the book before they go into the app.
- Page numbers below are **PDF page numbers**.

**Spelling note for the app:** the book often uses Persian letter forms, ک (kaf) and ی (ya), for example فی, مُوسی, ماضی, کان. When the app compares answers, it should treat ک = ك and ی = ي as the same letter.

### Front matter (pp. 1–7)
- p. 3: note on the collaboration (free for circulation, not for commercial use; imaaref.com).
- pp. 5–7: Introduction. It gives the hadith "The best of you are those who learn the Qur'an and teach it", plus course statistics:
  - about 78,000 words in the Qur'an; the course teaches 1,000+ words (750 commonly repeated);
  - those words cover about 61,000 of the 78,000 (about 78%);
  - **32 lessons**, each with a word list, an exercise and translation of verses;
  - 16 lessons ≈ 50,000 words (65%), 32 lessons ≈ 61,000 words (78%);
  - recommended pace: one lesson per week.

### Lesson list

| # | Title (as in book) | PDF pages | Exercise |
|---|---|---|---|
| 1 | Types of words | 8–10 | – (note + examples only) |
| 2 | (no title – exercise only) | 11–12 | Classify 32 words as فِعل / اِسم / حَرف |
| 3 | Types of Verb (فِعل) | 13–14 | Sort 14 verbs: Madhi or Mudhare'a |
| 4 | Particles (حُرُوف) | 15–16 | – |
| 5 | Root Words and Familial Groupings | 17–20 | Put 27 words into 6 families |
| 6 | Root of the words | 21–22 | Write the original letters for 5 families |
| 7 | Similar Structure (کلمات هم‌وزن) | 23–24 | – |
| 8 | Similar Structure (وزن کلمات) | 25–28 | Find the structure (وزن) of 16 words |
| 9 | Masculine and Feminine (مُذَکَّر و مُؤَنَّث) | 29–32 | (1) Identify masc/fem, 10 nouns; (2) feminine → masculine, 8 nouns |
| 10 | Singular, Dual and Plural | 33–36 | Make the dual (Musanna) of 8 nouns |
| 11 | Plural Nouns (جَمع) | 37–39 | Fill masc/fem singular & plural for 10 nouns |
| 12 | Types of Plurals | 40–41 | Pair singular ↔ broken plural (14 words) |
| 13 | Pronoun – ضَمِیر | 42–44 | Find attached/detached ضمير in 9 expressions |
| 14 | *(no lesson number printed)* Detached Pronouns – ضمیر منفصل | 45–47 | Analyse ضمير in 10 expressions (table) |
| 15 | Attached pronouns – ضمیر متصل | 48–49 | Analyse ضمير in 12 expressions (table) |
| 16 | Objective Pronoun – ضمیر مفعولی | 50–52 | Mark attached/detached object pronouns, 7 expressions |
| 17 | Past Tense (فِعل ماضی) – person | 53–54 | Give the type of 8 verbs |
| 18 | Past Tense – غائب مفرد (masc/fem) | 55–57 | Make the feminine of 8 verbs |
| 19 | Past Tense – غائب جمع | 58–59 | Make the plural of 11 verbs |
| 20 | Past Tense – مخاطب مفرد مذکر | 60–62 | Make "you" forms of 11 verbs + meanings |
| 21 | Past Tense – مخاطب جمع مذکر | 63–65 | Ex 1: 5 verbs; Ex 2: fill blanks (5 rows) |
| 22 | Past Tense – فعل ماضی متکلّم | 66–68 | Ex 1: 3 verbs; Ex 2: 5 verbs (I / We) |
| 23 | Past Tense – verbs with more than 3 letters | 69–70 | Ex 1: full table, 5 verbs; Ex 2: 6 verbs |
| 24 | Present and Future Tense (فِعل مُضارِع) | 71–73 | Past → مضارع, 7 verbs |
| 25 | Present and Future Tense – plural | 74–75 | 8 verbs across 4 forms |

**Note:** the exercises have **no answer key**. Only the first row is sometimes filled in as a sample.

### Rules (short form) with the book's examples

**Lesson 1 – Types of words**
- Arabic has 3 kinds of word: **فِعل** (verb), **اِسم** (noun), **حَرف** (particle).
  - فِعل has its own meaning plus a time (past, present, future).
  - اِسم has its own meaning and no time. It is often a person, place or thing.
  - حَرف has no meaning on its own. It connects nouns and verbs.
- Verbs: أَرْسَلْنَا We sent · أَنْذِرْ warn · اُعْبُدُوا worship (you all) · بَعَثْنَا We raised · أَنْزَلْنَا We revealed · يُسَلِّطُ gives authority to
- Nouns: شُعَيْب Shu'ayb · رُسُل Messengers · شَيْء Thing · طَاغُوت Rebels · كَ You · هُمْ they · شَاهِد Witness · كِتَاب Book
- Particles: مِن From · فِي In · إِلَىٰ To/towards · لِ For · فَ So/then · إِنَّ Certainly · لَ Certainly
- **Note:** any word with **tanween** (ـٌ ـٍ ـً) or **ال** is an اِسم. Examples: رَسُولٌ، شَاهِدًا، قَدِيرٌ، أَمِينٌ · (ال + بَيِّنَات) الْبَيِّنَات · (ال + كِتَاب) الْكِتَاب

**Lesson 2 – Exercise only**
- 32 words to classify: قَالَ، اُعْبُدُوا، اللّٰهُ، اِتَّقُوا، النَّاس، اِتَّبِعُوا، النَّبِيّ، آمَنُوا، كُم، اُسْوَةٌ، اُذْكُر، عَظِيماً، الْحِكْمَة، الْكِتَاب، فِي، كَانَ، صِدِّيقاً، نَبِيّاً، مَا كَانَ، يَهُودِيّاً، حَنِيفاً، مُسْلِماً، فَ، آتَيْنَا، الْمُسْلِمِينَ، مَرْيَم، سَلَام، الْمُؤْمِنِين، اِصْطَفَىٰ، نُوحاً، وَ، الْعَالَمِين، أَخَذْنَا، النَّبِيِّينَ، هُم، مِن، كَ، إِلٰهُ، مُوسَىٰ، مُلْكاً
- Samples given: الْمُؤْمِنِين = اِسم · أَخَذْنَا = فِعل · مِن = حَرف

**Lesson 3 – Types of verb** *(text copy)*
- **ماضی (past):** the act happened in the past. Examples: خَلَقَ [He] created · أَرْسَلْنَا we sent
- **مضارع (present/future):** the act happens now or in the future. Examples: يَشَاءُ [he] wishes · نَعْبُدُ we worship
- Exercise verbs: يَتَفَكَّرُونَ، يَعْقِلُونَ، نَسْتَعِينُ، آمَنُوا، يَهْدِي، أَرْسَلْنَا، أَنْزَلْنَا، بَعَثْنَا، يُسَلِّطُ، اِصْطَفَىٰ، أَخَذْنَا، آتَيْنَا، سَمَّىٰ، جَعَلَ

**Lesson 4 – Particles** *(text copy)*
- A حَرف does not complete its meaning alone.
  - مِن, إِلَىٰ: a **noun** must follow. مِنْ عِبَادِنَا From our servants · إِلَىٰ فِرْعَوْنَ to/towards Pharaoh
  - أَن ("that"): a **verb** must follow. أَنْ يَشَاءَ that he wishes

**Lesson 5 – Root words and families** *(text copy)*
- Many words come from one **root word**. Words in the same family share its letters (English: Work/Worker/Workman/Worked).
- Sets: عِلْم، عَالِم، مَعْلُوم، يَعْلَمُون · خَلْق، خَالِق، مَخْلُوق، يَخْلُقُون · ذِكْر، ذَاكِر، مَذْكُور، يَتَذَكَّرُون
- عِلْم = knowledge, خَلْق = creation, ذِكْر = remembrance. The common letters are ع ل م.
- Exercise families: عَقْل · عَبْد · خَلْق · سَلَام · رَحْم · رَسُول (27 words)

**Lesson 6 – Root (original) letters** *(text copy)*
- The letters repeated in every word of a family are the **original letters (حروف اصلی)**, also called the root (ریشه). Letters added to them are **additional letters (حروف زائد)**.
- Example: حَمْد – حَامِد – مَحْمُود. Root ح م د. حامد adds ا; محمود adds م and و.
- Exercise families:
  1. عَالِم، مَعْلُوم، يَعْلَمُ، عَلِيم (answer given: علم)
  2. مُلْك، مَالِك، يَمْلِكُ، مُلُوك
  3. نَعْبُدُ، عَابِدُون، عَبْد، يَعْبُدُون
  4. بَصِير، مُبْصِرَة، بَصَر، بَصَائِر
  5. تَصْدِيق، صَادِق، صَدَقَ، مُصَدِّقاً

**Lesson 7 – Similar structure (کلمات هم‌وزن)**
- Words with **different** root letters but the **same harakat and the same additional letters** sound alike. They are "words of similar structure". They are NOT one family.
- Group 1: خَالِق – رَازِق – عَالِم – فَالِق – سَاجِد. Extra ا after the 1st letter. Roots: (خ ل ق)(ر ز ق)(ع ل م)(ف ل ق)(س ج د).
- Group 2: مَحْمُود – مَعْرُوف – مَظْلُوم – مَنْصُور – مَنْقُوص. م at the start, و before the last letter.
- Group 3: رَحِيم – عَلِيم – بَصِير – خَبِير – مَجِيد. ی before the last letter.

**Lesson 8 – Finding the structure (وزن)**
- Replace the 1st, 2nd and 3rd original letters with **ف، ع، ل**. Keep the additional letters and the harakat. The result is the **structure** of the word.
  - رَازِق، عَالِم، مَالِك → **فَاعِل**
  - مَحْمُود، مَنْصُور، مَيْسُور → **مَفْعُول**
  - عَلِيم، حَلِيم، خَبِير → **فَعِيل**
- Exercise (word / root): كَفَرُوا ك‑ف‑ر (answer given: **فَعَلُوا**) · خَتَمَ · اَلِيم · خَالِق · نَاصِرِين · حَمِدَ · عَظِيم · رَحْمَان · كَافِرُونَ · نَعْبُدُ · اَنْعَمْتَ · مَغْضُوب · كِتَاب · رَزَقْنَا · مُفْلِحُونَ · صِرَاط

**Lesson 9 – Masculine and feminine**
- **اسم مُذَکَّر** is used for men and male animals: مُؤْمِن believing man · حَسَن good man · صَالِح righteous man · كَافِر unbelieving man · اَسَد lion
- **اسم مُؤَنَّث** is used for women and female animals: مُؤْمِنَة · حَسَنَة · صَالِحَة · كَافِرَة · نَعْجَة female sheep
- Many feminines = masculine **+ ة**: مُؤْمِن + ة = مُؤْمِنَة · مُسْلِم + ة = مُسْلِمَة
- **Useful tip:** things that are not people or animals are still treated as masc or fem. These are **مُذَکَّر مجازی / مُؤَنَّث مجازی** (metaphorical). Examples: حَجَر stone, شَمْس sun, قَمَر moon, فَاكِهَة fruit, عَيْن eye/spring. **شَمْس is feminine; قَمَر is masculine.**
- Ex 1 (identify): بَعُوضَة، الْعِجْل، الرَّسُول، السَّارِكَة (sic), مُشْرِكَة، الصِّرَاط، الْآخِرَة، الصَّلَاة، عَظِيم، الْحِجَارَة
- Ex 2 (fem → masc): الْقَانِتَة، الصَّائِمَة، الذَّاكِرَة، الصَّابِرَة، الْحَافِظَة، الْمُتَصَدِّقَة، الْمُسْلِمَة، الصَّالِحَة

**Lesson 10 – Singular, dual, plural**
- **مُفرَد** = one: مُؤْمِن a believing man, كَافِر an unbeliever
- **مُثَنّٰی** = two: مُؤْمِنَانِ two believing men
- **جَمع** = more than two: مُؤْمِنُونَ believing men
- **Making the dual:** give the last letter a **fatha**, then add **ـانِ** or **ـيْنِ**. Examples: مُؤْمِن → مُؤْمِنَانِ / مُؤْمِنَيْنِ · كَافِر + انِ = كَافِرَانِ
- Exercise: وَالِد (sample: وَالِدَانِ – وَالِدَيْنِ), شَهِيد، مُؤْمِن، نَجْد، عَيْن، قَلْب، يَد، مُسْلِم

**Lesson 11 – Plural nouns (regular)**
- **Masculine plural:** add **ـُونَ** or **ـِينَ**. عَالِم → عَالِمُونَ / عَالِمِينَ
- **Feminine plural:** remove **ة**, then add **ات**. عَالِمَة − ة + ات = عَالِمَات
- Exercise: the sample row is الصَّالِح → الصَّالِحُونَ – الصَّالِحِينَ · الصَّالِحَة → الصَّالِحَات. Then: الْفَاسِق، الْحَافِظ، الْمُسْلِم، التَّائِب، الْعَابِد، الْكَافِر، الطَّيِّب، الْخَبِيث، الْمُسْتَغْفِر

**Lesson 12 – Types of plurals** *(text copy)*
- **Regular (Jam'a-e-Saalim)** plurals have the plural endings (ـونَ / ـينَ / ـات). Masc: مُؤْمِنُون – مُؤْمِنِين. Fem: مُؤْمِنَات.
- **Irregular / broken (Jam'a-e-Mukassar)** plurals have no plural ending, and the singular's shape changes:
  - بُيُوت ← بَيْت
  - مَوْتَىٰ ← مَيِّت
  - أَوْلِيَاء ← وَلِيّ
  - شَيَاطِين ← شَيْطَان
- Exercise words: مَوْتَىٰ، شَيَاطِين، أَنْبِيَاء، أَزْوَاج، نَبِيّ، كُفَّار، زَوْج، رُسُل، مَيِّت، أَوْلِيَاء، رَسُول، شَيْطَان، وَلِيّ، كَافِر (sample: مَوْتَىٰ ← مَيِّت)

**Lesson 13 – Pronoun (ضمیر)** *(text copy)*
- A ضمیر replaces a noun so that the noun is not repeated. The English example paragraph is about Imam 'Ali (AS) and his brother Ja'far.
- Seen so far:
  - ـهِ in آيَاتِهِ He/His/Him
  - هُوَ in هُوَ اللّٰهُ He
  - كُمْ in جَاءَكُمْ You (all)
  - كَ in عَلَيْكَ You
- **Detached (ضمیر منفصل)** stands alone: هُوَ شِفَاءٌ · نَحْنُ نَزَّلْنَا · هِيَ أَقْوَم
- **Attached (ضمیر متصل)** is joined to the end of a word: آيَاتِهِ · لَهَا · رَبُّكُمْ
- Exercise (sample: أَنَا رَبُّكُمْ → attached كُمْ, detached أَنَا): بُرْهَانٌ مِنْ رَبِّكُمْ · وَأَنْزَلْنَا إِلَيْكُمْ نُوراً · فَهُمْ لَا يُؤْمِنُونَ · وَمِنْ آيَاتِهِ أَنْ خَلَقَكُمْ · لَهَا مَا كَسَبَتْ · هُوَ اللّٰهُ الْخَالِقُ · يَهْدِي لِلَّتِي هِيَ أَقْوَمُ · نَحْنُ نَزَّلْنَا الذِّكْرَ

**Lesson 14 – Detached pronouns** *(text copy; the book prints no lesson number)*
- Pronouns are singular, dual or plural, and mostly have separate masc/fem forms.

| | مذکر | مؤنث | Meaning |
|---|---|---|---|
| 3rd مفرد | هُوَ | هِيَ | He/She/That |
| 3rd مثنی | هُمَا | هُمَا | They/Those (two) |
| 3rd جمع | هُمْ | هُنَّ | They/Those (all) |
| 2nd مفرد | أَنْتَ | أَنْتِ | You |
| 2nd مثنی | أَنْتُمَا | أَنْتُمَا | You (two) |
| 2nd جمع | أَنْتُمْ | أَنْتُنَّ | You (all) |
| 1st مفرد (m & f) | أَنَا | | I |
| 1st مثنی & جمع (m & f) | نَحْنُ | | We |

- Exercise table columns: ضمیر, مفرد/مثنی/جمع, مذکر/مؤنث, Ghayab/Hazir/Mutakallim. Samples: أَنْتَ (مفرد, مذکر, Hazir) · أَنَا (مفرد, مذکر+مؤنث, Mutakallim).
- Expressions: أَنْتَ مِنَ الْكَافِرِينَ · أَنَا نَذِيرٌ مُبِينٌ · هُمْ يُوقِنُونَ · هُوَ الْعَزِيزُ الْحَكِيمُ · بَلْ نَحْنُ مَحْرُومُونَ · أَنَا رَسُولٌ · قَالُوا نَحْنُ · هُنَّ لِبَاسٌ لَكُمْ · وَأَنْتُمْ لِبَاسٌ لَهُنَّ · هُمْ فِيهَا خَالِدُونَ

**Lesson 15 – Attached pronouns** *(text copy)*

| | مذکر | مؤنث | Meaning |
|---|---|---|---|
| 3rd مفرد | ـهُ | ـهَا | He/She/That |
| 3rd مثنی | ـهُمَا | ـهُمَا | They (two) |
| 3rd جمع | ـهُمْ | ـهُنَّ | They (all) |
| 2nd مفرد | ـكَ | ـكِ | You |
| 2nd مثنی | ـكُمَا | ـكُمَا | You (two) |
| 2nd جمع | ـكُمْ | ـكُنَّ | You (all) |
| 1st مفرد | ـي | | I |
| 1st مثنی & جمع | ـنَا | | We |

- Exercise (sample: كَيْدَكُنَّ → كُنَّ, جمع, مؤنث, 2nd person): تُرْجَعُونَ فِيهِ · لٰكِنَّ أَكْثَرَهُمْ · مَا خَلْقُكُمْ · لَا رَيْبَ فِيهَا · أَنْزَلْنَا إِلَيْكَ · بِإِذْنِ رَبِّهِمْ · مُهَيْمِناً عَلَيْهِ · وَعَلَىٰ وَالِدَتِكَ · وَلَهُنَّ الثُّمُنُ · اُذْكُرْ نِعْمَتِي · فَمَنْ رَبُّكُمَا · اِصْطَفَاكِ

**Lesson 16 – Object pronouns (ضمیر مفعولی)**
- An **attached** pronoun at the end of a **verb** is its **object** (ضمیر مفعولی متصل). Examples: اُعْبُدُوهُ You all worship him · خَلَقَكُمْ He created you all.
- A **detached** object pronoun is **إِيَّا + ending** (ضمیر مفعولی منفصل). Image-checked:

| | مذکر | مؤنث | Meaning |
|---|---|---|---|
| 3rd مفرد | إِيَّاهُ | إِيَّاهَا | Him/her/That |
| 3rd مثنی | إِيَّاهُمَا | إِيَّاهُمَا | Them (two) |
| 3rd جمع | إِيَّاهُمْ | إِيَّاهُنَّ | Them (all) |
| 2nd مفرد | إِيَّاكَ | إِيَّاكِ | You |
| 2nd مثنی | إِيَّاكُمَا | إِيَّاكُمَا | You (two) |
| 2nd جمع | **إِيَّاكُنَّ** (as printed) | **إِيَّاكُمْ** (as printed) | You (all) |
| 1st مفرد | إِيَّايَ | | Me |
| 1st مثنی & جمع | إِيَّانَا | | Us |

- Exercise (sample: فَاتَّبِعُوهُ → هُ attached): قَدْ جَاءَكُمْ · إِيَّاكَ نَعْبُدُ · خَلَقَكُمْ · فَإِيَّايَ فَاعْبُدُونِ · أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ · إِيَّاكُمْ كَانُوا يَعْبُدُونَ

**Lesson 17 – Past tense: person** *(text copy)*
- The **فاعل** (subject, Faa'el) can be the speaker, the listener or someone else:
  - خَلَقْتُ I created → **مُتَكَلِّم** (Mutakallim, 1st person)
  - خَلَقْتَ You created → **مُخَاطَب** (Mukhaatab, 2nd person)
  - خَلَقَ He created → **غَائِب** (Ghaa'eb, 3rd person)
- Verbs are also masc/fem and singular/dual/plural, like nouns.
- Exercise (sample: رَزَقَ He gave sustenance → Third person): كَانَ He was · آمَنُوا They believed · كَسَبَتْ She gained · خَسِرُوا They ruined · وَعَدَ He promised · نَصَرْتُمْ You all helped · دَخَلْتُ I entered

**Lesson 18 – Past, 3rd person singular masc → fem** *(text copy)*
- خَلَقَ He created · قَالَ He said (غائب، مفرد)
- Masc + **تْ** = fem: كَسَبَ → كَسَبَتْ · خَلَقَ + تْ = خَلَقَتْ She created
- Metaphorical feminines also take the feminine verb: الشَّمْسُ إِذَا طَلَعَتْ (عَيْن and شَمْس are feminine)
- Exercise (sample: آمَنَ → آمَنَتْ): دَخَلَ، خَرَجَ، رَزَقَ، قَالَ، سَمِعَ، ضَرَبَ، قَتَلَ

**Lesson 19 – Past, 3rd person masc plural** *(text copy)*
- Singular + **وا** = plural: قَالَ + وا = قَالُوا · ذَهَبَ + وا = ذَهَبُوا
- Examples: قَالُوا They said · عَمِلُوا They performed · نَصَرُوا They helped · شَهِدُوا They bore witness
- Exercise (sample: تَابَ → تَابُوا): خَلَقَ، ظَلَمَ، كَفَرَ، حَسِبَ، عَلِمَ، كَذَبَ، دَخَلَ، فَسَقَ، جَاءَ

**Lesson 20 – Past, 2nd person masc singular** *(text copy)*
- Make the last letter **saakin**, then add **تَ**: خَلَقَ → خَلَقْ + تَ = خَلَقْتَ
- Examples: خَلَقْتَ You created · قَتَلْتَ You killed · كَتَبْتَ You wrote · صَدَقْتَ You said truth
- Exercise (sample: أَذِنَ He gave permission → أَذِنْتَ You gave permission): أَمَرَ He ordered · بَسَطَ He spreaded · بَلَغَ He reached · خَرَجَ He came out · قَرَأَ He read · حَسِبَ He Imagined · حَكَمَ He judged · دَخَلَ He entered · ذَكَرَ He remembered

**Lesson 21 – Past, 2nd person masc plural** *(text copy)*
- Make the last letter **saakin**, then add **تُمْ**: دَخَلَ → دَخَلْ + تُمْ = دَخَلْتُمْ
- Examples: دَخَلْتُمْ You all entered · ظَلَمْتُمْ You all oppressed · قَتَلْتُمْ You all killed · شَكَرْتُمْ You all thanked
- Ex 1: نَصَرَ، وَعَدَ، كَتَبَ، حَسُنَ، شَرِبَ
- Ex 2 (fill blanks): كَتَبَ He wrote → كَتَبْتُمْ · صَدَقَ → صَدَقْتُمْ You all said truth · عَلِمَ → "You all know" · He abandoned → تَرَكْتُمْ · ظَلَمَ He oppressed → You all oppressed

**Lesson 22 – Past, 1st person (متکلّم)**
- **I:** make the last letter saakin, then add **تُ**: عَلِمَ → عَلِمْ + تُ = عَلِمْتُ
- **We:** make the last letter saakin, then add **نَا**: عَلِمَ → عَلِمْ + نَا = عَلِمْنَا
- Examples: عَلِمْتُ I came to know / عَلِمْنَا We came to know · تَرَكْتُ I abandoned / تَرَكْنَا We abandoned · وَعَدْتُ I promised / وَعَدْنَا We promised
- Ex 1: قَتَلَ، شَهِدَ، حَسِبَ
- Ex 2: نَصَرَ He helped · أَخَذَ He took · عَبَدَ He worshiped · خَرَجَ He went out · رَزَقَ He provided

**Lesson 23 – Past verbs with more than 3 letters**
- Group 1 has 3 letters: خَلَقَ He created · كَتَبَ He wrote · وَجَدَ He found
- Group 2 has more than 3 letters: أَنْزَلَ He sent down · أَرْسَلَ He sent · اِمْتَحَنَ He tested
- The same endings (تَ – وا – تُمْ …) attach to group 2 too. **Spot group‑2 past verbs by these endings.** The reasons are left to books of Sarf (footnote).
- Full sample row: أَنْزَلَ → أَنْزَلُوا → أَنْزَلْتَ → أَنْزَلْتُمْ → أَنْزَلْتُ → أَنْزَلْنَا
- Ex 1: أَرْسَلَ، اِمْتَحَنَ، اِسْتَكْبَرَ، قَاتَلَ
- Ex 2 (given forms):
  - أَنْزَلَ / أَنْزَلُوا / أَنْزَلْتُمْ
  - أَرْسَلَ / أَرْسَلْتَ
  - اِمْتَحَنَ / اِمْتَحَنُوا / اِمْتَحَنْتُمْ
  - اِسْتَكْبَرَ He was proud / اِسْتَكْبَرْتَ
  - قَاتَلَ He fought / قَاتَلُوا / قَاتَلْتُمْ
  - أَنْذَرَ He warned / أَنْذَرْتَ

**Lesson 24 – Present/future (فعل مضارع), 3rd person masc singular**
- مضارع = an action in the present or future. It has the same root letters as the past, with **ي at the start**.
- **Rule:** add ي at the beginning of the 3rd‑person masc singular past. Example: يْ + خَلَقَ = يَخْلُقُ
- Pairs:
  - خَلَقَ / يَخْلُقُ He creates
  - أَمَرَ / يَأْمُرُ He commands
  - تَذَكَّرَ / يَتَذَكَّرُ He reminds
  - جَعَلَ / يَجْعَلُ He appoints
  - رَزَقَ / يَرْزُقُ He provides
  - شَاءَ / يَشَاءُ He wishes
  - عَمِلَ / يَعْمَلُ He performs
- Exercise:
  - فَعَلَ He did → يَفْعَلُ He does (sample)
  - قَالَ He said → يَقُولُ
  - عَلِمَ He knew → يَعْلَمُ
  - كَفَرَ → يَكْفُرُ He disbelieves
  - نَزَّلَ He sent down → يُنَزِّلُ
  - نَصَرَ → يَنْصُرُ He helps
  - قَاتَلَ He fought → يُقَاتِلُ

**Lesson 25 – Present/future, 3rd person masc plural**
- Singular مضارع + **ونَ** = plural: يَعْلَمُ + ونَ = يَعْلَمُونَ
- Pairs:
  - يَعْقِلُ / يَعْقِلُونَ (applies reason)
  - يَعْلَمُ / يَعْلَمُونَ (knows)
  - يَفْقَهُ / يَفْقَهُونَ (understands)
  - يُقَاتِلُ / يُقَاتِلُونَ (fights)
  - يَكْفُرُ / يَكْفُرُونَ (disbelieves)
  - يُنْفِقُ / يُنْفِقُونَ (pays charity)
- Exercise. Sample: عَلِمَ He knew → عَلِمُوا They knew → يَعْلَمُ He knows → يَعْلَمُونَ They know. Then:
  - كَفَرَ He disbelieved (يَكْفُرُ given)
  - أَنْفَقَ He paid charity (يُنْفِقُونَ given)
  - جَاهَدَ He did Jihad (يُجَاهِدُ given)
  - آمَنَ He believed (يُؤْمِنُ given)
  - جَعَلَ He appointed (يَجْعَلُ given)
  - سَخَّرَ He conquered (يُسَخِّرُ given)
  - ضَرَبَ He hit (يَضْرِبُ given)

### Ideas for the app from Book 4 (rules only, nothing added)
- Classify a word as فعل / اسم / حرف (L1–2). Tanween or ال → اسم.
- Past or مضارع (L3, L24).
- Find the root letters and the family (L5–6).
- Find the وزن: فَاعِل / مَفْعُول / فَعِيل (L7–8).
- Masc ↔ fem, singular → dual → plural, regular vs broken plural (L9–12).
- Pronoun tables: detached, attached, object (L13–16).
- **Verb-person drill (your known weak point):** He did / She did / They did / You did / You all did / I did / We did (L17–23), and He does / They do (L24–25). Use only the book's verbs and meanings.

---

## The apps

**Read in chat 5.** Two app files were attached: `Mafaheem_Combined_3_Books_updated.html` and `Mafaheem_Verb_Coach.html`. I read all the code. Every word in the data was compared **by script** with the image-checked word lists above (Books 1–3). Nothing in either app was changed.

**Background (from earlier chats):** for the competition; no logins. Planned next: translating whole verses with feedback, one by one. Wanted: drills on your own mistakes, e.g. "He/They/You/We will enter" and "He did / He does".

### App 1 – Mafaheem Master (3 Books Combined), "Beta 1.1"

**What it does:** shows an Arabic word; you type the English meaning; the app marks it right or wrong and shows the book meaning.

**Data:** three lists in the file (each item = Arabic + English only; **no lesson number** is stored).

| List | Items | Book rows | Why different |
|---|---|---|---|
| Book 1 | 248 | 252 | بِ (L1/L2/L4), مَا (L2/L8/L9), وَ (L1/L8) merged into one entry each (rule 4) |
| Book 2 | 211 | 213 | اِتَّقُوا (L17) and مَنْ (L19) removed because they are in Book 1 (rule 4) |
| Book 3 | 336 | 336 | – |
| All 3 | 791 | | اَحْسَنَ، اِنْ، سَمَاء، مُؤْمِنَات shown once (Book 2 copy) |
| Verb forms | 274 | | verbs picked out of "All 3" by their English ("(He)…", "They…", "You…", "We…", "I…") |

**Modes**
- Book menu: Book 1 / Book 2 / Book 3 / All 3 / Verb forms. No lesson choice.
- "Learn by doing" (test at once) or "First learn then test" (a study list of the session's new words first).
- Session = 10 words: struggling words first, then unlearned ones (shuffled); 50% chance one learned word is put in for review.
- A word is "mastered" after 2 correct answers. One wrong answer sets it back to 0 and puts it on the struggling list.
- **Answer check (word mode):** the answer must **exactly** equal one of the book's meanings (split at "–", "-" or "/"). Words in brackets may be added before or after. No allowance for spelling mistakes.
- **Verb forms mode:** start the answer with the person, e.g. "They will fight". The app checks the person and the action, and says which part was wrong. After a wrong verb answer (in any mode) a "📘 RULE … HERE …" clue explains how the letters show who.
- **"I am right" button:** a wrong answer can be sent to the "Admin" table at the bottom of the page. "OK" there adds it as an accepted meaning on this device.
- ⓘ help pop-up; Reset link; footer with WhatsApp feedback link and email.

**Storage (browser localStorage, this device only)**
- `mafaheemwords_combined` – progress: `history` (correct count per Arabic word), `wrongQueue`, `userMeanings` (approved extra answers).
- `mafaheem_combined_mode` – last book chosen.
- `mafaheem_learn_mode` – "do" or "learn_then_test".
- `mafaheem_suggestions` – "I am right" answers waiting for approval.
- First run copies progress from the old keys `mafaheemwords_book1/2/3`.
- **Important for any fix:** progress is stored under the exact Arabic text. If a word's Arabic spelling is corrected, its saved progress is lost (it starts again at 0).

**Known issues – data (book is always correct)**
1. **Meanings lost in rule-4 merges:**
   - مَنْ (Book 1 L3) shows only "Whoever – He who". Book 2 L19's "Who? (Singular and plural)" was dropped.
   - اِتَّقُوا (Book 1 L5) shows only "You all be wary of". The book's "You all be (God) wary/Pious" (B1 L5) and "You all be (God) wary" (B2 L17) are missing.
2. **Two different words merged:** Book 2 entry اَحْسَنَ = "Best – (He) made (something) excellent – (He) made (something) good". Book 2 L11 is the noun اَحسَن "Best"; Book 3 L21 is the verb اَحْسَنَ. They are look-alikes, not the same word, and the noun is now spelled with a final fatha. (Book 3 also keeps its own اَحْسَنَ.)
3. **English not in the book:** نَهَار "Day (light)" (book: Day) · رَحِيم "All Merciful" (book: Merciful) · غَفُور "+ All Forgiving" · شِفَاء "+ Healing" · زَكَاة "+ Charity" · دُنْيَا "+ Worldly life" · ذِكْر "+ Remembrance" (that one is Book 4 L5's meaning) · ظُلُمَات "Darkness" (book: "Darkness' (Plural)").
4. **Arabic changed from the book (letters, not only harakat):**
   - كَذَّبَ (B3 L30) is in the app as **كَذَبَ** (shadda missing – a different word).
   - زِينَة (B2 L19) is **زَيْنَة** in the app.
   - خاتَم (B1 L8) is **خَاتِم** in the app.
   - اَيام (B3 L32) → أَيَّام; اَسْئَلُ → أَسْأَلُ; اِسْحٰق → إِسْحَاق; اِسْمٰعِيل → إِسْمَاعِيل; اَلْبَاب¹ → الْأَلْبَاب; مَاءً → مَاء; يُشْرَكَ بِهِ → يُشْرَكْ بِهِ; رِضْوَان → رِضْوَانَ; اَقوَم → اَقْوَمَ; يَهُودَ → يَهُود; مُبَارَكَ – مُبَارَكَةٍ → مُبَارَك – مُبَارَكَة; هِیَ → هِىَ (wrong ya); "plural of نَهْر" → نَهَر.
   - Bracketed full forms dropped: يَعْصِ (يَعْصِی), يَتَّقِ (يَتَّقِی), لِمَ (لِ + مَا).
5. **Harakat added or changed** (about 175 rows in all):
   - Book 1 L5 and L8 and Book 2 L11–12 print only partial harakat; the app adds full harakat (e.g. اَرسَلنا → أَرْسَلْنَا, يأتی → يَأْتِي).
   - Hamza: the book's اَ / اِ / اُ often became أَ / إِ / أُ.
   - Starting اِ / اُ lost its vowel: اِتَّقُوا → اتَّقُوا, اُعْبُدُوا → اعْبُدُوا, اِسْتَغْفِر → اسْتَغْفِر (about 20 verbs).
   - Extra sukun on long vowels: حَافِظُوْنَ، مُشْرِكِيْن، اَقِيْمُوا etc.
   - Persian ی / ک changed to ي / ك (fine for matching, but not "as printed").
6. **Footnote numbers inside answers:** اَقَامُوا¹، أَهْلِي¹، اَعْطٰى¹ (no footnote in the book on أَعْطَىٰ), "¹Extensive", "Selves¹".
7. **English typos added:** "Celebrate (His) (praise)", "You Glorify – (Imperative)", "(He) was/is/", "Blaze– Ablaze", "(He) made (He) will appoint" (missing "–"), "Not -No".
8. Book 3's [Lesson N] cross-references are not in the app (see D3).

**Known issues – how the app works**
9. **Curly apostrophes:** Qur’an, Fira’on, Shu’ayb, I’mran, I’saa, Ramadh’an, "don’t" use ’. Typing a normal ' is marked wrong (word mode).
10. **Hyphen splits meanings:** "-" is treated as a separator, so "Self-Subsisting", "Wrong-doers" break; the app removed some hyphens to cope.
11. **Strict matching:** one spelling slip = wrong; no near-miss hint.
12. **Admin table is visible to everyone** on the page, so a learner can approve their own "I am right" answers.
13. **Verb forms mode misses verbs** whose English does not start with a person: سَبِّحْ بِ، وَلْيَحْكُمْ، فَلْيَعْمَلْ، لِيَزْدَادُوا، يَكُونُ "Be"، اِصْبِرْ "Be patient"، مَنْ كَانَ يَرْجُوا، فَلْيَتَوَكَّلِ… Also the Book 3 verb اَحْسَنَ is lost in "All" because of issue 2.
14. **Verb clues use rules that are not in Book 4:** command rules, تَـ = You, نَـ = We, أَـ = I (present) and the passive note (the clue itself says it is not from the book). Book 4 L24–25 teach only ي = He and يـ…ونَ = They. See question E3.
15. **Wrong clue text:** لَمْ يَلْبِسُوا and يَدَّبَّرُوا say "ends in ـُونَ" (they end in ـُوا); negative "لَا تـ…ـوا" verbs get the ـُونَ text; the "She" rule shows "+ ـْتْ" (Book 4 L18 says + تْ).
16. No lesson filter; no English → Arabic mode; no dark mode; fonts (Amiri, plus an unused "Bangers") load from Google, so offline the Arabic falls back to a system font.
17. The "learn mode" change only takes effect at the next session.

### App 2 – Verb Coach ("Who, When, Meaning")

**What it does:** one verb at a time, in 3 steps: **1 WHO** (He/She/It, They, You, You all, We, I) → **2 WHEN** (Past, Present, Future, Command) → **3 type the meaning**. Then it shows ✓/✗ for each step, the book meaning and a rule clue. You can type "Why did you choose that?" and save it.

**Tabs and modes**
- **Drill**, with a filter: All verbs / Past only / Present only / Future only / Commands only / My weak verbs (any verb you ever got wrong).
- **My mistakes:** accuracy overall, by WHO and by WHEN; your most common WHO and WHEN mix-ups ("You said They → it was You all"); your last 8 saved reasons; Reset.
- A "Quick rules" card at the top. Light/dark follows the phone setting.

**Data:** 274 verbs – the **same list and spellings** as the Combined app's Verb forms mode (so data issues 4–6 above apply here too). Each verb has: Arabic, English, who, tense, passive (yes/no), clue. No book or lesson number is stored.
- WHO: He/She/It 109 · They 63 · You all 47 · We 32 · You 19 · I 4.
- WHEN: present 126 · past 107 · command 29 · future 12. 12 verbs are marked passive.

**Storage:** `verbcoach_v1` – `{attempts: [...]}`. Every answer is saved (time, word, your choices, what was right, your reason). Keeps the last 2,000.

**Meaning check:** loose – correct if one key word of 3+ letters matches the book meaning by its first 4 letters (He/They/will etc. are ignored here; WHO and WHEN are checked in steps 1–2).

**Known issues**
1. **"He/She/It" is one button,** so the He vs She mix-up (Book 4 L18) cannot be drilled or counted. "I" has only 4 verbs.
2. **Present vs Future cannot be told apart from the letters.** Book 4 L24 says مضارع = present **or** future. The app marks يَجْمَعُ، يُدْخِلُ، يَأْتِي، نَجْعَلُ… as "Future" only, but يَعْلَمُ "knows – will know", يَنْصُرُ "helps – will help" as "Present". Choosing "Present" for يَجْمَعُ is marked wrong.
3. **Commands tagged "Present" (should be Command):** اتَّقُوا، اجْتَنِبُوا، أَخْرِجْ، اذْكُرُوا، آتُوا، اِجْعَلْ، اَقِيْمُوا، اسْتَجِيبُوا، اعْدِلُوا، اُدْخُلُوا (the book marks some "(Imperative)", others not). Negative commands are mixed: لَا تَأْكُلُوا، لَا تَتَّبِعُوا = Command, but لَا تَتَّخِذُوا، لَا تُبْطِلُوا، لَا تُفْسِدُوا، لَا تَكُونُوا = Present.
4. **Past verbs tagged "Present":** اَقَامُوا، اتَّقَوْا، اسْتَكْبَرُوا، حَبِطَتْ، هَادُوا، حَرَّمَ (and تَفَرَّقَ بِ, whose book meaning is both). يُطَاعُ "to be obeyed" is tagged Past.
5. **تَوَلَّوْا:** WHO = They, WHEN = Command, but the clue says "You all". The book gives two meanings (They turned away / You turn away).
6. **لَمْ + verb** (لَمْ يَحْكُمْ، لَمْ يُؤْمِنْ، لَمْ يَتَّخِذْ، لَمْ يَزِدْ، لَمْ يَرْتَابُوا، لَمْ يَلْبِسُوا، لَمْ تَرَ) is Past by meaning but looks Present; Book 4 does not teach لَمْ. Clues just say "starts with ي".
7. **Wrong clues:** يَجْعَلُ and حَرَّمَ / تَفَرَّقَ بِ get the "past, no ending = He" clue while tagged Present; same clue-text errors as App 1 issue 15.
8. **Rules beyond the books:** the Quick rules card and many clues teach commands, تَـ/نَـ/أَـ prefixes and the passive (12 passive verbs, clue says "not a rule from that book"). Conflicts with rule 2 – see E3.
9. **No Book 4 verbs** (e.g. دَخَلْتُ، نَصَرْتُمْ، خَلَقَتْ، قَتَلْتَ) and no "make the form" drill (He did → They did, Book 4 L17–25).
10. "My weak verbs" never empties: a verb stays there for good after one mistake.
11. Uses a browser confirm box for Reset; separate storage from App 1, so mistakes are not shared.

### Data checks still to do
- Books 1–3 vs the app: **done in chat 5** (above). Fix list = data issues 1–8.
- Book 4: no grammar app or mode yet. The Verb Coach is the nearest thing.

---

## Competition judging criteria (WF.IQC, Mafaheem category)

**Source file:** `WF.IQC_Judging_criteria_for_Mafaheem.pdf` (4 pages, Sept 2025, read in chat 5; all English, text copy is clean).

**Course as the judges describe it**
- The course is **word-to-word translation**. Marking is based on the self-paced online course: 3 books + about 25 Language of Qur'an lessons.
- Book 1 = 10 lessons, Book 2 = "11", Book 3 = "11" (total 32). **Our books: Book 2 = 10 (L11–20), Book 3 = 12 (L21–32)** – see F1.
- Pace: a lesson in 3–4 days (2 per week) → 16 weeks for 32 lessons.
- The 25 Language of Qur'an lessons are "complimentary" (help with grammar and syntax).

**Three levels**
- **Level 1 – strict word-for-word.** Do not aim for fluency.
- **Level 2 – word-for-word with correct English grammar.** "Fluency will be achieved in book 2 and 3."
- **Level 3 – faithful and fluent.** Important words must be exact; conjunctions, prepositions etc. may be changed for fluency, keeping the core message.

**Five things marked, with weights per level**

| Criterion | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| Accuracy of word meaning | 40% – every word literal; no omissions or substitutions | 35% – words accurate; small restructuring allowed for grammar | 30% – core words exact; **no synonyms** |
| Following the level's rules | 20% – penalised for adding fluency or reordering | 20% – must be grammatical; marked down if literal but ungrammatical | 15% – marked down if over-fluency distorts the message |
| Grammar & structure | 10% – minor issues tolerated | 25% – tenses, agreement etc. must be correct | 20% – correct and natural |
| Fluency & readability | 10% – may sound awkward | 10% – some fluency; grammar first | 25% – smooth, idiomatic English |
| Core message | 20% – must not change the meaning | 10% – meaning intact | 10% – meaning kept when changing connectors |

**Score bands:** Excellent 85–100% · Good 70–84% · Satisfactory 50–69% · Needs Improvement below 50%.

**Judging steps:** 1) decide the level, 2) check key words against the source, 3) apply the level rules, 4) mark each criterion by weight, 5) give feedback for the next level.

**What this means for the app**
- The competition marks **verse translation**, not single words. The planned verse feature (Book 1–3 Ex 5 answers) matters most; the word quizzes are the base for it.
- "No synonyms" and "every word literal" support rule 1: accept the **book's** meanings. This argues against the extra meanings in the app (E2).
- **Verb person and tense are marked** (Level 2 "incorrect tenses, agreements"), so the Verb Coach directly helps marks.
- Verse feedback could follow the judges' 5 steps and use the weights of the chosen level.

---

## Trainer plan (agreed in chat 5)

**Goal:** one app, **"Mafaheem Trainer"**: a step-by-step trainer to reach **100% accuracy**. Words first, then verses. Excellent UI/UX.

**Decisions (Adeel, chat 5)**
- Merge the Combined 3-Books app and the Verb Coach into one app with one storage (E7).
- **Fix the Arabic first** so every word matches the book exactly (E1). Saved progress for corrected words resets – accepted.
- Forms not taught in Book 4 (command, "don't" command, passive, لَمْ / لَنْ, تـ / نـ / أـ starts) **are taught as patterns**, each labelled "Pattern from the book's words – not a Book 4 rule" (E3).
- **Roots:** Claude works out each word's root; meanings shown come **only from the book**. Adeel checks the roots.
- **Two mastery badges:**
  - **Mastered** (as now, for motivation): 2 correct answers.
  - **PhD Mastered** (changed in Stage 7): words = the **typed meaning** right on **3 different days** (multiple choice and drills do not count; any wrong answer on the word removes it). Verses = **85+ without Word help on 3 different days** at that level; a later no-help try below 85 removes it.
- **10-day plan** by lesson order (new words → review → mixed test each day). The number of days can be changed by hand.
- **Verses:** Level 1 (strict word for word) first; a level choice (1 / 2 / 3) later. Verse Arabic will be copied from page images with Gemini (guide below), then checked by Claude.
- Tag all 795 words (type, person, tense, form, gender/number, root, letters to highlight). Claude does this by script where the book's English shows it (e.g. "(Imperative)", "Plural of", "They…"), and by hand only for the rest.

**Defaults unless Adeel says otherwise**
- E2: remove English meanings not in the book (rule 2; judges allow "no synonyms").
- E4: in verb drills, "Present / Future" is one answer (Book 4 L24: مضارع = present or future).
- E5: split back into اَحسَن "Best" (Book 2 L11, noun) and اَحْسَنَ "(He) made excellent" (Book 3 L21, verb).
- E6: remove the open "Admin" table; keep "I am right" only as a private note of words to check.
- Restore lost meanings: مَنْ + "Who? (Singular and plural)"; اِتَّقُوا + "You all be (God) wary/Pious" + "You all be (God) wary".

**App parts**
1. **Today** – the day's plan and progress toward the 10-day target.
2. **Learn** – word, meaning, type and a "how to recognise it" line.
3. **Drills** – verbs (who / when / command / don't / لَمْ-لَنْ / passive), nouns (masc-fem, singular-dual-plural, regular vs broken plural), pronouns (detached / attached / object), root families.
4. **Mixed test** – on a mistake: the deciding letters or vowel are highlighted, a one-line memory tip is shown, and a **"Show rule"** button opens the full rule with its Book 4 lesson (or the "pattern" label).
5. **My mistakes** – most common mix-ups (e.g. "chose They → was You all ×6"); those words come back more often.

**Stages (one per chat)**
1. Fix the data + tag all words (**Sonnet**).
2. Build the trainer (**Fable**) – done in chat 7.
3. Verses, Level 1 first (Gemini copies the verse pages → Claude checks → added to the app), then the level choice.
4. Last stage: a user guide (screenshots or audio).

**Gemini guide for the verse pages (stage 3)**
1. Open gemini.google.com, start a new chat, attach ONE book PDF.
2. Paste the prompt below. Change the lesson number and the PDF pages (see the "Verse answers" / "Answers" column in each book's lesson list).
3. Do one lesson per message. Copy each reply into one text file per book (e.g. `Book1_verses.txt`).
4. Bring the file(s) to Claude for checking.

Prompt for Gemini:
```
From the attached PDF, read PDF pages [17–21] only. This is Lesson [1]: the verse answers of Exercise 5.
For EACH verse, write exactly this format and nothing else:

### Verse [n]
Ref: [surah:ayah as printed]
Arabic: [the full Arabic verse exactly as printed, with every harakat]
Words:
[Arabic word] = [English as printed]
[Arabic word] = [English as printed]
English: [the full English sentence as printed]

Rules: copy exactly as printed, do not correct anything, do not add words, do not translate yourself.
If something is unclear, write [UNCLEAR] in its place.
```


## Stage 1 result (chat 6) – data fixed and tagged

**Done:** the Combined app's word data was rebuilt from the image-checked word lists in this file (Books 1–3), exactly as printed, and every word was tagged. Nothing in the trainer was built.

- **792 words:** Book 1 = 248, Book 2 = 211, Book 3 = 333. Rule 4 merges (kept in the first book, both meanings): بِ، مَا، وَ، مَنْ، اِتَّقُوا (Book 1) and سَمَاء، مُؤْمِنَات، اِنْ (Book 2).
- **Fixed vs the old app:** about 249 words had different Arabic (23 letter-level, about 226 vowel / hamza / format); 71 had different English. Defaults E2, E5 and the lost-meaning restores were applied. The partial harakat in Book 1 L5, L8 and Book 2 L11–12 are shown as printed (E1). Saved progress for changed words restarts.
- **Files:** `mafaheem_words.json` (tagged data), `Mafaheem_Combined_3_Books_book-exact.html` (old app with the corrected data), `Mafaheem_Roots_To_Check.md`, `Mafaheem_Stage1_Handover.md` (full change list, field list, checks).
- **Tags per word:** type, sub-type, roots (693 words), verb readings (person, tense with present = present or future, form, passive, `book4` true/false), noun gender and number with plural kind, pronoun kind, and `hl` letters to highlight. Forms not in Book 4 carry the label "Pattern from the book's words – not a Book 4 rule".
- **Still to check by Adeel:** roots (10 marked ?), Lesson 7 word count (26 listed, Notes said 25, so Book 1 has 253 rows), 9 verbs where the book English and the Arabic disagree, 241 nouns with default (masculine) gender.
- **Meanings with a hyphen** are now as printed (Self-Subsisting, Wrong-doers…): the trainer must split meanings only on " – " and " / ".
- **Next:** Stage 2, build the trainer (Fable). Attach this Notes file, `mafaheem_words.json` and `Mafaheem_Verb_Coach.html`.

---

## Stage 2 result (chat 7) – trainer built

**Done:** `Mafaheem_Trainer.html`, one file, no logins. It merges the Combined app and the Verb Coach and uses `mafaheem_words.json` (embedded unchanged) as the only word data. One storage key: `mafaheem_trainer_v1` (progress is kept by word id, so a corrected Arabic spelling no longer loses progress). Tested in headless Chrome (all 792 words x all question types, no errors); not yet tested on a phone.

**Parts:** Today (10-day plan, steps: Learn, Quiz new words, Review earlier words, Mixed test) · Learn (lesson list, search, word card with meaning per book, type, "how to recognise it", root family) · Drills (verbs: Who / When / Special forms; nouns: gender / number / regular-or-broken plural; pronouns; root families; word quizzes: type, choose, English to Arabic) · Test (mixed, weighted to weak words) · Mistakes (accuracy by question type, common mix-ups, weak words that come back more often) · ⚙ (days, theme, backup / restore / reset, private "words to check" list, "Checks for Adeel").
- **Mistake feedback:** deciding letters highlighted (prefix blue, ending orange, negative purple, passive red), a one-line tip, and a "Show rule" button with the Book 4 lesson, or the label "Pattern from the book's words – not a Book 4 rule".
- **Mastered** = 2 right in a row (meaning questions); **PhD Mastered** = (rule changed in Stage 7, see below) typed meaning right on 3 different days; any wrong answer removes it.
- **Answer matching:** meanings split only on " – " and " / "; brackets are optional; "A/B" inside a meaning accepts either side (Faith/Religion); case, apostrophes and hyphens ignored; a one-letter slip gives "Almost, try again" once.
- **Left out of drills (flagged in the app):** the 9 verbs where the book English and the Arabic disagree (person / tense / form drills); the 10 roots marked ? (root drills); nouns with default gender (gender drill).
- **Present verbs starting with تـ** accept You or She in the Who drill (the letters cannot tell them apart).
- **Old progress** is imported once from `mafaheemwords_combined` if it exists in the same browser (words with unchanged Arabic only). Verb Coach history and the old "My Dictionary" are not imported.
- **Not built yet:** verses (Stage 3), level choice 1 / 2 / 3, "make the form" drill (He did to They did).
- **Next:** Stage 3 starts with the Gemini copy of the verse pages (see Trainer plan), then Claude checks them. Attach this Notes file, `Mafaheem_Trainer.html`, `mafaheem_words.json` and the Gemini text files.

---

## Questions for Adeel

1. **L16 pronoun table looks swapped.** The book prints إِيَّاكُنَّ under مذکر and إِيَّاكُمْ under مؤنث for 2nd person plural. Lesson 15 has كُمْ = masc and كُنَّ = fem. Is the L16 row a printing error? If "the book is always correct", should the app show it exactly as printed? *(Chat 4: Book 3 L29 lists إِيَّاكُمْ = "You (plural)", which also points to a printing error.)*
2. **No answer keys.** Book 4 exercises give only a sample first row. Can the app show answers we work out using the book's own rules, or only the book's samples?
3. **L9 "السَّارِكَة"**: is this a typo for السَّارِقَة (female thief)? It is spelled with ک in the book.
4. **L24 rule vs examples.** The book says "add ي at the beginning", but its examples also change vowels (خَلَقَ → يَخْلُقُ, قَالَ → يَقُولُ, نَزَّلَ → يُنَزِّلُ, قَاتَلَ → يُقَاتِلُ). Should the app teach only the rule as written and show the book's pairs as given?
5. **"He sent down"** is أَنْزَلَ in L23 but نَزَّلَ in L24. Both are kept as printed. Is that OK? *(Chat 2: Book 1 L9 lists both as "(He) sent down – (He) revealed", so both are book-correct.)*
6. **L21 Ex 2** says "You all **know**" for عَلِمَ, though it is a past-tense row. Keep it as printed?
7. **Lesson numbering.** The Detached Pronouns lesson (pp. 45–47) has no number. I counted it as Lesson 14. Do you agree?
8. **Intro says "32 lessons, each with word list, exercise and translation of verses".** That describes the vocabulary course (Books 1–3), but Book 4 has 25 grammar lessons. Is the 32-lesson total spread across Books 1–3? *(Chat 2: yes – Book 1 = Lessons 1–10.)*
9. **L1 meaning of طَاغُوت = "Rebels".** *(Chat 2: Book 1 L5 gives "Fake gods/Idols – Shaitaan – One who is rebellious (against Allah)". See Book 1 question B1 below.)*
10. **Text-copy lessons (3–6, 12–21).** These were not checked against page images. Spot-check their harakat in the printed book before they go into the app, especially حَسِبَ in L20, which the text copy shows as حَسَبَ.

### Book 1 questions (chat 2)

- **B1. طَاغُوت in two books.** Book 1 L5: "Fake gods/Idols – Shaitaan – One who is rebellious (against Allah)". Book 4 L1: "Rebels". By rule 4, keep it in Book 1 L5 with both meanings?
- **B2. Same word in several Book 1 lessons.** بِ (L1, L2, L4) and مَا (L2, L8, L9). Keep each in its first lesson (L1 / L2) with all meanings?
- **B3. Book 1 vs Book 4 spelling.** The same word is sometimes printed with fewer harakat in Book 1 (e.g. L5 اَرسَلنا, اَنزَلنا) than in Book 4 (أَرْسَلْنَا، أَنْزَلْنَا). When a word is kept in one book, whose spelling does the app show?
- **B4. Lesson 8 word list print.** Harakat are missing or shifted (different font). Example: "You All Believe (Imperative)" looks like آمنُوا, but the Ex 1B row prints ِآمنوا (You all believe) vs َآمنُوا (They believed). Please check L8 in your printed book.
- **B5. Intro numbers.** p. 5 says the course gives understanding of "almost 68%" of the Qur'an, but p. 6 says 78% of total words. The table says 7000 words "without repetition", but the text says "less than 2,000" unique words. Show these at all in the app?
- **B6. Verse feature.** Ex 5 verses have full answers in the book. OK to use them? Their Arabic and verse numbers need an image check first (about 60 pages, many tokens).
- **B7. Typos kept as printed** (rule 1): "World list" (p. 6), "Certainly Wce" (p. 64), "(He) who seal" (L8), "Darkness' (Plural)" (L7), "Ruler ship" (L3). OK?

### Book 2 questions (chat 3)

- **C1. Same word in Book 1 and Book 2.** اِتَّقُوا (B1 L5 / B2 L17) and مَنْ (B1 L3 "Whoever – He who" / B2 L19 "Who?"). Keep each in Book 1 with both meanings?
- **C2. کَ "Like" (B2 L17) vs کَ "You – Your" (B1 L4).** Same letter, different position and meaning (the L17 footnote explains both). One entry or two?
- **C3. Book 2 vs Book 4 meanings.** ذِكْر "Reminder – Quran" (B2 L11) vs "remembrance" (B4 L5); كَسَبَتْ "earned" (B2 L18) vs "gained" (B4 L17); اِسْتَكْبَرُوا "They all be disdainful/proud" (B2 L20) vs اِسْتَكْبَرَ "He was proud" (B4 L23). Accept both books' meanings in the app?
- **C4. Print oddities kept as printed (rule 1)?** L11 اِختَلَفُو (no final ا, other "They all" verbs have وا); L18 يَوْمَئِذ (no tanween); L14 مُهْتَد (مُهْتَدِي) shows two spellings; L14 يُضِلُّ – يُضْلِلْ two forms; L16 جِئْتُ(كُمْ) بِ. Which form should the quiz ask?
- **C5. English oddities kept as printed?** "They all be disdainful", "(It/She) be ruined" (L20, past verbs); "(He) to be obeyed" (L16); "They all up hold" (L12); "Reveled" (L11 Ex 2); "seek refugee" (L13 Ex 1A option); "sings (of) Allah" (L20 verse); "Families Plural of اهل)" missing bracket (L18).
- **C6. Same lesson, same English.** "Wealth" for both خَيْر and مَال (L18); "Heaven" for both سَمَاء and جَنَّة (L19). In English → Arabic quizzes, accept both?
- **C7. سَمَاء "Heaven" (L19) vs سَمَاوَات "Heavens – Skies" (B1 L1).** Different entries (singular/plural) – OK?
- **C8. Verse feature.** Book 2 Ex 5 answers (100 verses) are fully given. Their Arabic and verse refs need an image check (about 30 answer pages, many tokens).

### Book 3 questions (chat 4)

- **D1. Same word in Book 2 and Book 3.** سَمَاء (B2 L19 "Heaven" / B3 L27 "Sky"), مُؤْمِنَات (B2 L19 "Believing women" / B3 L26 "Faithful/believing women"), اِنْ (B2 L16 "If" / B3 L32 "Not – No"). Keep each in Book 2 with both meanings?
- **D2. Book 3 vs Book 4 meanings.** يَكْفُرُ "(He) defies/denies – becomes unbeliever" (B3 L28) vs "He disbelieves" (B4 L24); اَمَرَ "(He) commanded" (B3 L30) vs "He ordered" (B4 L20); يَعْمَلُ "(He) does" (B3 L21) vs "He performs" (B4 L24). Accept both books' meanings?
- **D3. The [Lesson N] cross-references** in L27–32 (17 rows). Show them in the app as "related word" hints?
- **D4. Same English for different words.** "Justice" = عَدْل and قِسْط (both L24); "Reward" = اَجْر، ثَوَاب، مَثُوبَة; "Place" = مَأْوَىٰ، مَكَان، مَقَام; "Blessings" = خَيْرَات، بَرَكَات، نَعِيم; "(He) does" = يَعْمَلُ، يَفْعَلُ. In English → Arabic quizzes, accept all of them (or show the lesson as a hint)?
- **D5. Two forms in one row.** هَادٍ (هَادِی), يَتَّقِ (يَتَّقِی), يَعْصِ (يَعْصِی), زَادَ (زَادَتْ), ذُو – ذَا – ذِی, كَبِير – كَبِيرَة, and the plural pairs (اَوَّلِينَ – اَوَّلُونَ etc.). Which form should the quiz ask?
- **D6. Odd entries kept as printed (rule 1)?** اَنْصَار "Helper" (plural form, singular English); يَكُونُ "Be"; تَفَرَّقَ بِ "(He) separates – (He) separated"; اُزْلِفَتْ "will be brought near"; ضَلُّوا "They are misled"; اَيام with no shadda; اَسْئَلُ spelling.
- **D7. Lesson 25 title.** Word list: "Unbelief and Unbelievers"; exercise and answer pages: "Disbelief and Disbelievers". Which should the app show?
- **D8. English typos kept as printed?** "Hypocrits" (L27 title), "Lairs" (L27 Ex 1A/1B), "Adobe" for Abode (L26 Ex 1B), "decedents" (L26 answers), "reveled" (L23 answers), "posses" (L24), "Cattles" (L28), "they don't not know" (L27 Ex 4 answer), "We will helps" (L22 Ex 1A).
- **D9. Verse feature.** Book 3 gives answers for about 143 verses, plus Ex 4 answers (L27, L29–32) and Ex 3 answers (L30). Their Arabic and verse numbers need an image check first (about 45 answer pages, many tokens).
- **D10. L26 blank footnote (p. 83).** Footnote 1 on وَهُمْ مُشْرِكُونَ has no text in the book. Probably the same "وَ = state of being" note as L25. Ignore it?

### App questions (chat 5)

- **E1. Fix the app's Arabic to match the book exactly?** About 175 rows differ (see app issues 4–6), including real letter changes (كَذَبَ for كَذَّبَ، زَيْنَة، خَاتِم). Note: fixing a word's Arabic resets its saved progress. Full harakat where the book prints partial (B1 L5, L8; B2 L11–12) – keep the app's full harakat or show exactly as printed?
- **E2. Extra English meanings** not in the book (Day (light), All Merciful, All Forgiving, Healing, Charity, Worldly life). Remove them (rule 2)? Keep ذِكْر "Remembrance" (from Book 4 L5) under rule 4?
- **E3. Rules beyond Book 4.** Both apps teach command forms, تَـ = You, نَـ = We, أَـ = I and the passive. Book 4 only teaches up to L25. Remove these clues, or keep them marked "not from the book"?
- **E4. Present vs Future.** Book 4 L24 says one form = present **or** future. In the Verb Coach, should "Present" and "Future" be one answer ("does / will do")?
- **E5. اَحْسَنَ merge.** Split back into Book 2 اَحسَن "Best" (noun) and Book 3 اَحْسَنَ "(He) made excellent" (verb)?
- **E6. Admin "I am right" table** is open to anyone using the app. Keep it, hide it, or remove it (no logins)?
- **E7. One app or two?** Merge the Verb Coach into the Combined app as a mode, sharing one storage, or keep them separate?

### Judging criteria questions (chat 5)

- **F1. Lesson counts.** The criteria say Book 2 = 11 lessons and Book 3 = 11. Our books have Book 2 = 10 (L11–20) and Book 3 = 12 (L21–32). Both total 32. Follow our books (rule 1)?
- **F2. Which level are you entering?** The app's verse feedback should mark at that level (Level 1 strict / 2 grammar / 3 fluent).
- **F3. Score the verse feature like the judges?** e.g. a % using the level's weights and the same score bands (Excellent / Good / …).
- **F4. "Book 1 = Level 1, Books 2–3 = Level 2/3"?** The text says fluency "will be achieved in book 2 and 3", but does not tie levels to books exactly.

---

## Stage 3, step 1 result (chat 8) – verse data checked

**Done:** the verse text files (Book 1 = 100 verses, Book 2 = 100, Book 3 = 143, total 343) were checked and turned into one file, `mafaheem_verses.json`. No Gemini was used; Adeel did not use it.
- **Checks:** all verses present and numbered; references consistent (the Arabic-Indic and Latin numbers agree); duplicates across lessons compared; every verse read against the Qur'an's wording from knowledge (no source file, no page images).
- **Fixed (5 mark slips in Book 3):** رَّبِّهِمْ (47:3), طَيِّبَاتِ (2:172), لِلظَّالِمِينَ (5:72), جَمِيعًا (4:140), لَّهُم (3:110). Each is listed in the verse's `fixed` field.
- **Book 1 Lesson 8:** the book prints no usable harakat. `ar` = letters as printed; `ar_std` = standard Qur'anic harakat added by Claude (not from the book).
- **Kept as printed (rule 1):** English oddities (e.g. 5:33 "painful" for عَظِيمٌ, 2:10 "deny" for يَكْذِبُونَ, "sings", "decedents").
- **Fields per verse:** `id`, `book`, `lesson`, `n`, `exercise` (5 or 6 where the lesson has both), `ref` (Latin, e.g. 36:1–4), `refs`, `ar` (clean), `ar_raw`, `words` (Book 1 only: Arabic = English pairs; Books 2–3 have **no word table**), `en`, `fn`, `fixed`, `check`. Lesson notes (footnotes from the book) are in `lessons`.
- **Design point for the build:** Book 1 verse words are inflected forms (with ال, endings), so they do not match the 792 word-list entries one to one. Books 2–3 have only the full English sentence.
- **Next:** Stage 3 step 2, build the verse feature (Level 1 first) in `Mafaheem_Trainer.html` (**Fable**).

---

## Stage 3, step 2 result (chat 9) – verse feature built (Level 1)

**Done:** `Mafaheem_Trainer.html` now has a **Verses** tab (6th tab). Still one file, no logins; `mafaheem_verses.json` is embedded unchanged (343 verses) next to the word data. Words, drills, test, progress, backup / restore / reset all unchanged. Tested in headless Chrome (all 343 verses scored, UI flow, backup round-trip, old backups without verse data still restore); not yet tested on a phone.

- **Verses tab:** Level switch (Level 1 live; 2 and 3 shown but disabled, "later"), Book 1 / 2 / 3, lesson list with the book's lesson titles and "Excellent" count, verse list (ref, first words, best score), Practise a lesson (all verses in book order), Weak verses, Mixed 10.
- **Practice screen:** Arabic (`ar`; Book 1 Lesson 8 uses `ar_std` with the note "Harakat added by Claude – the book prints none here"), the book's footnote(s) on a button, Book 1 **Word help** (shows the word table; that try is marked "with help" and does not count for the best score), textarea, Check.
- **Feedback:** judges' Level 1 criteria with their weights – Accuracy 40, Rules 20, Grammar 10, Fluency 10, Core message 20; bands Excellent ≥85 / Good 70–84 / Satisfactory 50–69 / Needs Improvement <50. The book's sentence is shown word by word coloured: matched, spelling slip, out of order, missing, bracket left out (fine). Your sentence with words not in the book struck through. Lists: Missing / Not in the book / Out of order / Spelling. Book 1: word table with ✓ / ~ / ✗ per word and a 📖 link to the word card when the letters match a word-list entry. Books 2–3: whole sentence + key words only. A missing or added "not / no" caps the core message (meaning changed).
- **Matching rules (same leniency as the word quizzes):** case, apostrophes, punctuation and hyphens ignored; words in ( ) optional; "a/b" accepts either; "a / b" (phrase alternative) both sides optional; contractions = two words (doesn't = does not); a one-letter slip on a 5+ letter word counts as matched with a "spelling" note. Scoring: accuracy = (found ÷ required)², rules penalise reordering and added words, grammar = share in the book's order, fluency = share of words found (awkward English is not marked down at Level 1), core = key (non-function) words found^1.5.
- **Storage:** `S.vp[verseId] = { n, best, last, w, help, hist }`, `S.vlog` (misses), `S.vlevel`; all inside the same `mafaheem_trainer_v1` key, so backup / restore / reset include it. Weight `w`: <70 → +2, 70–84 → +1, ≥85 → −1; weak verses come back first in Weak verses / Mixed 10. Today shows a Verses card (next lesson to finish, Excellent count); Mistakes shows weak verses and the words left out most often.
- **Footnotes:** text map `VFN` in the script (from the verse-page notes; Book 1 Lesson 5's five footnotes are in the short form of this file – **check them against the printed book**). Lesson notes shown: Book 1 L9 (الّذى rule) and L8 (harakat note).
- **Where Levels 2 and 3 go:** `VLEVELS` object (weights already filled in from the judging criteria) – write `judgeL2 / judgeL3(v, text)` returning the same shape as `judgeL1`, set `ready: true`.
- **For Adeel to check:** Book 1 L5 footnote wording (short form) · the scoring weights feel right on a few verses you know · 6 tabs fit on your phone.
- **Not built:** Levels 2–3 judges, verse questions in the day plan / mixed test, "make the form" drill.
- **Next:** test on the phone and report; then Level 2 (word for word + grammar) – attach this Notes file and `Mafaheem_Trainer.html` (the verse data is already inside the app; `mafaheem_verses.json` only if the data changes).

---

## Stage 3, step 3 result (chat 10) – verse Level 2 built

**Phone test of Level 1 (Adeel): all OK, no changes.**

**Done:** Level 2 (word for word with correct English grammar) is live in the Verses tab; `judgeL2` in `VLEVELS` uses the judges' Level 2 weights – Accuracy 35, Rules 20, Grammar 25, Fluency 10, Core message 10. Same feedback screen; same bands. Still one file; verse data unchanged. Tested in headless Chrome (all 343 verses score 100 on the book's own sentence at both levels; UI flow; backup round-trip; old backups without Level 2 data restore; reset); not yet tested on a phone.

- **Level 2 rules in the app:** every word of the book still required (same matching leniency as Level 1); word order is free, but a big move (a word more than ~4 places from the book's structure) costs a little under "rules"; added grammar words (the, a, is, who, and, pronouns…) are free; added content words still count against accuracy and rules.
- **Grammar marking (25):** (1) a bracketed grammar word in the book – (is), (are), (of), (to), (there is) – is **required** at Level 2 ("missing is / are where English needs it"); an unbracketed is / are / was / were is also treated as a grammar word, so leaving it out is a grammar slip, not a missing word. Honorific brackets – (AS), (SAWS), (swt) – stay optional. (2) **Wrong form:** the same word in another tense / number / agreement (created → creates, sign → signs, is → are) is matched by stem and marked purple "wrong form" (counts ½ for accuracy, 1 grammar slip). (3) Pattern checks on the typed English: he/she/it + are/were/have/do, they/we/you + is/was/has/does, I + is/are, a/an before a vowel/consonant, a repeated word. Anything the book's own sentence shows (e.g. "it (are)", "he he" in 2:255-style lines) is never marked – the book is always right. Grammar score: 1 slip caps it at 80 %, 2 or more at 60 %, lower for short verses; rules and fluency also drop a little per slip.
- **Typical scores:** missing one (is) ≈ 81–90 · one wrong tense ≈ 82–86 · both ≈ 71–76 · two agreement slips in a long verse ≈ 86. All words right with added "the" / small reordering = 100.
- **Progress per level:** Level 1 = `S.vp` (unchanged), Level 2 = `S.vp2`, Level 3 = `S.vp3` (`vStore()`); the lesson list, pills, Weak verses, Mixed 10, Today card and Mistakes card all show the level chosen in the Verses tab. `S.vlog` entries carry `l` (level). Backup / restore / reset cover all levels; an old backup restores with empty Level 2 data.
- **UI:** level switch now has Level 1 / Level 2 live and Level 3 "later"; the rule line, the textarea prompt and the marking note change with the level; feedback adds "moved – fine" (blue underline) and "wrong form" (purple) to the legend, dashed added grammar words in "You wrote", and lines for "Grammar word missing", "Wrong form", "Grammar" (pattern slips) and "Moved".
- **Known limit:** the Book 1 word-by-word table still uses the Level 1 word match, so "He created" shows ✓ when "creates" was typed; the sentence marks above it show the wrong form.
- **For Adeel to check on the phone:** Level 2 scores feel fair on a few verses you know (especially a missing "is" and a wrong tense) · Level 1 and Level 2 best scores stay separate when you switch · the legend and the new lines fit the screen.
- **Not built:** Level 3 judge, verse questions in the day plan / mixed test, "make the form" drill, user guide (last stage).
- **Next:** test Level 2 on the phone and report; then Level 3 (faithful and fluent) – attach this Notes file and `Mafaheem_Trainer.html`.

---

## Stage 3, step 4 result (chat 11) – verse Level 3 built, return from a word card

**Phone test of Level 2 (Adeel): all OK, no changes.**

**Done:** Level 3 (faithful and fluent) is live in the Verses tab; `judgeL3` in `VLEVELS` uses the judges' Level 3 weights – Accuracy 30, Rules 15, Grammar 20, Fluency 25, Core message 10. Same feedback screen and bands; progress in `S.vp3`. Still one file; verse data unchanged. Tested in headless Chrome (all 343 verses score 100 on the book's own sentence at all three levels; scoring cases; UI flow; park / return; restore of an old backup without Level 3 data); not yet tested on a phone.

- **Level 3 rules in the app:** word order is free. The book's **connectors** – and, or, so, then, that, which, who, of, to, for, with, in, on, from, upon, between, the, a, is / are, certainly, O… (`VCONN`) – are optional, and connectors you add are free. Every other word of the book is a **core word** and must be there as the book has it (same spelling leniency as before); a word that stands in its place is shown as "Replaced – the book's word is …" and counts as missing (the judges accept no synonyms). **Pronouns** (he, they, you, his… and "all", `VSOFT`) are "soft": leaving one out counts half. A core word in the wrong tense / number is a grammar slip, as at Level 2; the Level 2 pattern checks (he are, a apple, repeated word) also run. A missing or added "not / no" caps core message, accuracy, rules and fluency (≈ 60 at best).
- **Fluency (25) is judged by machine signs only:** complete sentence (share of core words found), no grammar slips, no word-for-word devices typed – brackets, "a – b" or "a / b" alternatives (anything the book's own English prints is never marked), a telegraphic answer with no connectors at all – and little padding (added content words). The feedback says so and tells the user a human judge decides how natural it sounds. Added content words count under rules ("over-fluency") and reduce fluency.
- **Typical scores (Book 1 L1 verse 2):** book sentence or a fluent rewrite = 100 · one synonym ≈ 72 · one wrong tense ≈ 77 · brackets typed ≈ 82 · heavy padding ≈ 80 · "not" added ≈ 61 · half the sentence ≈ 33.
- **UI:** level switch has all three levels live; rule line, prompt and marking note change with the level; legend reads "missing core word" and "connector / (bracket) left out – fine"; new lines: "Replaced (no synonyms at Level 3)", "Pronoun left out – counts half", "Fluency", "Added words (over-fluency)", "Connectors left out – fine". "You wrote": dotted red = replaced word, dashed = your own connectors.
- **Return from a word card (UX fix):** opening a word (📖 in the word-by-word table, or any word link) from a verse screen no longer ends the verse session. The session is parked (`VPARK`), the Learn tab shows a "Verse practice paused – Return" bar and a "📜 Back to verse" button (also after "‹ Back" to the word list and after "Ask me about this word"); Return brings back the same verse with its feedback. Tapping a bottom tab or starting a new verse session drops the parked one.
- **Small fix at Level 1:** typing both sides of a book "a / b" alternative no longer counts the second as an extra word (14 verses used to score 98–99 on the book's own sentence; now 100).
- **Known limits:** the Book 1 word-by-word table still uses the Level 1 word match (a wrong form shows ✓ there; the sentence marks above show it). At Level 3 demonstratives (this, that, these) and "He who / That which" fall under connectors, so they are optional; "all" is soft (half) – so "You all" → "you" is fine, but كُلّ "All" also costs only half when left out. A synonym is detected only when an unmatched typed word sits near the missing core word; otherwise it shows as "missing" + "added word".
- **For Adeel to check on the phone:** Level 3 scores feel fair on a few verses you know (a fluent rewrite should reach 100; a synonym should not) · the paused-verse bar and "Back to verse" work from the word-by-word table · Level 1 / 2 / 3 best scores stay separate.
- **Not built:** verse questions in the day plan / mixed test, "make the form" drill, user guide (last stage).
- **Next:** test Level 3 on the phone and report. Then either verses in the day plan / mixed test (**Sonnet** can do it – it reuses `vPickWeighted` and the existing session) or the user guide (last stage). Attach this Notes file and `Mafaheem_Trainer.html`.

---

## Stage 3, step 5 result (chat 12) – "Make the form" drill built

**Done:** `Mafaheem_Trainer.html` has a new verb drill **Make the form** (Drills tab → Verbs; also in the mixed test, "Ask me about this word" and weak-word practice through `qtypes`). One release, one file; verse feature untouched. Tested in headless Chrome (all 495 word × target questions build with 4 distinct options, correct highlight ranges, rule and tip; all 5,181 word × question-type combinations still build; UI flow; mistakes log; backup round trip).

- **What it asks:** the book's word (e.g. خَلَقَ, (He) created) + "He · past → They · past"; 4 Arabic choices. The answer is **made by rule** from the word's letters: past She = + تْ (L18), They = ـُ + وا (L19), You = sukun + تَ (L20), You all = sukun + تُمْ (L21), I = sukun + تُ, We = sukun + نَا (L22), long verbs take the same endings (L23, added to the rule box), present He + ونَ = They (L25) and back. Past ↔ present (L24) only for the 9 verbs where the books themselves give both words with the same letters (خَلَقَ/يَخْلُقُ, آمَنَ/يُؤْمِنُ, جَعَلَ, كَفَرَ, عَمِلَ, كَسَبَ, كَذَّبَ, رَزَقَ, اَمَرَ) – no present form is invented. The source can be any Book 4 form of the word (the rule is run backwards to the He base, then forwards; the round trip must give back the printed word exactly, or the word is left out).
- **Not in the drill (rule 1):** command, don't, لَمْ / لَنْ, passive, تـ / نـ / أـ present persons – nothing is shown with the pattern label; those forms are simply not asked here.
- **Left out as irregular / unsafe (automatic, listed in ⚙ → Checks for Adeel → 4, and in `Make_the_form_check.md`):** hollow (قَالَ، كَانَ، جَاءَ: only She / They kept, as in L18–19), doubled, hamza-final (no They), ends in ن / ت (no We / You / I – the Qur'an writes آمَنَّا), defective by letters or by the tagged root (هَدَى، يَدْعُونَ، يَتَّقُونَ – out), partial harakat or non-pattern spellings (اَرسَلنا، اِختَلَفُو، آمَنَّا – out). Result: **117 verbs in** (58 past, 59 present), 62 out, 16 limited.
- **Wrong answers:** two other persons of the same verb + one common slip (no sukun: خَلَقَتَ; fatha kept before وا; تَ for تُ; تـ prefix for ي). Mistakes are logged as "You chose She (past) form → it was They (past) form", so Mistakes groups them by form; the deciding letters are highlighted on the generated word (ending orange, ي prefix blue), with a one-line tip and "Show rule" (Book 4 lesson). Progress, weights, Mastered / PhD rules, backup / restore / reset: unchanged (`qt = 'make'`).
- **Code:** `MAKE THE FORM` block after the root families (`mkBuild`, `MK`, `MK_EXCLUDED`, `mkTargets`, `mkOptions`, `mkHl`), `case 'make'` in `makeQ`, a `q.make` branch in `renderSession`, `make` in `DRILLS`, `QT_NAME`, `DRILL_T`. Typed (not multiple-choice) answers are not built yet.
- **For Adeel to check:** `Make_the_form_check.md` sections A–C (left-out verbs, limited verbs, the 9 pairs) · on the phone: the 4 Arabic options fit in two columns for short words and one column for long words (اِسْتَكْبَرْتُمْ) · the highlighted ending keeps the word's shape in Amiri.
- **Not built (targets, in order):** (1) verse questions in the day plan / mixed test; (2) **typed answers for Make the form** (Adeel's target: type the Arabic form; compare after ک=ك, ی=ي, and decide whether harakat must match – the drill's rule-generated word is the key); (3) user guide (last stage).
- **Next:** verses in the day plan / mixed test (**Sonnet** – reuses `vPickWeighted` and the verse session). Attach this Notes file and `Mafaheem_Trainer.html`.

---

## Stage 3, step 6 result (chat 13) – verses in the day plan and the mixed test

**Phone test of step 5 ("Make the form"): not reported** (the result line was left blank) – please test it with this release.

**Done:** one release, one file, no logins. Word drills, Make the form and the three verse judges are untouched. No new storage keys (`S.vp / vp2 / vp3`, `S.vlog`, `S.vlevel` only); backup / restore / reset unchanged; an old backup without Level 2 / 3 data still restores. Tested in headless Chrome (74 checks: all 343 verses fall in a day, day walk-through to done, test sessions with verses, quit, levels 2 and 3, old-backup restore, all days render) and a phone-width screenshot; not yet tested on a real phone.

- **Today tab – new step 4 "Verses"** (Mixed test is now step 5). It shows the verses of that day's lessons at the level chosen in the Verses tab, e.g. "Level 1 · 3 Excellent of 30 · 26 left to check". **Checked** = a try without word help (a best score exists); **Done** = every verse of the day checked at least once; the "Excellent" count = verses whose best is 85+. Nothing is stored for the step – it is worked out from `S.vp / vp2 / vp3`, so switching level shows that level's progress. Days with no verses show the step as "not needed". "Day complete" now also needs this step.
- **Day session:** uses `vStart` (the normal verse screen, scoring and storage). 10 unchecked verses per run, in book order; the end screen shows "Day N verses: X Excellent of Y", a "Keep going (n left)" button, and "Practise these again" for verses under 85. When all are checked, "Again" picks 10 of the day's verses weighted to weak ones (`vPickWeighted`).
- **Mixed test (Today step 5, Test tab 20 / Quick 10 / 30):** same length as before; **2 / 3 / 4 verses** (for 10 / 20 / 30 questions) replace word questions, taken from the lessons of Day 1 to the current day with `vPickWeighted` (weak and untried verses are favoured), spread through the test. A verse appears as the normal verse screen inside the test (progress bar and counter of the whole test), then the test continues. **One score at the end:** a verse counts as one answer – right = Excellent (85+) on the first check without word help; later "Try again" tries still update the verse's stored progress but not the test score. Verses under 85 are listed at the end ("Verses to look at again"). The 📖 word links are switched off inside a test so the test cannot be lost; ✕ stops the test and keeps saved answers.
- **Code:** `dayVerseIds / dayVerseStat`, `stepStatus().verses`, `stepSession('verses')`, `mixedItems(n, pool)` (verse items are `{vid}`), `nextQ` starts an embedded verse (`VS.emb`), `vCheck` counts it once, `vAdvance` / `vquit` / `render` order (verse screen first) handle the embedded case, `ACT.verses`, `ACT.vday`.
- **Decisions for Adeel to check:** (1) a verse in the test counts right only at 85+ and without word help – say if 70+ should count; (2) a with-help try does not count as "checked" for the day step; (3) "30 questions from all 792 words" still takes its verses from the lessons covered so far.
- **For Adeel to check on the phone:** step 4 text fits; the day verse session and its end card; a mixed test shows 3 verses in 20 and returns to the word questions; Quit inside a verse in a test; Back / Next buttons fit.
- **Not built:** user guide (last stage). Typed answers for Make the form are **postponed** (Adeel, chat 13: not for now).
- **Next:** Adeel's phone test of steps 5 and 6 (fix anything found first); if all is well, the **user guide** (last stage, **Sonnet** – screenshots or audio, Adeel to choose) – attach this Notes file and `Mafaheem_Trainer.html`.

---

## Stage 4 result (chat 14) – user guide built into the app

**Done:** `Mafaheem_Trainer.html` now has a picture guide inside the app (no PDF, no separate file). Open it with the **?** button in the header (next to ⚙) or the "How to use this app" card at the bottom of Today; **‹ Back** returns. Still one file, no logins, no new storage; word drills, verses, backup / restore unchanged. File grew from about 0.8 MB to 1.4 MB (12 screenshots embedded as small JPEGs). Tested in headless Chrome (open, back, switching tabs, ⚙, dark theme, no errors, no sideways scroll); not yet tested on a real phone.

- **Content (7 short sections, flowchart + real screenshot each):** big picture · daily plan · six tabs · answering (right / wrong, letter colours) · typed answers · Mastered / PhD Mastered · verses (levels, score bands, word colours) · keeping progress safe (backup / restore).
- **Code:** `GUIDE_HTML` + `viewGuide()` before `viewMore()`; `V.guide`; `ACT.guide` / `ACT.gback`; `#btnHelp`; all guide CSS is under `.gd` with `gd-` class names so it cannot clash with the app's styles.
- **If the app's screens change:** the screenshots are fixed pictures and will need retaking.
- **For Adeel to check on the phone:** the ? button fits beside ⚙ · the guide reads well at phone width (flowcharts, screenshots) · Back works.
- **Not built:** nothing planned; typed answers for Make the form remain postponed.

---

## Stage 5 result (chat 14) – "I think I'm right" now lets the user accept an answer

**Done in `Mafaheem_Trainer.html`:** typed-meaning answers marked wrong can be flagged with **I think I'm right**. A panel **"Your flagged answers"** then appears under the question (Arabic, the book's meaning, what was typed, **OK** and ✕). Pressing **OK** stores the typed answer in the browser (`S.acc`, by word id) and from then on `judgeTyped` marks that answer correct for that word. Nothing in the code or word data changes; the book's meaning is never changed or shown differently.
- The user of the app presses OK (no teacher / login). ✕ removes a flag. The same list is in ⚙ → Flagged answers, and ⚙ → **Answers I accepted** lets a mistaken OK be taken back.
- **Save backup / Restore backup** include accepted answers (they live inside the saved progress). **Reset all** clears them.
- Near answers (for example "he gives authority" against "(He) gives authority to") are left as they are, by decision.
- Typed answers in "Make the form" and verses are not affected. The in-app guide (typed answers section and screenshot) was updated.
- **For Adeel to check on the phone:** flag a wrong answer, see the panel, press OK, meet the same word again and type the same answer (should be marked right); after Reset all it is marked wrong again.

---

## Stage 6 result (chat 14) – verses no longer restart from verse 1

**Problem:** the Lesson button / Practise opened every verse of the lesson from verse 1, even verses already at 85%+.
**Done in `Mafaheem_Trainer.html` (verses tab, current level):**
- **Lesson N · X left ›** and the lesson card's **Continue (X left)** now start with the verses not yet at 85%+ (not tried or below 85), in book order, then add up to **2 recall verses** (already 85%+, practised longest ago, ties random). The session title says e.g. "6 to go + 2 to recall".
- **Redo whole lesson** (small button in the lesson card, shown once some verses are done) opens all verses as before.
- When every verse of a lesson is 85%+, the big button moves to the next lesson (as before); if a finished lesson is opened with Practise it opens all its verses.
- Unchanged: tapping a single verse, Weak verses, Mixed 10, "Practise these again", scoring. The in-app guide has a short tip about this.
- **For Adeel to check on the phone:** after a good score on verse 1, the Lesson button should start at the first verse still below 85%, with 1 or 2 earlier good verses at the end.


## Stage 7 result (chat 15) – fixes and public release
- **Link:** https://excellenceeduhub.vercel.app/mafaheem-trainer.html (file to upload: `mafaheem-trainer.html`, next to `learning-app.html`). The "Mafaheem Master" box in `learning-app.html` must point to it. Storage key unchanged: `mafaheem_trainer_v1` (new web address = new storage: old progress moves only by Save backup / Restore).
- **Files:** `mafaheem-trainer.html` = the only file that goes online (scrambled: minified code, compressed and encoded data). `Mafaheem_Trainer_source.html` = readable version, keep it private; every future change is made here and then rebuilt with `build/build.mjs` (`node build.mjs <source> <out>`; esbuild). Scrambling only makes copying harder; it is not protection.
- **Step 6 rebuilt:** Today now has 5 steps: 1 Learn, 2 Quiz, 3 Review, 4 Verses (10 verses of the day, book order first), 5 Mixed test (2 / 3 / 4 verses inside the 10 / 20 / 30 question test). A verse in a test counts right at 85+ without Word help.
- **Typed meanings:** the book's brackets may be typed or left out; all meanings of a word may be joined with " - " (and " / "); case, hyphens and apostrophes still ignored.
- **Verse scoring:** judge weights unchanged. New caps at all 3 levels: a "not / no" added or missing caps the total at 49; Excellent (85+) needs no missing required word, no synonym replacement (L3), no wrong tense/agreement or grammar slip (L2, L3), no reordering (L1), otherwise capped at 84. Spelling slips, left-out connectors/brackets and left-out small words (towards, upon, with, there…) do not block Excellent. One-line reason is shown. The book's own sentence scores 100 at all 3 levels for all 343 verses.
- **PhD Mastered:** new rule above (old PhD status is not carried over). Verse PhD counts show on the Today verses card and in the Verses tab. Mastered (2 right in a row) unchanged.
- **Safety:** every field of a restored backup and of the saved progress is checked at start-up (types, ranges, unknown ids dropped); a broken file says "not a valid backup" and changes nothing; a restore asks first; an emergency page (Reload / Reset) shows if a screen fails.
- **Public cleanliness:** "Checks for Adeel" removed; internal wording made neutral; Book 1 Lesson 8 note = "The book prints no harakat in this lesson; standard harakat are added for reading."; data-check notes under verses hidden except neutral ones; no date in the footer; footer "© 2026 Excellence Educational Hub. All rights reserved."; logo in the header links to https://excellenceeduhub.vercel.app (same tab); iPhone hint next to Save backup.
- **Testing (360 px, light + dark, source and scrambled file):** 792 words x all question types; 343 verses x 3 levels = 100; caps; typed brackets; restore (good, old, empty, damaged, wrong app); reset; damaged saved progress; emergency page; day verse session; mixed test with verses; guide; no console errors.
- **Left for Adeel to check:** (1) Book 1 Lesson 5 footnote wording was never checked against the printed book. (2) Test hook: opening the page with `#mf-selftest` exposes internal test functions (harmless). (3) Upload and replace the link line in `learning-app.html` (needs the real file).


## Stage 8 result (chat 15) – Listen mode
- **Where:** Verses tab → "🎧 Listen mode" card at the top → Open. Uses the browser's own voices (speechSynthesis); no internet needed if the voices are installed on the phone.
- **Play pattern:** each verse = Arabic, then English (normal speed), then English again (slow), with a pause between the parts. The 5 verses of a session play twice (round 1 and 2), then the next session starts by itself. 343 verses = 69 sessions of 5 (the last has 3).
- **Two modes:** "All verses" (69 sessions) and "One lesson" (sessions of 5 inside the chosen lesson). Each keeps its own saved place and its own list of finished sessions (✓).
- **Remembering:** the exact place (session, verse, round) is saved after every verse; the screen shows it and Play continues from there. Any session can be chosen from the list; ⏮ ◀ ▶ ⏭ move by session or verse.
- **Settings (saved, included in Save backup):** Arabic voice, English voice (pickers; "Automatic" = device default), Arabic speed, English speed (normal), English speed (slow round), pause (1 / 1.5 / 2 s), and words in the book's brackets (default: read them, without the bracket signs; can be set to skip). Decision to confirm: the answer "no" to "skip or read the bracket words" was read as "do not skip".
- **Limits:** the Arabic voice depends on the phone; on iPhone speech usually stops when the screen locks or the app is left (the screen-awake request is used where the browser allows it, not on iOS 14). Pause stops the voice and continues the same part later.
- **Testing:** with a pretend speech engine: order of parts, slow speed lower, 5 verses x 2 rounds then next session, done marks, pause, place remembered after reload, jump to any session, lesson mode with separate places, brackets, leaving the screen stops the voice, browser without speech support, repaired settings, old backups; light and dark, 360 px. Real voices were not tested here (none in the test browser): Adeel to check on the phone.
- **Left for Adeel to check:** (1) real Arabic and English voices on his phone; (2) Book 1 Lesson 5 footnote wording (from Stage 7).


## Stage 9 result (chat 15) – Mistakes sheet
- **Why:** the same mistakes keep coming back (e.g. "sent down" instead of "revealed", "for him" instead of "his", "the" before "Straight Path"). Step 1 = record every mistake with the details; step 2 (next chat) = Adeel sends the sheet, Claude analyses the patterns and builds a targeted practice from them. The aim: score 85+ on verses.
- **What is recorded:** every verse try that was not perfect (score, level, the typed text, missed / extra / moved / replaced words, spelling slips, wrong forms, "not/no" changed, cap reason, word help used, where it was done: verses / day / test) in `S.mlog` (last 2,500, checked like all progress, included in Save backup). Word mistakes were already kept in `S.log` (last 2,000: question type, the wrong answer, the right answer).
- **Sheet:** More → "Save mistakes sheet" gives `mafaheem_mistakes_YYYY-MM-DD.csv` (opens in Excel / Sheets, Arabic included). Columns: date_time, kind, item_id, book, lesson, question_type_or_level, arabic, book_answer, my_answer, score, word_help_used, missed_words, extra_words, moved_or_reordered, replaced_words, spelling_slips, wrong_form_or_grammar, not_no_changed, score_cap, where, times_wrong_so_far. Older verse records (before this update) appear as "older record, typed text not kept".
- **Hosting:** the app file is also in the private GitHub repo `excellencecentretuition-blip/mafaheem-iqc` as `index.html` (GitHub Pages link after the repo is public: https://excellencecentretuition-blip.github.io/mafaheem-iqc/). Progress is per web address: move it with Save backup / Restore.
- **For the next chat attach:** `Mafaheem_Notes.md`, `Mafaheem_Trainer_source.html`, and the mistakes sheet (.csv). Use Sonnet.

- **"I was right" button (added after Stage 9):** when a verse score is capped (84 or 49), the feedback shows a small button "I was right". Pressing it lifts the cap for that try only: the score becomes the uncapped score, progress is recorded as if there had been no cap (Excellent / PhD days count; in a test it counts as right if 85+ without help), and the mistakes sheet keeps the row with "cap lifted by me" and the missed words, so the sheet still shows what the book had. No other rule changed. A not-capped result shows no button.
- **Tick list on "Verses to look at again" (added after Stage 9):** at the end of a verse session and of a test, every listed verse has a tick box (all ticked at first). "Untick all / Tick all" and a button "Practise selected (N)" start a session with only the ticked verses. Tapping the verse itself still opens it. (Words: the "Practise the mistakes" button is unchanged.) A bug was fixed in the mistakes sheet: a verse mistake could appear twice (also as an "older record").

## Stage 10 result – analysis of the first mistakes sheet and what was built
- **Findings (sheet of 7 Dec: 760 rows; 141 verse tries with typed text, all Level 1, average 71%, 22% reached 85):** 61% of missed words are small words ("the" alone 90 plus 117 in older records; then all, which / that / who, they / you / it / them, will, themselves). Other repeated slips: "revealed" versus "sent / sent down" (book uses both, verse by verse); Messenger versus Prophet; "you all" versus "they all" (person); believe / believed; singular / plural; missing "to" in phrases like "gives authority to". Hardest typed words: 22.14 فَلْيَتَوَكَّلِ الْمُؤْمِنُونَ, 24.17 يَقُومُ, 25.26 لَا يَحْسَبَنَّ, 22.16 لَمْ يَرْتَابُوا, 07.03 دُون, 18.24 تُجْزَى, 24.13 كُونُوا. Repeating works (B2L11V07 62 → 98 in 8 tries). Of 28 "I was right" presses, 14 were a missing "the". Adeel decided to keep the cap as it is (a missing "the" / "a" still blocks Excellent).
- **Built (1) "My past slips on this verse":** button on every verse screen (also in tests); shows what was left out / added / out of order / replaced / spelling / wrong form on that verse before, with counts, tries and best score. It does not count as Word help and keeps the typed text.
- **Built (2) "🎯 My weak spots":** top of the Test tab. Quick 10 (3 verses + 7 words) or 20 (5 verses + 15 words), built from the mistakes: verses with most recorded slips (left out once the last try is 90+) and typed meanings with most wrong answers (not PhD), padded from the day's words when there are too few. Verses are mixed into the test like in the Mixed test.
- **Not built yet (offered, not chosen):** (3) small-word and pair drills ("the", "all", which / that / who blanks; messenger / prophet; revealed / sent down; you all / they all).
- **Next time attach:** `Mafaheem_Notes.md`, `Mafaheem_Trainer_source.html`, and a new mistakes sheet to compare progress (first sheet: verse average 71%, 22% at 85+).

## Stage 11 result (chat 16) – Word sheet
- **Where:** Learn tab → "📋 Word sheet" card at the top → Open. All 792 words in book order, one row each (number, Arabic, a box for the meaning, Check, I know). A small dashboard on top: Round, done / 792, ✓ first try, 1–2 tries, 3+ tries, confusion, tried-not-yet, not tried.
- **Typed answer (Check or Enter):** strict, the same judge as typed meanings (`judgeTyped`, the person's own accepted answers still count; a one-letter slip counts as not right). Right → the row moves to the folded "✓ Done" group and the next box gets the focus. Not right → the book's meaning is shown, the box is left empty for a later try, with "Hide" and "? I have confusion". Typed answers also count in the normal word progress (`record`, qt `type`: Mastered / PhD and the mistakes log).
- **I know:** shows the book's meaning (and what was typed). Then: ✓ I was correct (counts as right) · ✗ I was wrong (one try, back to blank) · ? I have confusion (one try + confusion noted, back to blank). "I know" answers do not touch the normal word progress.
- **First-try ✓:** right with no earlier not-right try and no verse looked at (Adeel: looking at the verse is allowed but takes away the tick). "I know → I was correct" on the first try also gets the tick (he said: treat it as written).
- **Verse button (tap the Arabic word):** the book's own verses that contain the word (letters matched, harakat ignored; `WSV` finder), its own lesson first, the word highlighted, English hidden until "Show English". 735 of 792 words have at least one verse (716 in their own lesson); the other 57 are only in the word lists and short exercises, and the panel says so. A match with a different ending (e.g. a verb with وا) is labelled "same letters, other form".
- **Filters:** All / Book / Lesson, and All · Weak (3+ tries) · Strong ✓ · ? Confusion. "Practise weak words" starts a normal typed session (up to 30). After all 792: "Start round N" (sheet blank again; the round's results are kept) or "Go to the verses". A new round can also be started at any time.
- **Report:** "Save report" gives `mafaheem_word_sheet_roundN_DATE.csv`: one row per word (status, tries to right, first-try tick, typed / I know, verse seen, not-right count, confusion count, everything typed, confusion notes, and the last 5 rounds' tries and ticks). The mistakes sheet (More) now also has every word-sheet event ("Word sheet (round N)").
- **Storage:** `S.ws = { r, st, w: {id: {a, d, f, h, v, c, t}}, log (last 4,000), hist (rounds) }` inside `mafaheem_trainer_v1`; checked at start-up and on restore (`cleanWs`); Save backup / Restore / Reset all include it; an old backup restores with an empty sheet.
- **Testing:** `tests/sheet2.mjs` (87 checks, light + dark, 360 px, source and built file); the other test files unchanged (the one `more.mjs` failure, "cap 84" on B3L24V09 / B3L26V03, was already there before this stage).
- **Next (agreed):** after Adeel uses the sheet, he shares the word-sheet report (+ a new mistakes sheet). Then: discuss the confusions (will / shall etc.), and build help for weak verses (pair cards, blanks for his own missed words, a weak-verse Listen playlist). He may also want a similar sheet for all 343 verses.

## Stage 12 result (chat 16, 12 Dec) – Study guide, Form detective, Recheck
- **Analysis of the round-1 report (12 Dec):** 604/792 done, 470 first-try ✓ (59%), 188 not yet (128 in Book 3). By kind (✓ first try): particles 78%, nouns 68%, plural nouns 48%, commands 47%, verbs He 45%, They 42%, passive 25%, لَمْ/لَنْ/فَلْ 20%. 523 of the right answers were "I know", only 81 typed. Main problems: verb form (person, command vs past ـوا, لَمْ, passive, form IV causative), noun vs verb, look-alikes, synonyms vs the book's word, will/shall.
- **"all" in the book (Adeel asked; he chose NOT to make it optional):** "You" is always consistent (one = You, plural = You all). "They": Book 1 mixed (They: يَتَفَكَّرُونَ، يَعْقِلُونَ، آمَنُوا، جَاءُوا بِ · They all: اِتَّبَعُوا، يُؤْمِنُونَ، يُوقِنُونَ، يَتَذَكَّرُونَ); Book 2 "They all" except قَالُوا، خَسِرُوا، اِتَّقَوْا; Book 3 "They" except يَكْذِبُونَ.
- **📘 Study guide** (Learn tab card, also from the Word sheet): the whole report and rules A–J with his own slips, twins, will/shall lists and a 3-day plan, dated 12 Dec 2026. `STUDY_GUIDE` (HTML string in the source; edit it there), view `viewStudy`, "Print / Save as PDF" uses the browser's print (print CSS hides the header and nav).
- **🔍 Form detective** (`FD_*`, `viewFD`): a verb is shown; 4 choices "kind · who" (correct + 3 near confusions from `FD_NEAR` / `FD_PSWAP`); after the answer: clue letters coloured (the verb readings' `hl`), the book meaning, "How to spot it" steps (`FD_HOW`) and "Don't mix it up with" (same letters, or `FD_FAM` families). Pools: my weak verbs (no first-try ✓ in the sheet), all verbs (single-reading verbs only), Book 1/2/3. 15 per set, round-robin over kinds; end: score, misses, "Again with my misses". `S.fd.c[kind] = [right, asked]`.
- **🔁 Recheck my ✓ words:** a second sheet (`S.wr`, same code as the Word sheet with `WSK = 'wr'`; `wsWords()` = its `ids`) of the words with the first-try ✓ in the 792 sheet (`wsFirstIds`, or the last finished round's if the current round has none). Own rounds, report `mafaheem_recheck_roundN_DATE.csv`, rows in the mistakes sheet as "Recheck ✓ words (round N)". "Rebuild from my current ✓ words" makes a new list. It does not change the 792 sheet.
- **Start-up warning learned:** `cleanState` runs before later `const`s exist; `cleanFd` keeps its own key list (using `FD_CAT` there threw at start-up and lost the saved data in tests).
- **Tests:** `tests/guide3.mjs` (50 checks, light + dark), `sheet2.mjs` 87, others unchanged (`more.mjs` "cap 84" was already failing before).
- **Guide update (12 Dec, later):** section 2 rewritten: why "all" (plural 3+ vs dual), the lesson pattern (L1–5 They · L6–20 They all except قَالُوا، خَسِرُوا، اِتَّقَوْا · L21–32 They except يَكْذِبُونَ), hooks, and the finding that the verse translations do NOT follow it ("they" usual, "they all" in ~15 verses, الَّذِينَ + verb = "those who"), so: words follow the lesson pattern, verses follow each verse. Section 13 is now "My plan, in order" (sittings Day 1–3 with verses optional after each finished lesson, Day 4+ verses Book 3 → 2 → 1).

## Stage 13 result (chat 16, 12 Dec night) – Form Coach: ONE study stream (built as in COACH-PLAN.md)
- **Entry:** big "▶ Continue my study" button at the top of Today and Learn (`coContinueCard`, act `coach`). The coach view hides the bottom nav (`body.coachon`) and uses a fixed bottom button bar (`.cobar`).
- **Stream:** for forms 1→9 (`CO_U`, teach text `CO_TEACH`, one-line rules `CO_RULE`): teach screens → practice (8 words, weak first; from form 3, 1 in 3 mixed in from earlier forms) → "In the verses" (3 verses, word highlighted, `WSV`) → that form's Word-sheet not-yet words (max 10, updates `S.ws`) → after forms 4 and 9 a Recheck block (40, updates `S.wr`) → form done → next. After form 9: My traps, then endless mixed sets (traps first).
- **Practice item:** (verbs, can be switched off in ☰) name the form first with 4 chips (`fdOptions`); wrong → "It is …" + clues + FD_HOW. Then optional typed answer (Check, strict `judgeTyped`, feeds word progress) or I know → reveal: book meaning, "I wrote" with the book words I missed highlighted, label + pattern line (فَعَلَ model) + root chips → ✓ I was right · ≈ Close · ✗ I was wrong. ✗ / ≈ → "The rule again" + "What did I think?" (saved). Misses come back 3 and ~10 items later; cleared after 2 rights in a row. Practice under 75% → the form once more (once).
- **فَعَلَ view (`coMap`):** root letters from `w.roots[0]` mapped onto the word only when exactly one mapping exists (clue letters in front/at the end skipped; for "He" the last root letter may be the hl "ending"); model line only for sound roots, no shadda on ف, only ا/ت/ط between ف and ع and long vowels between ع and ل. 204 of 290 verbs coloured, 155 with a model line (weak roots are left uncoloured on purpose).
- **Exam check:** once a day from day 2 (asked when the stream opens; "Later" allowed): 20 words typed + 2 verses typed (`judgeL1` ≥ 85 = right); % kept in `S.coach.ex`; the place is saved in `S.coach.ret` and restored. Also from ☰ "Exam check now".
- **Breaks** every 25 minutes; "That's today's plan" after form 5 on day 1 and after form 9 on day 2.
- **Report:** ☰ → Save coach report (`mafaheem_coach_report_DATE.csv`: unit, step, mixed, verdict, form named right, what I typed/thought, verse seen); misses also in the mistakes sheet ("Form coach – form N").
- **State:** `S.coach` (`cleanCoach` / `coCleanPos`, own key lists, start-up safe). Tests: `tests/coach.mjs` 70 checks (light + dark).

## Stage 14 result (chat 17, 13 Dec 2026) – 🧭 Which meaning here? (so / then, no / not, that which…)
- **Why:** the word list gives several meanings; the verse uses one (Adeel: فَقَالَ "so he said" vs his "then he said"). Analysis in `VERSE-CHOICES.md`: the book keeps the same choice within a lesson (76% of same-lesson pairs agree), and a few real rules exist.
- **Where:** Learn tab → "🧭 Which meaning here?" (view `viewMC`, `V.mc`, acts `mc*`). Start screen: Mixed 12, per family (فَ, لَا, مَا, ذٰلِكَ, أَنْزَلَ, إِلَى), My misses, My accuracy; "Rule cards".
- **Data:** `MC_ITEMS` (223 items: فَ 63, لَا 48, إِلَى 42, مَا 32, أَنْزَلَ 21, ذٰلِكَ 17) = `{v: verse id, t: word position in `vArabic(v).split(/\s+/)`, f: family, y: kind, o: choices, a: the book's choice}`. Made from the 343 verses; فَ and إِلَى choices were read by hand from the verse English, لَا / ذٰلِكَ / أَنْزَلَ / مَا by script and checked by eye (5 unclear مَا verses left out). Only clear cases are in; every other word is not (جَعَلَ، خَيْر، إِنْ، مَنْ… have no rule yet).
- **Question:** the verse, the word highlighted, 2–3 buttons; after the answer: the verse's English + either **Rule** (cmd, nom, res, la_verb, la_noun, ma_rel, ma_not, dh_fi, dh_after, seq) or **habit** (the choices made in the same lesson, and in all lessons).
- **Rule cards:** counted live from `MC_ITEMS` (exceptions listed). Counts: فَ + command: so 14 of 16 (then: B1L03V06, B2L16V02); new statement: so 6/6; result: so 2/2; story steps: Book 1 so 2/2, Books 2–3 then 5/5; لَا + verb: not 33/33; لَا + noun: no 15/15; مَا after word/preposition: that which 16/16; مَا + verb at clause start: not 16/16; فِي ذٰلِكَ: this 5/5. No rule: فَ after if/whoever (then 16, so 7), فَلْ (then 3, so 1), ذٰلِكَ at the start (this 5, that 2), كَذٰلِكَ (2/2), أَنْزَلَ (sent down 15, revealed 6, by lesson: L9 sent down; L28, 25, 29 revealed), إِلَى (towards 25, to 17).
- **Coach chip:** in the Coach's "In the verses" step, after "I know", a small card "🧭 Which meaning?" appears under the verse when the highlighted word is in `MC_ITEMS` (`mcChip`).
- **State:** `S.mc = { c: { family: [right, asked] }, m: [last 120 missed keys 'verseId#t'] }`, `cleanMc` (own key list, start-up safe), in Save backup / Restore / Reset. Not yet in the mistakes sheet or the coach report.
- **Tests:** `tests/choice.mjs` (72 checks, light + dark); coach 70, guide3 50, sheet2 87 still pass.
- **Left for Adeel to check:** the rules and lesson habits against the printed books before the exam (they were found by reading the verse English; Books 2–3 have no word-by-word tables). Ideas: add misses to the mistakes sheet; more words (جَعَلَ، خَيْر، سَمَاء / جَنَّة); a "what" question item for مَا.

## Stage 15 result (chat 18, 14 Dec 2026) – 🔗 My weak words (built as in WEAK-WORDS-PLAN.md)
- **Where:** Learn tab → "🔗 My weak words" (top of the gold card, above the study guide). View `viewWW`, `V.ww`, acts `ww*`. 4 tabs: Form rules (28 cards) · Pairs (19 pairs = 38 words) · Book word (15) · Hooks (140). Data `WW` = `weak-words/weak_words_data.json` copied as it is (Arabic exactly as in the data). Item keys: `R:rule.example`, `P:pair.a|b`, `B:n`, `H:word id`.
- **Practice:** every card's answer is hidden ("Tap to show"); tap again hides it; "Show all answers". Hooks: Book filter (All / 1 / 2 / 3), "Not ticked only", search (Arabic or English, filters without redrawing), "Tick when learned" with "n of 140 hooks learned".
- **Tests:** "Test this part" (rules 28, pairs 38 with both words of every pair, book 15), hooks 20 from the cards shown (not ticked first), "Test all, mixed (22)" = 5 rules + 3 pairs (6) + 4 book + 7 hooks. Form rules: 3 choices = book meaning, what he wrote, another verb of the same root from the word list (fallback: another example of the rule); "(Imperative)" is left out of the choice labels only (it gave the answer away), the full book meaning shows after. Feedback shows the rule. Pairs: 2 meanings; feedback shows both words, the clue letters and the note. Book word and Hooks: typed, strict `judgeTyped` (his accepted answers count, one letter off = not right), "I don't know" = not right; they feed word progress (`record`, qt `type`). The Book-word meaning shown is the word list's full meaning (e.g. "Wives (Plural of زَوْج)"); 14 of 15 are in the list (مُحْسِنِينَ found via 14.12). Hook wrong → tick removed, card comes back 4 later (max 2 times). End: score (first try), misses, "Again with my misses". Enter = Check / Next.
- **Report:** "Save report" → `mafaheem_weak_words_DATE.csv`, 221 rows: part, item_id, word_id, book, lesson, arabic, book_meaning, what I wrote on 14 Dec, practice tick, tests asked, right, wrong, everything typed or chosen (✓/✗), last result, last date. The mistakes sheet has every test answer as "Weak words – <part>".
- **State:** `S.ww = { k: {key: 1}, c: {part: [right, asked]}, log: [{t, k, x, ok}] (last 3000) }`, `cleanWw` (own key regex, start-up safe; broken data → empty), in Save backup / Restore / Reset.
- **Tests:** `tests/weak.mjs` 123 checks (light + dark, 360 px, source and built file). coach 70, choice 72, guide3 50, sheet2 87, core, flow2, listen, tick, spots all pass; `more.mjs` "cap 84" failure is the old one.
- **For Adeel to check:** the hook links and pictures and the "what I wrote" lines are from the 14 Dec analysis, not from the books.

## Stage 16a result (chat 19, 16 Dec 2026) – 🔗 Hooks for pairs and rules, shown everywhere
Adeel: hooks worked almost 100%; wants hooks for all pairs (look-alikes by letters or shape, e.g. يُضِلُّ / يَضُرُّ, and by English meaning), for all rules, and for all words. Agreed order: pairs + rules (16a, done) → word hooks Book 1 (16b) → Book 2 (16c) → Book 3 (16d).
- **Data** (`weak-words/hooks16.py` → `WW` in the app and `weak_words_data.json`): `WW.L` 130 look-alike pairs and `WW.M` 47 meaning twins as [word id, word id, hook]; `WW.P[i][7]` = hook for each of the 19 own pairs; `WW.RH` 29 rule hooks (`ww0–4` weak-word rules, `co1–9` Form Coach units, `fd_<cat>` Form detective, `mc_fa/la/ma/dh` Which meaning). Book meanings are never typed in: they come from the word list by id. Pairs were found by computer (same letters, one letter different, dots only, letters swapped) and then hand-picked; pairs with the same book meaning (e.g. نَهَار / يَوْم, both "Day") are left out because they cannot cost marks.
- **Pairs tab:** 3 groups: My pairs (19) · Look-alikes (130) · Meaning twins (47). Each pair card has a "🔗 Hook" tile (tap to show). Test: My pairs = all 38; the other groups = 15 pairs (30 questions), pairs I got wrong last time first. Feedback shows both words and the hook. Keys `L:i.a/b`, `M:i.a/b` (in `cleanWw`, report, mistakes sheet). "Test all, mixed" is now 26 = 5 rules + 2 my pairs + 2 look-alikes + 1 twin + 4 book + 7 hooks.
- **Rule hooks** (gold "🔗" line): under each weak-word rule and its test feedback; Form Coach rule boxes (again, wrong, traps, "The rule again"); Form detective "How to spot it" (start and Coach); Which meaning feedback.
- **Hooks everywhere:** `hookBox(w)` = the word's hook (if any) + its look-alikes / twins (own pairs first, no twin twice). Shown open after a wrong meaning answer in any quiz (Learn, Drills, Test, Mistakes) and in the Word sheet; shown closed ("🔗 Hook …", tap to open) on every word card.
- **Tests:** new `tests/hooks16.mjs` 50 checks; `weak.mjs` updated (575 items, mixed 26) 123; coach 70, choice 72 (its "accuracy kept after reload" check was flaky before: the random mixed question can be a فَ one; now allows 12 or 13), guide3 50, sheet2 87, core, flow2, listen, tick, spots all pass on source and built file.
- **For Adeel to check:** every hook (Urdu links, letter clues) is written by Claude, not from the books.
- **Next (16b–d):** word hooks for the other 652 words, one book per batch: Book 1 237, Book 2 161, Book 3 254. Same format as `WW.H` ({id, b, ar, m, r, t, l, p}); `ar` and `m` copied from the word list; a root link where a real one exists, else a sound trick; add to `WW.H` (the Hooks tab gets a "weak only / all" switch then, so the 140 stay easy to find).

## Stage 16a+ (18 Dec 2026) – hooks for the Word sheet round 1 report
Adeel sent `mafaheem_word_sheet_round1_2026-12-18.csv` (792 words: 725 done, 67 "tried, not yet"; no typed answers in it). He asked for a hook card for every wrong word that had none.
- 11 of the 67 already had hooks (11.08, 17.05, 18.03, 18.22, 19.25, 20.16, 22.17, 26.25, 29.18, 29.20, 31.12). The other **56 got new hook cards** (`weak-words/hooks_r1.py` → `WW.H`, each with `n: 2`; `ar` and `m` copied from the word list). `WW.H` now 196.
- Hooks tab: a "New (18 Dec)" filter button and a "new" pill on those cards. The new hooks also show in every quiz and word card through `hookBox`.
- Tests: `hooks16.mjs` 56, `weak.mjs` 123 (196 hooks, 631 items); all other tests pass on source and built file.
- **For Adeel to check:** the new hooks are written by Claude, not from the books.
- Still next: 16b–d word hooks for the remaining words (Book 1 222, Book 2 155, Book 3 219 without a hook = 596).

## Stage 17 result (18 Dec 2026) – 🎤 Competition mode
Agreed with Adeel in chat before building. Verses tab → "🎤 Competition mode" card → Open.
- **Each verse:** nothing on screen (no Arabic, no reference, no footnote, no word help, no slips). The Arabic (`vArabic`, browser voice and Arabic speed from Listen mode) is spoken, 2 s pause, spoken again; the learner types meanwhile. Timer starts after the 2nd reading; 🔁 Respeak any time (timer keeps running, extra replays counted); speed select on screen. Check → the same judge and feedback screen of the level chosen (Level 1/2/3), with the time on top; no "Try again". **Skip** = 0%. **I know ✓** only on verses scored 85%+ 3 or more times in Competition mode at this level: skips this time, no score. **Time limit** (Settings on the home screen): Off (default) / 30 / 45 / 60 / 90 s, countdown; at 0 what is written is checked (nothing written = 0%).
- **Sessions:** Mixed from ticked books (1, 2, 3, any), 5 or 10 verses (never more than 10), weak and new verses favoured; Weak (up to 10); Book by book = all verses of one lesson in book order, end card offers the next lesson.
- **End card:** average score, average time (checked tries), extra replays, each verse's score / time / replays / skipped / time limit / I know.
- **Storage (separate from S.vp):** `S.cp = { books, size, lim, p: {1:{},2:{},3:{}} }`, per verse `{ n, best, bt (fastest 85%+ time, s), w, ex (tries at 85%+), h: last 20 tries {d, s, t, rp, x (typed), k ok/skip/up} }`; `cleanCp` checks it on load and restore; backup / reset include it. Checked tries also go to the mistakes sheet (`S.mlog`, `src: 'comp'`). "I was right" works here too (`cpRight`).
- **Home list:** per lesson, each verse shows tries, best time and best score; tap to see every try (answer, score, time, replays, date).
- **Code:** `COMPETITION MODE` block before the test hook (`cpStart`, `cpPlayIntro`, `cpRespeak`, `cpFinish`, `cpAskHTML`, `cpEndHTML`, `viewComp`); comp sessions are `VS` with `comp: true` (renderVerse0 branches). Tests: `tests/comp.mjs` 52 checks; all other suites pass on source and built file.
- **For Adeel to check on the phone:** the real Arabic voice reads the verse clearly; the 2 s gap; typing while it speaks; the clock and countdown; I know after 3 Excellent tries.

## Stage 18 result (19 Dec 2026) – Release 1: Verse sheet + clean app for sharing
Agreed with Adeel on 19 Dec: the Trainer will be shared with other people, so his own reports and personal wording come out of the app, and a sheet of all 343 verses is added. (Release 2, not built yet: the full in-app guide with browser audio.)
- **📜 Verse sheet:** Verses tab → first card → Open (`V.vsheet`, view `viewVSheet`, acts `vs*`, block `VERSE SHEET (Stage 18)` before Listen mode). All 343 verses in book order, grouped by lesson; each lesson card has the lesson title, a short line (verse count and the surahs, built from the verse references, e.g. "10 verses · Surahs 1, 13, 16, 29, 30, 41, 42"), a progress bar, 🎧 Listen (opens Listen mode on that lesson) and ✍ Practise lesson; the card folds. Each row: number 1–343, verse number and reference, the Arabic, the book's English **hidden** until "Show English" (shown count kept), **✓ I know · ✗ Not yet** (press again to remove), ✍ Practise (opens the verse to type; quitting returns to the sheet). Best typed score shown as a pill when there is one. Ticks never touch the verse scores (`S.vp`).
- **Dashboard and filters:** I know / Not yet / Not ticked counts and bar; scope All · Book · Lesson; filters All · Not ticked · ✗ Not yet · ✓ I know (a tick under a filter moves the row out); Show all / Hide all English; "Practise Not yet (up to 10)" starts a verse session of the ticked verses in the scope; "New round" clears the ticks and keeps the round's totals; ⓘ Help.
- **Report:** `mafaheem_verse_sheet_roundN_DATE.csv`: no, verse_id, book, lesson, lesson_title, verse, reference, arabic, english, tick, tick_date, english_shown_times, best_typed_score.
- **Storage:** `S.vs = { r, st, w: {verseId: {k 0/1/2, t, e}}, log (last 3000), hist (rounds) }`, `cleanVs` (defined next to `cleanCp`, start-up safe), in defaults / Save backup / Restore / Reset.
- **Clean app:** 📘 "My report and study guide" removed completely (`STUDY_GUIDE`, `viewStudy`, acts `study*`, card and buttons). 🔗 "My weak words" is now **"Hooks and pairs"**: intro and dates (14 Dec, 209 words) removed; tabs Form rules · Pairs · Hooks (the **Book word** tab with the 15 personal fixes is no longer shown; its data `WW.B` is still in the file); "My pairs" renamed "Common mix-ups"; the "New (18 Dec)" filter and "new" pills removed; feedback says "You wrote" / "A common slip"; report column `what_i_wrote_on_14_dec` → `common_slip`, 616 rows; "Test all, mixed" is 22 (5 rules + 2 mix-ups + 2 look-alikes + 1 twin + 7 hooks + their pairs). The Word sheet's shortcut row now links to Hooks and pairs. Everything else (Form Coach, Form detective, Which meaning, Recheck, My weak spots, My past slips) is per-user data and stays.
- **Tests:** new `tests/vsheet.mjs` (76 checks, light + dark, 360 px, cleanliness + sheet + report + round + cleaner); `guide3.mjs` 44, `hooks16.mjs` 54, `weak.mjs` 113 updated for the removals; core, flow2, listen, tick, spots, sheet2, coach, choice, comp pass on source and built file; `more.mjs` "cap 84" is the old failure.
- **Hosting note:** GitHub shows the repo `mafaheem-iqc` as **public** now (it was private on 10 Dec), so GitHub Pages can be turned on for `main` (link would be https://excellencecentretuition-blip.github.io/mafaheem-iqc/). Nothing was changed in the repo settings.
- **For Adeel to check:** (1) the "short phrases above each lesson" were read as the lesson title + a one-line summary built from the data (verse count and surahs). If he meant the books' own Exercise 3 short phrases, they are not in the app's data and would have to be sent. (2) Whether the Form-rules cards (with "a common slip" lines from the 14 Dec analysis) should also go, or stay as generic examples. (3) The look of the sheet on his phone.

## Stage 19 result (19 Dec 2026) – Release 2: full in-app guide with browser audio
Agreed with Adeel on 19 Dec. The 12-screenshot picture guide of Stage 4 is **gone**; the guide is now text you can read or listen to. Release 1 (Stage 18) was already live.
- **Where:** the **?** button in the header, or the "How to use this app" card at the bottom of Today (`V.guide`, `viewGuide()`); ‹ Back closes it. No pictures (the app file got smaller: built `index.html` about 892 KB → 310 KB).
- **Content:** `GD_SECS`, **20 parts, 101 items** (about 3,400 words, roughly 22 minutes if read straight through; every part can be played on its own): Welcome · Today · Learn and word cards · Word sheet · Form Coach · Form detective · Which meaning here? · Hooks and pairs · Drills · Answering questions · Badges · Test · Verses (translate) · Verse sheet · Listen mode · Competition mode · Mistakes · Settings · Keep your progress safe · Using the audio. Each item = `{ic, h, t, ex?}`; `{W}` / `{V}` are filled with the word and verse counts; Arabic examples are only in `ex` and are **never spoken**. Written from the app's own screens and these notes, so it is generic (no personal reports or dates); nothing is quoted from the books.
- **Screen:** hero, sticky **player** under the header (status line, ⏮ previous part · ◀ previous sentence · ▶ Play / ⏸ Pause / ▶ Resume · ▶ next sentence · ⏭ next part · ⏹ Stop, and a **🎚️ Voice** button that opens voice + speed inside the player so they stay reachable while it reads), a folded **Contents** (20 jump buttons), then one card per part: "🔊 Listen to this part" (becomes "⏹ Stop this part"), an "open" button that goes to the real screen (`ggo`: Today, Learn, Word sheet, Form Coach, Form detective, Which meaning, Hooks and pairs, Drills, Test, Verses, Verse sheet, Listen, Competition, Mistakes, Settings), and the items, each with a small ▶ "read from here". The sentence being read is highlighted (gold) and scrolled to the middle.
- **Audio (`USER GUIDE` block before Competition mode):** `speechSynthesis`, state `GA`; `gdUnits()` = one unit per part heading + intro and one per item (121); `gdPlain` strips tags, emoji and symbols; `gdSpeak` (same token + watchdog pattern as Listen mode); `gaStartAt`, `gaRun`, `gaPause`, `gaStop`, `gaMove`, `gaUI`. Pause stops the voice and Resume reads the same sentence again (same as Listen mode). The voice stops when you leave the guide (Back, a tab, Settings, any session) and **pauses** when the page is hidden. A browser without speech shows a warning; the guide is still readable and Play only shows a message.
- **Saved settings:** the guide uses the English voice of Listen mode (`S.listen.vEn`, one choice for both) and a new `S.listen.gRate` (0.5–1.5, default 1; Slow 0.8 … Very fast 1.5) added to `cleanListen`, so backup, restore and reset include it; old backups get 1.
- **Removed:** `GUIDE_HTML`, its 12 screenshots and the old picture-guide CSS (the guide now uses its own `.gd` styles in the same place).
- **Tests:** new `tests/guide4.mjs` (92 checks, light + dark, 360 px: content and counts, spoken text has no Arabic / tags / emoji, wording of every button name against the source, layout and sticky player, contents jump, play order, pause / resume, next / previous sentence and part, stop, whole guide to the end, one part only, read from here, speed and voice (saved, applied at once), stops on Back / tab / Settings, pauses when hidden, all 16 "open" buttons, saved speed in backup and old backups, browser without speech) with a pretend speech engine; `flow2.mjs` guide check changed (text parts, no pictures). Real voices were not tested here (none in the test browser). Every other suite passes on the source and the built file (core 13, flow 6, flow2 20, listen 36, coach 70, comp 52, hooks16 54, weak 113, guide3 44, vsheet 76, sheet2 87, right, speed, sheet, tick, spots, choice); `more.mjs` "cap 84" is the old failure.
- **For Adeel to check on the phone:** (1) a real English voice reads the guide clearly and Pause / Resume, ◀ ▶, ⏮ ⏭ and "read from here" behave; (2) the highlight follows the voice and the player stays under the header; (3) the 🎚️ Voice box (voice + speed) is easy to reach; (4) on iPhone the sound usually stops when the screen locks; (5) the wording of each part: it is written by Claude, so check anything that does not match what he sees in the app (in particular the Form Coach part, the Competition "I know" rule and the verse score caps, which were taken from the notes and the code).
- **Next:** Stage 16b–d word hooks (Book 1 222, Book 2 155, Book 3 219); `learning-app.html` link; GitHub Pages on `main` when he wants it (repo is public).

## Stage 20 – overall audit (24 Dec 2026), batch A: word ↔ verse matching
Adeel asked for an overall audit (matching, navigation / return to the same place, content, unwanted parts, a longer day plan, app not only for him). Order agreed: **A matching fixes → B navigation → C day plan (up to ~90 days)**. Audit scripts: `audit/wv.mjs` (runs the app's own `WSV.find` on all 792 words), `audit/near.mjs`.
- **Audit facts (343 verses, not 342):** 57 words have no verse (mostly Lessons 25–32; checked separately: the exact words really are not in the verses). Of 2,949 verse matches only 319 had a label ("same letters, other form"); 2,630 had extra joined letters (و، ال، ب، ل، ه، هم …) and **no label**. 83 matches on 7 words were wrong: جِئْتُ(كُمْ) بِ (65: the bracket كُمْ was searched alone), أَلْوَان (11: "أل" read as the article, so it matched وَإِنَّ), الله (1), إِلٰه (2), تَجِد (1), أَلِيم (2), إِيَّاهُ (24 matches inside آيَاتِهِ, found on the re-check).
- **Fixes (Word sheet → word → 📜 verses):** `WSV` `meta` flags: the article ال is stripped only if the word itself starts with ال (أَلْوَان / أَلِيم do not); ة→ت only if the word ends in ة; a short bracket like (كُمْ) / (لَنْ) is never searched alone. Result: exactly those 7 words lose their wrong verses, every other word keeps all its verses.
- **Labels:** every verse card now has one label: **same word · with joined letters · other form of the word** (`kind` on each match; order = same, joined, other). Joined letters are shown **dimmed with a dotted line** inside the marked word (`wsSplit`, `wsTokHTML`); one legend line under the heading. Counts on the 792 words: same 1,969 · joined 2,426 · other 318.
- **Every place** the word stands in a verse is now marked (before: the first only).
- **Same-root hint** (`WSV.near`): for a word in no verse, a card "same root, different word" appears only in sure cases (3 firm root letters, root not flagged, the verse word is not another word of the list). Today only يَظْلِمُونَ → ظَالِمُونَ qualifies; every other no-verse word keeps the plain message.
- **Wording:** the 17 pair notes "you wrote “…”" are now "A common slip: “…”" (data in `weak-words/build.py`, `weak_words_data.json` and the app); "I wrote:" in two feedback lines is now "You wrote:". Not removed: `WW.B` (15 book-word fixes): hidden already, but wired into keys / report / tests; to be removed in a later clean-up with its tests.
- **Test hook:** `__T` now also holds `WSV`, `BY`, `wsShowVerses`. New `tests/match.mjs` (34 checks, light + dark, source and built file). All suites pass on the source and the built file (core 13, flow 6, flow2 20, listen 36, coach 70, comp 52, hooks16 54, weak 113, guide3 44, guide4 90, vsheet 76, sheet2 87, right 7, speed 3, sheet 8, tick 9, spots 10, choice 72, match 34).
- **Facts for batch B and C:**
  - B (navigation): the app has **no browser history** (0 uses of history / hashchange): the phone Back gesture leaves the app from any inner screen. 13 "‹ Back" buttons; only 3 return to the exact place (Back to verse, Back to the Word sheet, Back to the cards); most reset the scroll to the top.
  - C (plan): the day plan splits the 32 lessons into n days (`dayMap`, default 10, a day = whole lessons, so 32 is the maximum); a day's verses = the verses of its lessons. Only 232 of 343 verses have every word in the word list; most others contain ل / ب + pronoun forms (لَهُمْ، لَكُمْ، بِهِ، بِمَا) = grammar; **48 verses** contain words that are in no list. 15 verses need a word from a later lesson than their own. Simulation (words in lesson order, ~9 words a day): 60 days → 3 days unlock no verse; 90 days → 7 days with none and up to 17 verses on one day, so words must be re-ordered inside lessons so that every day completes at least one verse. Decision (Adeel: "do such that the product looks and serves the purpose"): no bonus words; the 48 verses stay as they are, marked "uses words beyond the word list" with the verse's own word help.


## Stage 20 batch B result (24 Dec 2026) – navigation: phone Back, return to the same place
- **How it works (`NAVIGATION` block before `/*TESTHOOK*/`, `NAV` next to `DECK`):** every screen has a key (`navKey`: tab, word card `w:id`, Word sheet `sheet:ws/wr`, coach / coach:menu / coach:traps, fd / mc / mc:rules / ww start screens, sessions and tests by object `S#`, `VS#`, `D#`, `fd#`, `mc#`, `ww#`, guide, more, listen, comp, vsheet). When the key changes, the screen left is kept on `NAV.st` (its navigation fields `NAVF`, the open session objects SES / VS / DECK / VPARK, `WSK`, scroll position and open `<details>`) and one browser history entry is added. `render`, `renderSession`, `renderDeck`, `renderVerse` call `navAfter()`; all renders of one tap count as one step (so guide → "Open the Word sheet" is one step).
- **Phone Back (popstate):** an open box (verse box, confirm box) closes first; a running session, verse session, competition or a started Hooks test asks the same "Stop …?" question as its ✕ (Cancel keeps it); otherwise one step back to the exact screen, scroll, filter, open card and session question. At the first screen: from another tab → Today; on Today → toast "Press Back again to leave the app" (2.5 s). `history.scrollRestoration = 'manual'`.
- **In-app buttons:** every "‹ Back" / close (`back, closemore, wsclose, fdclose, mcclose, wwclose, coexit, comenuclose, cotrapsclose, vsclose, lback, gback, cpback, vback`) = one step back when there is a step (`navWrap`: the button's own clean-up runs, then `navBack`), so it returns where you came from (e.g. guide → Word sheet → ‹ Back = guide at the same place; a word opened from a verse → ‹ Back = that verse with its feedback). A screen that is already on the stack (a session closes and shows the screen it started from, "Back to the cards", "home" after a test) counts as going back. A finished session / test is not kept as a step; a session replaced by a new one ("Again") is one step.
- **Before:** a word opened from a running quiz or verse ended the session; now Back returns to it at the same question.
- **Other UX fixes:** the Learn-cards "‹ Back" (previous card) and the Form Coach teach-screen "‹ Back" are now "‹ Previous"; the guide has a new Welcome item "Going back" (102 items; guide4 "read from here" index moved to 21).
- **Tests:** new `tests/nav.mjs` (86 checks, light + dark); `choice.mjs` updated (‹ Back from a test now goes to the Which meaning start screen). All suites pass on source and built file (core 13, flow 6, flow2 20, listen 36, coach 70, comp 52, hooks16 54, weak 113, guide3 44, guide4 90, vsheet 76, sheet2 87, right 7, speed 3, sheet 8, tick 9, spots 10, choice 72, match 34, nav 86).
- **For Adeel to check on the phone:** the Back gesture on Android and the swipe-back on iPhone (Safari and the home-screen app) in a few places: a word from the Word sheet, a verse box, guide "open" buttons, a quiz (Back asks to stop), Today (Back twice to leave).
- **Unwanted / duplicate parts, for discussion (nothing removed):** (1) "📜 Back to verse" on a word card now does the same as ‹ Back; (2) Recheck my ✓ words (second sheet) overlaps Word sheet rounds; (3) verb forms are practised in 3 places: Form Coach, Form detective, Drills "Form"; (4) weak words have 4 entries: 🎯 My weak spots (Test), Weak words, Word sheet "Practise weak words", Mistakes "Words that come back"; (5) Today step 5 and the Test tab both give the mixed test; (6) hidden `WW.B` (15 personal book-word fixes) still in data / keys / report / tests; (7) Form-rules cards still carry "a common slip" lines from the personal 14 Dec analysis; (8) old debug files in `tests/` (dbg–dbg7, shot, shot2, `more.mjs` with its known old failure) and the unused `V.study` field.
- **Next: batch C** (day plan up to ~90 days, every day completes at least one verse; facts at the end of batch A above).

## Stage 20 batch C result (24 Dec 2026) – day plan from 3 to 90 days, every day completes a verse
- **Facts re-checked with the app's own matcher (`audit/plan.mjs`, runs `WSV.find` on all 792 words, 2.4 s):** for every verse token the covering list word from the earliest lesson is taken. 228 of 343 verses have every token covered; the uncovered tokens are only grammar (لَهُمْ، لَكُمْ، بِهِ، إِنَّا، بِمَا، وَلَقَدْ، أَفَلَا …) or list words with a prefix the matcher does not know (أَفَتُؤْمِنُونَ، أَنُؤْمِنُ، أَفَنَجْعَلُ، أَفَغَيْر، رَبَّكَ، حَقًّا، وَبِالْيَوْمِ، وَلِكُلّ، يَهْدِ, ظَالِمُونَ, الصَّادِقُونَ). So the earlier "48 verses beyond the list" was wrong: **only the 4 opening-letter verses** (الر B1L09V05, حم B1L09V09, الم B1L10V01, طس B1L10V06) use something no list has. 4 verses use a word from a later lesson (لِمَ 23.05 in B2L12V06, B2L14V03, B3L22V09; لَنْ 25.16 in B2L14V07): the plan ignores those words, so every verse completes inside its own lesson.
- **Data:** vdata now has `vw` (verse id → the list words it uses, own or earlier lesson; 2,990 links) and `vx` (the 4 opening-letter verses). `node audit/plan.mjs <source> --write` regenerates both (run it again after any change to the word list or to `WSV`); without `--write` it only reports. The build keeps both keys.
- **Plan (`DAY PLAN` block, replaces `dayMap` / `DM`):** `PLAN_ORDER` = the 792 words in lesson order, re-ordered inside each lesson so verses complete one after another (the verse needing the fewest new words first; words no verse of the lesson needs are spread between the groups). `PLAN_COMP` = the position after which each verse is complete (never before its lesson's first word). `planBuild(n)` cuts the order into n days by a small DP: first no day without a complete verse, then as few lessons split across days as possible, then the smallest biggest day, then the most even; cumulative cuts and day sizes stay within ±30 % of the average. `PL = { n, wd: word id → day, vd: verse id → day, days: [{ids (plan order), vids, segs: [{l, i, k}]}], cuts }`. `dayWords(d)` returns the day's words in plan order (the Learn deck follows it), `dayVerseIds(d)` = the verses that become complete that day, `upToDay`, `reviewList` and the mixed-test verse pool use `PL.wd` / `PL.vd`. Results: 10 days = exactly the old whole-lesson split (1–3, 4–6, 7–10, 11–14, 15–18, 19–21, 22–25, 26–27, 28–29, 30–32), 3–10 days all unchanged; 20 days 24–51 words; 32 days 18–32 (15 lessons split); 60 days 10–19; 90 days 8–10 words and 1–9 verses a day; no day without a verse at any n from 3 to 90; `planBuild(90)` takes under 1 ms.
- **Labels (`dayLessons`):** whole lessons as before ("Lesson 7", "Lessons 1–3"); a split lesson shows its part: "Lesson 1 (part 1 of 4)", "Lesson 3 (part 3 of 3) · Lesson 4 (part 1 of 3)". The Today card also says "· 3 verses" (verses that complete that day).
- **Settings → Plan:** − / + from 3 to 90 (buttons disabled at the ends) plus quick choices 10 · 20 · 30 · 45 · 60 · 90 days; a line under them: "90 days · 8–10 new words and 1–9 verses a day. Words follow the lesson order (a long lesson is spread over 2 or more days), and every day completes at least one verse. Changing the days starts the daily step ticks again (your word progress stays)." (`planSummary`, `setDays`, acts `ndays` / `ndaysto`, `.chip.on` style). `cleanState` accepts 3–90 days (strict restore refuses 91+). Nothing else is reset for existing users: step ticks are kept by word id, so a saved plan keeps working; only users with 11–32 days may see their day boundaries move a little (the split is more even now).
- **Opening letters:** the 4 `vx` verses show one line on the verse screen: "The opening letters of this verse are not in the word lists; the verse's own Word help has them." (not in Competition mode).
- **Guide:** Today items "Your day" and "More or fewer days" and the Settings "Plan" item rewritten (item count unchanged, 102).
- **Tests:** new `tests/plan.mjs` (50 checks, light + dark: data, every n from 3 to 90, the 10-day split, labels, cleanState, Settings UI, Today at 90 days, mixed test and review pools, Learn deck order, opening-letters note); `more.mjs` days range 3–90. All suites pass on source and built file (core 13, flow 6, flow2 20, listen 36, coach 70, comp 52, hooks16 54, weak 113, guide3 44, guide4 90, vsheet 76, sheet2 87, right 7, speed 3, sheet 8, tick 9, spots 10, choice 72, match 34, nav 86, plan 50); `more.mjs` "cap 84" is the old failure. Built `index.html` 324 KB.
- **Matching gaps found on the way (batch A follow-up, not changed here):** the interrogative أَ / أَفَ prefix (أَفَتُؤْمِنُونَ, أَنُؤْمِنُ, أَفَنَجْعَلُ, أَفَغَيْر, أَفَلَا, أَفَمَن), a bare 2-letter noun with only a pronoun or tanwin ending (رَبَّكَ, حَقًّا), وَبِالْ / وَلِ prefixes (وَبِالْيَوْمِ, وَلِكُلّ), كَمَن, the jussive يَهْدِ and the ـُونَ forms ظَالِمُونَ / الصَّادِقُونَ. After fixing any of them, run `audit/plan.mjs --write` again.
- **For Adeel to check on the phone:** Settings → Plan at 90 days (chips, the line, − / +); Today's card at a day where a lesson is split ("part 2 of 4"); step 4 on day 1 of 90 shows 1 verse; the Learn deck order (words of the verse that completes first come first).

### Batch C fix (24 Dec 2026, after Adeel's test on day 1 of 90) – plan tests ask only what is learnt
- **Problem:** the day 1 mixed test asked "Which kind of pronoun?" (a grammar drill the plan never teaches).
- **Rule now (`pickQt(w, all)`, `qtLearnt`, `MEANING_QTS`, `PLAN_DRILL_MIN = 10`):** plan tests (Today step 5, Test tab 20 / Quick 10, Weak words, Mistakes again) ask only meaning questions (type, choose, English → Arabic) on words learnt up to today, plus verses complete up to today. A grammar question (who, when, form, make, gender, number, plural, pronoun kind / person, root, family) joins only after 10 answers of that kind in Drills / Form Coach with 70 % or more right (`S.qs[qt]`: n ≥ 10 and (n − w) / n ≥ 0.7, `PLAN_DRILL_ACC`; changed 26 Dec from "10 answers" at Adeel's OK; if accuracy drops below 70 % the drill leaves the plan tests again until it is back up). The "30 questions from all 792 words" test keeps every kind and is now labelled "(also words and drills not reached yet)". Test-tab text and guide item "Mixed test" rewritten. Quiz and Review steps were already meaning-only.
- **Tests:** `plan.mjs` 56 (+3: day 1 of 90 = learnt words, meaning only; a drill joins after 10 answers; all-words test keeps every kind). All suites pass on source and built file; `more.mjs` "cap 84" is the old failure.
- **Not changed:** wrong options in choose / English → Arabic questions can still be words not reached yet (they are only distractors).
