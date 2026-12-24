import json
exec(open('/home/claude/page/hooks.py').read())
hk=json.load(open('/home/claude/hook.json'))
HOOKS=[dict(id=i,b=int(i[:2])<=10 and 1 or (2 if int(i[:2])<=20 else 3),ar=a,m=m,r=H[i][0],t=H[i][1],l=H[i][2],p=H[i][3]) for i,a,m,_,_,_ in hk]
RULES=[
 dict(n="Command (ـُوا with nothing in front) = “You all …!”, never “they”",
  how="A command has no يَ / تَ / نَ in front. It starts straight with the letter or with اُ / اِ / أَ. Compare the vowel: past “they” has a (قَالُوا, كَانُوا, آمَنُوا); the command has u or i (قُولُوا, كُونُوا, آمِنُوا).",
  ex=[("آمِنُوا","they believe","You All Believe (Imperative)"),("قُولُوا","they said","You all say"),("كُونُوا","they were","You all be"),("اُقْتُلُوا","they kill","You all kill"),("اِعْلَمُوا","they all did","You all know"),("اِسْتَجِيبُوا","they all call","You all answer (the call)")]),
 dict(n="Letter in FRONT = does / will. Ending only = did",
  how="يَـ He · تَـ You / She · نَـ We · أَ I, then ـُونَ for they / you all: present or future. Past has NO front letter; the person sits at the end. نَـ in front = we do; ـنَا at the end = we did.",
  ex=[("نَجْعَلُ","we appointed","We shall appoint"),("يُعَذِّبُ","he punished","(He) will punish – (He) punishes"),("يأتی","he come","(He) will come"),("يَتَّقِ","he became God wary","(He) is Godwary"),("يَكْفُرُ","they disbelieved","(He) defies – becomes unbeliever"),("آمَنَّا","we believe","We have believed"),("جِئْنَا بِ","we bring it","We brought")]),
 dict(n="Past endings tell WHO",
  how="no ending = he · ـَتْ = she / it · ـتَ = you (one) · ـتُمْ = you all (Urdu “tum”) · ـنَا = we · ـُوا = they. ـتَ (you) ≠ ـتْ (she): look at the vowel on ت.",
  ex=[("كُنْتَ","she was","You were"),("كَذَّبْتَ","it denied","You denied"),("حَبِطَتْ","you ruined","(It/She) be ruined"),("تَوَلَّىٰ","you turned away","(He) turned away"),("اِهْتَدَيْتُمْ","you all guide","You all are guided")]),
 dict(n="Little words in front change everything",
  how="لَا + تَـ…ـوا (no ن at the end) = Don't! (You all do not …) · لَمْ + verb = did not · لَنْ = will never · فَلْ / لِـ + verb = then he should, let him · لِـ…ـوا = so that they.",
  ex=[("لَا تَكُونُوا","you were not","You all do not be"),("لَا تَقْرَبُوا","you didn't go nearer","You all don't approach"),("لَمْ يُؤْمِنْ","he is not believer","(He) did not believe"),("فَلْيَعْمَلْ","then he does","Then (he) should act"),("لِيَزْدَادُوا","so it will increase","So that they increase"),("لَمْ يَكُنْ","it is not","Was not – Is not")]),
 dict(n="Passive: u-sound first, a-sound before the last letter",
  how="أُنْزِلَ (unzila) = was sent down; أَنْزَلَ (anzala) = He sent down. يُوحَى (yuhaa) = is revealed; نُوحِي (nuhee) = we reveal. Passive = something is done TO it.",
  ex=[("أُنْزِلَ","he reveals","(It) was sent down – was revealed"),("يُوحَى","he reveal","It has been revealed"),("أُوتُوا","—","They were given"),("تُجْزَى","—","(She/it) shall be requited")]),
]
ALL="The word lists keep “all” by lesson: L1–5 “They” · L6–20 “They all” (except قَالُوا، خَسِرُوا، اِتَّقَوْا) · L21–32 “They” (except يَكْذِبُونَ). Your slips: اِتَّبَعُوا (L6) → They all followed · يَكْفُرُونَ (L20) → They all reject · يَعْمَلُونَ (L29) → They do."
PAIRS=[
 ("عَرْض","ض","Vastness – Breadth","عَرْش","ش","Throne","A common slip: “throne”"),
 ("سَدِيد","س","Upright – Firm – Strong","شَدِيد","ش","Severe","A common slip: “extreme” for both"),
 ("يَضُرُّ","ر","(He) hurts","يُضِلُّ","ل","(He) leads astray","A common slip: “leads astray”"),
 ("مُقِيم","مُـ","Lasting","مَقَام","مَـ","Place","A common slip: “place”"),
 ("جَامِع","ا after ج","Gatherer","جَمِيعًا","ي after م","All","A common slip: “all of them”"),
 ("يَقُومُ","يَـ verb","(He) rises – stands up","أَقْوَم","أَ…ـَم","Most upright","A common slip: “the most upright”"),
 ("قِيَمًا","ـًا","Upright","أَقْوَم","أَ","Most upright","A common slip: “most upright”"),
 ("يُعَلِّمُ","shadda on ل","(He) teaches","يَعْلَمُ","no shadda","(He) knows","A common slip: “he knows”"),
 ("هِيَ","ـِ","She – Her – It","هُوَ","ـُ","He","A common slip: “he is”"),
 ("خِيَرَة","ـَة","Option – Choice – Right","خَيْر","—","Goodness – Better","A common slip: “good”"),
 ("نِعْمَ","no ة","How nice – How good","نِعْمَة","ـَة","Blessing","A common slip: “blessing”"),
 ("تِبْيَان","تِـ","Clarification","بَيَان","—","Clear statement","A common slip: “clear statement”"),
 ("حَرَام","noun","Sacred – Prohibited","حَرَّمَ","verb, shadda","(He) forbade","A common slip: “he forbade”"),
 ("مُفْسِدُونَ","ف س د","Corrupters","فَاسِقُونَ","ف س ق","Transgressors","A common slip: “transgressors”"),
 ("تَزَوَّدُوا","ز و د","You all take provisions","لِيَزْدَادُوا","ز ي د","So that they increase","A common slip: “increase”"),
 ("اِعْلَمُوا","ع ل م","You all know","عَمِلُوا","ع م ل","They all did","A common slip: “they all did”"),
 ("أَتَى","short أَ","(He) came","آتَى","long آ","(He) gave","same root, different meaning"),
 ("تَوَلَّى","no front letter","(He) turned away","يَتَوَلَّى","يَـ in front","(He) takes care of","same root, different meaning"),
 ("كَمَا","كَ + مَا","As it is/was","كَذٰلِكَ","كَ + ذٰلِكَ","In this way – Like that","A common slip: “like that”"),
]
BOOK=[("مُخْلَص","pure","Sincere – Purified – Dedicated"),("اَزْوَاج","spouses","Wives"),("صَادِقِينَ","truthful ones","Truthful people"),("حَاكِمِينَ","rulers","Judges"),("شَدِيد","extreme","Severe"),("ذُرِّيَّة","children","Descendants – Offspring"),("غُرُور","proud","Delusion"),("ضَلَال","astray","State of being misled"),("آخِر","end","Last – Resurrection"),("مُحْسِنِينَ","those who do kindness","Virtuous ones"),("اِيَّاكُمْ","only you","You (plural)"),("إِيَّاهُ","only he","Only Him"),("مَنْ ذَا","who is","Who?"),("كَذٰلِكَ","like this","In this way – Like that"),("قِسْط","judgement","Justice")]
D=json.dumps(dict(H=HOOKS,R=RULES,P=PAIRS,B=BOOK,A=ALL),ensure_ascii=False)
open('/home/claude/page/index.html','w').write(open('/home/claude/page/tpl.html').read().replace('__DATA__',D.replace('</','<\\/')))
print('ok',len(HOOKS))
