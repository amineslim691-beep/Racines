/* Arabe littéraire (fusha) — écriture arabe vocalisée + translittération.
   Item : [arabe, translittération, français, note?] */
window.LANGS = window.LANGS || {};
LANGS.msa = {
  id: 'msa', name: 'Arabe littéraire', native: 'العربية الفصحى', place: 'Fusha', dir: 'rtl', tts: 'ar',
  greet: 'مرحبا', motif: 'msa',
  units: [
    { id: 'l1', kind: 'letters', title: 'Les lettres (1)', sub: 'ا ب ت ث ن ي',
      tip: `<p>L'arabe s'écrit de droite à gauche et les lettres s'attachent entre elles. Beaucoup se ressemblent et ne diffèrent que par leurs <b>points</b> : <span class="ar">ب ت ث ن ي</span>.</p><p>Astuce : ب a un point dessous, ت deux points dessus, ث trois points dessus.</p>`,
      items: [
        ['ا', 'alif · â', 'â (a long)'], ['ب', 'bâ’ · b', 'b (comme « bateau »)'], ['ت', 'tâ’ · t', 't (comme « tasse »)'],
        ['ث', 'thâ’ · th', 'th (« think » en anglais)'], ['ن', 'noûn · n', 'n (comme « nez »)'], ['ي', 'yâ’ · y / î', 'y, ou î long']
      ] },
    { id: 'l2', kind: 'letters', title: 'Les lettres (2)', sub: 'ج ح خ د ذ ر ز',
      tip: `<p><span class="ar">ج ح خ</span> ont la même forme : un point dessous (j), aucun point (7), un point dessus (kh).</p><p><span class="ar">د ذ ر ز</span> ne s'attachent jamais à la lettre suivante.</p>`,
      items: [
        ['ج', 'jîm · j', 'j (comme « jour »)'], ['ح', 'ḥâ’ · 7', '7 : h soufflé fort'], ['خ', 'khâ’ · kh', 'kh (jota espagnole)'],
        ['د', 'dâl · d', 'd (comme « dé »)'], ['ذ', 'dhâl · dh', 'dh (« this » en anglais)'], ['ر', 'râ’ · r', 'r roulé'], ['ز', 'zây · z', 'z (comme « zèbre »)']
      ] },
    { id: 'l3', kind: 'letters', title: 'Les lettres (3)', sub: 'س ش ص ض ط ظ ع غ',
      tip: `<p><span class="ar">ص ض ط ظ</span> sont les lettres « lourdes » (emphatiques) : la langue recule et la voix devient grave. On les note S, D, T, Z en majuscules.</p><p><span class="ar">ع</span> (3) et <span class="ar">غ</span> (gh) se ressemblent : le point fait toute la différence.</p>`,
      items: [
        ['س', 'sîn · s', 's (comme « sel »)'], ['ش', 'chîn · ch', 'ch (comme « chat »)'], ['ص', 'Sâd · S', 'S : s lourd'], ['ض', 'Dâd · D', 'D : d lourd'],
        ['ط', 'Tâ’ · T', 'T : t lourd'], ['ظ', 'Zâ’ · Z', 'Z : dh lourd'], ['ع', '3ayn · 3', '3 : son serré de la gorge'], ['غ', 'ghayn · gh', 'gh : r grasseyé (« Paris »)']
      ] },
    { id: 'l4', kind: 'letters', title: 'Les lettres (4)', sub: 'ف ق ك ل م ه و',
      tip: `<p>Les voyelles courtes sont de petits signes au-dessus ou au-dessous de la lettre : <span class="ar">بَ</span> ba, <span class="ar">بِ</span> bi, <span class="ar">بُ</span> bou. Le <span class="ar">ـْ</span> (soukoun) indique l'absence de voyelle, le <span class="ar">ـّ</span> (chadda) une lettre doublée.</p>`,
      items: [
        ['ف', 'fâ’ · f', 'f (comme « fil »)'], ['ق', 'qâf · q', 'q : k tout au fond de la gorge'], ['ك', 'kâf · k', 'k (comme « kilo »)'],
        ['ل', 'lâm · l', 'l (comme « lune »)'], ['م', 'mîm · m', 'm (comme « mer »)'], ['ه', 'hâ’ · h', 'h léger (expiré)'], ['و', 'wâw · w / oû', 'w, ou oû long'],
        ['بَ', 'fat7a · ba', 'voyelle a'], ['بِ', 'kasra · bi', 'voyelle i'], ['بُ', 'Damma · bou', 'voyelle ou']
      ] },
    { id: 'salut', title: 'Saluer', sub: 'As-salâmou 3alaykoum',
      tip: `<p>On répond à <span class="ar">السَّلَامُ عَلَيْكُمْ</span> par <span class="ar">وَعَلَيْكُمُ السَّلَامُ</span> : « et sur vous la paix ».</p><p>À <span class="ar">صَبَاحُ الْخَيْرِ</span> (matin de bien), on répond <span class="ar">صَبَاحُ النُّورِ</span> (matin de lumière).</p>`,
      items: [
        ['السَّلَامُ عَلَيْكُمْ', 'as-salâmou 3alaykoum', 'Bonjour (la paix sur vous)'], ['وَعَلَيْكُمُ السَّلَامُ', 'wa 3alaykoumou s-salâm', 'Et sur vous la paix'],
        ['مَرْحَبًا', 'mar7aban', 'Bonjour, bienvenue'], ['صَبَاحُ الْخَيْرِ', 'Sabâ7ou l-khayr', 'Bonjour (le matin)'], ['صَبَاحُ النُّورِ', 'Sabâ7ou n-noûr', 'Bonjour (réponse)'],
        ['مَسَاءُ الْخَيْرِ', 'masâ’ou l-khayr', 'Bonsoir'], ['كَيْفَ حَالُكَ؟', 'kayfa 7âlouka ?', 'Comment vas-tu ? (à un homme)', 'à une femme : kayfa 7âlouki ?'],
        ['بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ', 'bikhayr, wal-7amdou lillâh', 'Bien, Dieu merci'], ['شُكْرًا', 'choukran', 'Merci'], ['عَفْوًا', '3afwan', 'De rien'],
        ['مِنْ فَضْلِكَ', 'min faDlika', "S'il te plaît"], ['أَهْلًا وَسَهْلًا', 'ahlan wa sahlan', 'Bienvenue'], ['مَعَ السَّلَامَةِ', 'ma3a s-salâma', 'Au revoir'],
        ['تُصْبِحُ عَلَى خَيْرٍ', 'touSbi7ou 3alâ khayr', 'Bonne nuit']
      ] },
    { id: 'moi', title: 'Se présenter', sub: 'Je, tu, il',
      tip: `<p>En arabe, pas de verbe « être » au présent : <span class="ar">أَنَا مُعَلِّمٌ</span> = « moi enseignant » = je suis enseignant.</p><p>« Tu » change selon qu'on parle à un homme <span class="ar">أَنْتَ</span> ou à une femme <span class="ar">أَنْتِ</span>.</p>`,
      items: [
        ['أَنَا', 'anâ', 'je, moi'], ['أَنْتَ', 'anta', 'tu (homme)'], ['أَنْتِ', 'anti', 'tu (femme)'], ['هُوَ', 'houwa', 'il, lui'], ['هِيَ', 'hiya', 'elle'], ['نَحْنُ', 'na7nou', 'nous'],
        ['اِسْمِي يَاسِين.', 'ismî Yâsîn', "Je m'appelle Yacine."], ['مَا اسْمُكَ؟', 'mâ smouka ?', "Comment t'appelles-tu ? (à un homme)"],
        ['مِنْ أَيْنَ أَنْتَ؟', 'min ayna anta ?', "D'où es-tu ?"], ['أَنَا مِنْ فَرَنْسَا.', 'anâ min faransâ', 'Je suis de France.'],
        ['أَنَا مُعَلِّمٌ.', 'anâ mou3allim', 'Je suis enseignant.'], ['أَتَعَلَّمُ اللُّغَةَ الْعَرَبِيَّةَ.', 'ata3allamou l-loughata l-3arabiyya', "J'apprends la langue arabe."],
        ['تَشَرَّفْنَا.', 'tacharrafnâ', 'Enchanté.']
      ] },
    { id: 'fam', title: 'La famille', sub: 'Al-3â’ila',
      tip: `<p>« Mon, ma » = <b>-î</b> collé au nom : <span class="ar">أَخ</span> → <span class="ar">أَخِي</span> (mon frère). « Ton » = -ka (homme), -ki (femme) ; « son » = -hou ; « sa (à elle) » = -hâ.</p><p>Le féminin se termine souvent par <span class="ar">ـة</span> (tâ’ marbouTa) : <span class="ar">جَدّ</span> → <span class="ar">جَدَّة</span>.</p>`,
      items: [
        ['أَبٌ', 'ab', 'père'], ['أُمٌّ', 'oumm', 'mère'], ['أَخٌ', 'akh', 'frère'], ['أُخْتٌ', 'oukht', 'sœur'], ['اِبْنٌ', 'ibn', 'fils'], ['بِنْتٌ', 'bint', 'fille'],
        ['جَدٌّ', 'jadd', 'grand-père'], ['جَدَّةٌ', 'jadda', 'grand-mère'], ['زَوْجٌ', 'zawj', 'mari'], ['زَوْجَةٌ', 'zawja', 'épouse'],
        ['عَمٌّ', '3amm', 'oncle paternel'], ['خَالٌ', 'khâl', 'oncle maternel'], ['عَائِلَةٌ', '3â’ila', 'famille'],
        ['هَذَا أَخِي.', 'hâdhâ akhî', "C'est mon frère."], ['هَذِهِ أُمِّي.', 'hâdhihi oummî', "C'est ma mère."]
      ] },
    { id: 'nb', title: 'Les nombres', sub: '١ ٢ ٣',
      tip: `<p>Les chiffres « arabes » utilisés en Europe viennent du Maghreb. Au Moyen-Orient on écrit <span class="ar">١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩ ١٠</span>.</p><p>Les nombres s'écrivent de gauche à droite, même au milieu d'un texte arabe.</p>`,
      items: [
        ['وَاحِدٌ', 'wâ7id', 'un (١)'], ['اِثْنَانِ', 'ithnâni', 'deux (٢)'], ['ثَلَاثَةٌ', 'thalâtha', 'trois (٣)'], ['أَرْبَعَةٌ', 'arba3a', 'quatre (٤)'],
        ['خَمْسَةٌ', 'khamsa', 'cinq (٥)'], ['سِتَّةٌ', 'sitta', 'six (٦)'], ['سَبْعَةٌ', 'sab3a', 'sept (٧)'], ['ثَمَانِيَةٌ', 'thamâniya', 'huit (٨)'],
        ['تِسْعَةٌ', 'tis3a', 'neuf (٩)'], ['عَشَرَةٌ', '3achara', 'dix (١٠)'], ['عِشْرُونَ', '3ichroûn', 'vingt'], ['مِئَةٌ', 'mi’a', 'cent'], ['كَمْ؟', 'kam ?', 'combien ?']
      ] },
    { id: 'tab', title: 'Manger et boire', sub: 'Aṭ-Ṭa3âm',
      tip: `<p>L'article « le, la » est <span class="ar">الْ</span> (al-). Devant certaines lettres dites « solaires » (t, d, s, r, n…), le « l » disparaît à l'oral : <span class="ar">الطَّعَامُ</span> se dit aT-Ta3âm.</p>`,
      items: [
        ['مَاءٌ', 'mâ’', 'eau'], ['خُبْزٌ', 'khoubz', 'pain'], ['لَحْمٌ', 'la7m', 'viande'], ['حَلِيبٌ', '7alîb', 'lait'], ['شَايٌ', 'châyy', 'thé'],
        ['قَهْوَةٌ', 'qahwa', 'café'], ['تَمْرٌ', 'tamr', 'dattes'], ['عَسَلٌ', '3asal', 'miel'], ['سُكَّرٌ', 'soukkar', 'sucre'], ['مِلْحٌ', 'mil7', 'sel'],
        ['أُرِيدُ مَاءً.', 'ourîdou mâ’an', "Je veux de l'eau."], ['أَنَا جَائِعٌ.', 'anâ jâ’i3', "J'ai faim."], ['أَنَا عَطْشَانُ.', 'anâ 3aTchân', "J'ai soif."],
        ['الطَّعَامُ لَذِيذٌ.', 'aT-Ta3âmou ladhîdh', 'La nourriture est délicieuse.']
      ] },
    { id: 'lieu', title: 'La ville', sub: 'Maison, rue, marché',
      tip: `<p><span class="ar">أَيْنَ</span> (ayna) = où. <span class="ar">أَيْنَ الْمَسْجِدُ؟</span> : où est la mosquée ? Pas besoin de verbe « est ».</p>`,
      items: [
        ['بَيْتٌ', 'bayt', 'maison'], ['بَابٌ', 'bâb', 'porte'], ['غُرْفَةٌ', 'ghourfa', 'chambre, pièce'], ['مَطْبَخٌ', 'maTbakh', 'cuisine'],
        ['مَدِينَةٌ', 'madîna', 'ville'], ['شَارِعٌ', 'châri3', 'rue'], ['مَدْرَسَةٌ', 'madrasa', 'école'], ['مَسْجِدٌ', 'masjid', 'mosquée'],
        ['سُوقٌ', 'soûq', 'marché'], ['مُسْتَشْفًى', 'moustachfâ', 'hôpital'], ['أَيْنَ الْبَيْتُ؟', 'ayna l-baytou ?', 'Où est la maison ?'],
        ['أَذْهَبُ إِلَى الْمَدْرَسَةِ.', 'adh-habou ilâ l-madrasa', "Je vais à l'école."]
      ] },
    { id: 'corps', title: 'Le corps', sub: 'Al-jism',
      tip: `<p><span class="ar">رَأْسِي يُؤْلِمُنِي</span> = « ma tête me fait mal ». Remplace <span class="ar">رَأْس</span> par une autre partie du corps : <span class="ar">بَطْنِي يُؤْلِمُنِي</span> (j'ai mal au ventre).</p>`,
      items: [
        ['رَأْسٌ', 'ra’s', 'tête'], ['عَيْنٌ', '3ayn', 'œil'], ['أُذُنٌ', 'oudhoun', 'oreille'], ['أَنْفٌ', 'anf', 'nez'], ['فَمٌ', 'fam', 'bouche'],
        ['يَدٌ', 'yad', 'main'], ['رِجْلٌ', 'rijl', 'jambe, pied'], ['قَلْبٌ', 'qalb', 'cœur'], ['شَعْرٌ', 'cha3r', 'cheveux'], ['بَطْنٌ', 'baTn', 'ventre'],
        ['رَأْسِي يُؤْلِمُنِي.', 'ra’sî you’limounî', "J'ai mal à la tête."]
      ] },
    { id: 'tps', title: 'Le temps', sub: "Aujourd'hui, demain",
      tip: `<p>La plupart des jours viennent des nombres : <span class="ar">الْأَحَد</span> (dimanche, « le premier »), <span class="ar">الِاثْنَيْن</span> (lundi, « le deuxième »)… Deux exceptions : <span class="ar">الْجُمُعَة</span> (vendredi, « le rassemblement ») et <span class="ar">السَّبْت</span> (samedi, « le repos »).</p>`,
      items: [
        ['الْيَوْمَ', 'al-yawma', "aujourd'hui"], ['أَمْسِ', 'amsi', 'hier'], ['غَدًا', 'ghadan', 'demain'], ['الْآنَ', 'al-âna', 'maintenant'],
        ['يَوْمٌ', 'yawm', 'jour'], ['لَيْلٌ', 'layl', 'nuit'], ['صَبَاحٌ', 'Sabâ7', 'matin'], ['مَسَاءٌ', 'masâ’', 'soir'],
        ['أُسْبُوعٌ', 'ousboû3', 'semaine'], ['شَهْرٌ', 'chahr', 'mois'], ['سَنَةٌ', 'sana', 'année'], ['سَاعَةٌ', 'sâ3a', 'heure, montre'],
        ['يَوْمُ الْجُمُعَةِ', 'yawmou l-joumou3a', 'vendredi']
      ] },
    { id: 'verb', title: 'Les verbes', sub: 'Racines de trois lettres',
      tip: `<p>Le verbe arabe se cite au passé, « il » : <span class="ar">كَتَبَ</span> = il a écrit. Sa racine k-t-b donne aussi <span class="ar">كِتَاب</span> (livre), <span class="ar">مَكْتَب</span> (bureau), <span class="ar">كَاتِب</span> (écrivain).</p><p>Au présent, « je » commence par <span class="ar">أَ</span> : <span class="ar">أَكْتُبُ</span> (j'écris).</p>`,
      items: [
        ['أَكَلَ', 'akala', 'manger (il a mangé)'], ['شَرِبَ', 'chariba', 'boire (il a bu)'], ['ذَهَبَ', 'dhahaba', 'aller (il est allé)'], ['جَاءَ', 'jâ’a', 'venir (il est venu)'],
        ['جَلَسَ', 'jalasa', "s'asseoir (il s'est assis)"], ['قَالَ', 'qâla', 'dire (il a dit)'], ['كَتَبَ', 'kataba', 'écrire (il a écrit)'], ['قَرَأَ', 'qara’a', 'lire (il a lu)'],
        ['فَهِمَ', 'fahima', 'comprendre (il a compris)'], ['عَرَفَ', '3arafa', 'savoir, connaître'], ['نَامَ', 'nâma', 'dormir (il a dormi)'],
        ['كِتَابٌ', 'kitâb', 'livre'], ['أَكْتُبُ رِسَالَةً.', 'aktoubou risâlatan', "J'écris une lettre."], ['أَقْرَأُ كِتَابًا.', 'aqra’ou kitâban', 'Je lis un livre.']
      ] },
    { id: 'souk', title: 'Au marché', sub: 'Bikam hâdhâ ?',
      tip: `<p><span class="ar">بِكَمْ؟</span> = « pour combien ? ». <span class="ar">هَذَا</span> (hâdhâ) = ceci (masculin), <span class="ar">هَذِهِ</span> (hâdhihi) = ceci (féminin).</p>`,
      items: [
        ['بِكَمْ هَذَا؟', 'bikam hâdhâ ?', 'Combien coûte ceci ?'], ['هَذَا غَالٍ جِدًّا!', 'hâdhâ ghâlin jiddan', "C'est très cher !"], ['رَخِيصٌ', 'rakhîS', 'pas cher'],
        ['أُرِيدُ هَذَا.', 'ourîdou hâdhâ', 'Je veux ceci.'], ['نَعَمْ', 'na3am', 'oui'], ['لَا', 'lâ', 'non'], ['قَلِيلًا', 'qalîlan', 'un peu'], ['كَثِيرًا', 'kathîran', 'beaucoup'],
        ['نُقُودٌ', 'nouqoûd', 'argent'], ['الْحِسَابُ مِنْ فَضْلِكَ.', 'al-7isâbou min faDlika', "L'addition, s'il vous plaît."], ['تَفَضَّلْ', 'tafaDDal', 'Voici, je vous en prie']
      ] },
    { id: 'comp', title: 'Comprendre', sub: 'Questions',
      tip: `<p><span class="ar">هَلْ</span> transforme une phrase en question oui/non : <span class="ar">هَلْ تَفْهَمُ؟</span> (est-ce que tu comprends ?)</p><p>La négation du présent est <span class="ar">لَا</span> : <span class="ar">لَا أَفْهَمُ</span> (je ne comprends pas).</p>`,
      items: [
        ['مَاذَا؟', 'mâdhâ ?', 'quoi ?'], ['مَنْ؟', 'man ?', 'qui ?'], ['أَيْنَ؟', 'ayna ?', 'où ?'], ['مَتَى؟', 'matâ ?', 'quand ?'], ['كَيْفَ؟', 'kayfa ?', 'comment ?'],
        ['لِمَاذَا؟', 'limâdhâ ?', 'pourquoi ?'], ['هَلْ تَفْهَمُ؟', 'hal tafhamou ?', 'Est-ce que tu comprends ?'], ['لَا أَفْهَمُ.', 'lâ afhamou', 'Je ne comprends pas.'],
        ['لَا أَعْرِفُ.', 'lâ a3rifou', 'Je ne sais pas.'], ['أَعِدْ مِنْ فَضْلِكَ.', 'a3id min faDlika', "Répète, s'il te plaît."],
        ['تَكَلَّمْ بِبُطْءٍ.', 'takallam bibouT’', 'Parle lentement.'], ['مَاذَا يَعْنِي هَذَا؟', 'mâdhâ ya3nî hâdhâ ?', 'Que veut dire ceci ?']
      ] },
    { id: 'adj', title: 'Décrire', sub: 'Couleurs, tailles',
      tip: `<p>L'adjectif se place <b>après</b> le nom et prend l'article si le nom l'a : <span class="ar">الْبَيْتُ الْكَبِيرُ</span> (la grande maison).</p>`,
      items: [
        ['كَبِيرٌ', 'kabîr', 'grand'], ['صَغِيرٌ', 'Saghîr', 'petit'], ['جَمِيلٌ', 'jamîl', 'beau'], ['جَدِيدٌ', 'jadîd', 'nouveau'], ['قَدِيمٌ', 'qadîm', 'ancien'],
        ['حَارٌّ', '7ârr', 'chaud'], ['بَارِدٌ', 'bârid', 'froid'], ['أَبْيَضُ', 'abyaD', 'blanc'], ['أَسْوَدُ', 'aswad', 'noir'], ['أَحْمَرُ', 'a7mar', 'rouge'],
        ['أَخْضَرُ', 'akhDar', 'vert'], ['أَزْرَقُ', 'azraq', 'bleu'], ['الْجَوُّ حَارٌّ.', 'al-jawwou 7ârr', 'Il fait chaud.']
      ] },
    { id: 'expr', title: 'Expressions', sub: 'Les mots du quotidien',
      tip: `<p>Ces formules se disent partout dans le monde arabe, en dialecte comme en arabe littéraire.</p>`,
      items: [
        ['إِنْ شَاءَ اللَّهُ', 'in châ’a llâh', 'Si Dieu le veut'], ['مَا شَاءَ اللَّهُ', 'mâ châ’a llâh', "Ce que Dieu a voulu (admiration)"], ['بِسْمِ اللَّهِ', 'bismi llâh', 'Au nom de Dieu'],
        ['الْحَمْدُ لِلَّهِ', 'al-7amdou lillâh', 'Louange à Dieu'], ['بَارَكَ اللَّهُ فِيكَ', 'bâraka llâhou fîk', 'Que Dieu te bénisse (merci)'],
        ['لَا بَأْسَ', 'lâ ba’s', "Pas de mal, ça va"], ['عِيدٌ مُبَارَكٌ', '3îd moubârak', 'Bonne fête (Aïd)'], ['رَمَضَانُ كَرِيمٌ', 'ramaDânou karîm', 'Ramadan généreux'],
        ['مَبْرُوكٌ', 'mabroûk', 'Félicitations']
      ] }
  ],
  dialogues: [
    { id: 'd1', title: 'Première rencontre', sub: 'Saluer, se présenter', lines: [
      { b: 'السَّلَامُ عَلَيْكُمْ', tr: 'as-salâmou 3alaykoum', f: 'Bonjour (la paix sur vous)' },
      { me: [['وَعَلَيْكُمُ السَّلَامُ', 'wa 3alaykoumou s-salâm', 'Et sur vous la paix', 1], ['مَعَ السَّلَامَةِ', 'ma3a s-salâma', 'Au revoir'], ['عَفْوًا', '3afwan', 'De rien']] },
      { b: 'كَيْفَ حَالُكَ؟', tr: 'kayfa 7âlouka ?', f: 'Comment vas-tu ?' },
      { me: [['بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ', 'bikhayr, wal-7amdou lillâh', 'Bien, Dieu merci', 1], ['أَنَا عَطْشَانُ', 'anâ 3aTchân', "J'ai soif"], ['غَدًا', 'ghadan', 'Demain']] },
      { b: 'مَا اسْمُكَ؟', tr: 'mâ smouka ?', f: "Comment t'appelles-tu ?" },
      { me: [['اِسْمِي يَاسِين', 'ismî Yâsîn', "Je m'appelle Yacine", 1], ['لَا أَعْرِفُ', 'lâ a3rifou', 'Je ne sais pas'], ['هَذَا أَخِي', 'hâdhâ akhî', "C'est mon frère"]] },
      { b: 'مِنْ أَيْنَ أَنْتَ؟', tr: 'min ayna anta ?', f: "D'où es-tu ?" },
      { me: [['أَنَا مِنْ فَرَنْسَا', 'anâ min faransâ', 'Je suis de France', 1], ['أَنَا جَائِعٌ', 'anâ jâ’i3', "J'ai faim"], ['بِكَمْ هَذَا؟', 'bikam hâdhâ ?', 'Combien ça coûte ?']] },
      { b: 'أَهْلًا وَسَهْلًا!', tr: 'ahlan wa sahlan !', f: 'Bienvenue !' },
      { me: [['تَشَرَّفْنَا', 'tacharrafnâ', 'Enchanté', 1], ['تَكَلَّمْ بِبُطْءٍ', 'takallam bibouT’', 'Parle lentement'], ['الْجَوُّ حَارٌّ', 'al-jawwou 7ârr', 'Il fait chaud']] }
    ] },
    { id: 'd2', title: 'Au café', sub: 'Commander', lines: [
      { b: 'مَاذَا تُرِيدُ؟', tr: 'mâdhâ tourîdou ?', f: 'Que veux-tu ?' },
      { me: [['أُرِيدُ قَهْوَةً مِنْ فَضْلِكَ', 'ourîdou qahwatan min faDlika', "Je veux un café, s'il te plaît", 1], ['رَأْسِي يُؤْلِمُنِي', 'ra’sî you’limounî', "J'ai mal à la tête"], ['أَيْنَ الْبَيْتُ؟', 'ayna l-baytou ?', 'Où est la maison ?']] },
      { b: 'بِالسُّكَّرِ؟', tr: 'bis-soukkar ?', f: 'Avec du sucre ?' },
      { me: [['نَعَمْ، قَلِيلًا', 'na3am, qalîlan', 'Oui, un peu', 1], ['أَنَا مُعَلِّمٌ', 'anâ mou3allim', 'Je suis enseignant'], ['مَسَاءُ الْخَيْرِ', 'masâ’ou l-khayr', 'Bonsoir']] },
      { b: 'تَفَضَّلْ', tr: 'tafaDDal', f: 'Voici' },
      { me: [['شُكْرًا جَزِيلًا', 'choukran jazîlan', 'Merci beaucoup', 1], ['لِمَاذَا؟', 'limâdhâ ?', 'Pourquoi ?'], ['أَمْسِ', 'amsi', 'Hier']] },
      { b: 'عَفْوًا', tr: '3afwan', f: 'De rien' },
      { me: [['الْحِسَابُ مِنْ فَضْلِكَ', 'al-7isâbou min faDlika', "L'addition, s'il vous plaît", 1], ['أَنَا مِنْ فَرَنْسَا', 'anâ min faransâ', 'Je suis de France'], ['تُصْبِحُ عَلَى خَيْرٍ', 'touSbi7ou 3alâ khayr', 'Bonne nuit']] }
    ] },
    { id: 'd3', title: 'Au souk', sub: 'Négocier', lines: [
      { b: 'أَهْلًا! مَاذَا تُرِيدُ؟', tr: 'ahlan ! mâdhâ tourîdou ?', f: 'Bonjour ! Que veux-tu ?' },
      { me: [['بِكَمْ هَذَا؟', 'bikam hâdhâ ?', 'Combien coûte ceci ?', 1], ['أَنَا عَطْشَانُ', 'anâ 3aTchân', "J'ai soif"], ['هَذِهِ أُمِّي', 'hâdhihi oummî', "C'est ma mère"]] },
      { b: 'بِعِشْرِينَ دِينَارًا', tr: 'bi3ichrîna dînâran', f: 'Vingt dinars' },
      { me: [['هَذَا غَالٍ جِدًّا!', 'hâdhâ ghâlin jiddan !', "C'est très cher !", 1], ['صَبَاحُ النُّورِ', 'Sabâ7ou n-noûr', 'Bonjour (réponse)'], ['أَنَا مُعَلِّمٌ', 'anâ mou3allim', 'Je suis enseignant']] },
      { b: 'حَسَنًا، بِخَمْسَةَ عَشَرَ', tr: '7asanan, bikhamsata 3achara', f: "D'accord, quinze" },
      { me: [['اِتَّفَقْنَا!', 'ittafaqnâ !', 'Marché conclu !', 1], ['لَا أَفْهَمُ', 'lâ afhamou', 'Je ne comprends pas'], ['رَمَضَانُ كَرِيمٌ', 'ramaDânou karîm', 'Ramadan généreux']] }
    ] },
    { id: 'd4', title: 'Demander son chemin', sub: 'Où est… ?', lines: [
      { b: 'نَعَمْ؟ هَلْ أُسَاعِدُكَ؟', tr: 'na3am ? hal ousâ3idouka ?', f: 'Oui ? Je peux t’aider ?' },
      { me: [['عَفْوًا، أَيْنَ الْمَسْجِدُ؟', '3afwan, ayna l-masjidou ?', 'Pardon, où est la mosquée ?', 1], ['أَنَا جَائِعٌ', 'anâ jâ’i3', "J'ai faim"], ['تَشَرَّفْنَا', 'tacharrafnâ', 'Enchanté']] },
      { b: 'اِذْهَبْ مُسْتَقِيمًا، ثُمَّ إِلَى الْيَمِينِ', tr: 'idh-hab moustaqîman, thoumma ilâ l-yamîn', f: 'Va tout droit, puis à droite' },
      { me: [['هَلْ هُوَ بَعِيدٌ؟', 'hal houwa ba3îd ?', 'Est-ce loin ?', 1], ['هَذَا غَالٍ جِدًّا', 'hâdhâ ghâlin jiddan', "C'est très cher"], ['مَبْرُوكٌ', 'mabroûk', 'Félicitations']] },
      { b: 'لَا، هُوَ قَرِيبٌ جِدًّا', tr: 'lâ, houwa qarîbun jiddan', f: "Non, c'est tout près" },
      { me: [['شُكْرًا جَزِيلًا', 'choukran jazîlan', 'Merci beaucoup', 1], ['لَا بَأْسَ', 'lâ ba’s', 'Pas de mal'], ['أَمْسِ', 'amsi', 'Hier']] }
    ] },
    { id: 'd5', title: 'Tu parles arabe ?', sub: 'Faire répéter', lines: [
      { b: 'هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ؟', tr: 'hal tatakallamou l-3arabiyya ?', f: 'Est-ce que tu parles arabe ?' },
      { me: [['قَلِيلًا، أَنَا أَتَعَلَّمُ', 'qalîlan, anâ ata3allamou', "Un peu, j'apprends", 1], ['بِكَمْ هَذَا؟', 'bikam hâdhâ ?', 'Combien ?'], ['تُصْبِحُ عَلَى خَيْرٍ', 'touSbi7ou 3alâ khayr', 'Bonne nuit']] },
      { b: 'مَا عَمَلُكَ فِي الْحَيَاةِ؟', tr: 'mâ 3amalouka fî l-7ayât ?', f: 'Quel est ton métier ?' },
      { me: [['لَا أَفْهَمُ، أَعِدْ مِنْ فَضْلِكَ', 'lâ afhamou, a3id min faDlika', "Je ne comprends pas, répète s'il te plaît", 1], ['أَنَا عَطْشَانُ', 'anâ 3aTchân', "J'ai soif"], ['صَبَاحُ النُّورِ', 'Sabâ7ou n-noûr', 'Bonjour (réponse)']] },
      { b: 'مَا… عَمَلُكَ؟', tr: 'mâ… 3amalouka ?', f: 'Quel est… ton travail ?' },
      { me: [['أَنَا مُعَلِّمٌ', 'anâ mou3allim', 'Je suis enseignant', 1], ['أَنَا جَائِعٌ', 'anâ jâ’i3', "J'ai faim"], ['غَدًا', 'ghadan', 'Demain']] },
      { b: 'مَا شَاءَ اللَّهُ!', tr: 'mâ châ’a llâh !', f: "Formidable !" },
      { me: [['شُكْرًا', 'choukran', 'Merci', 1], ['هَلْ هُوَ بَعِيدٌ؟', 'hal houwa ba3îd ?', 'Est-ce loin ?'], ['مِلْحٌ', 'mil7', 'Sel']] }
    ] }
  ],
  grammar: [
    { t: 'Les pronoms', rows: [['أَنَا · anâ', 'je'], ['أَنْتَ · anta', 'tu (homme)'], ['أَنْتِ · anti', 'tu (femme)'], ['هُوَ · houwa', 'il'], ['هِيَ · hiya', 'elle'], ['نَحْنُ · na7nou', 'nous'], ['أَنْتُمْ · antoum', 'vous'], ['هُمْ · houm', 'ils']] },
    { t: 'Le passé : كَتَبَ (écrire)', rows: [['كَتَبْتُ · katabtou', "j'ai écrit"], ['كَتَبْتَ · katabta', 'tu as écrit (h.)'], ['كَتَبْتِ · katabti', 'tu as écrit (f.)'], ['كَتَبَ · kataba', 'il a écrit'], ['كَتَبَتْ · katabat', 'elle a écrit'], ['كَتَبْنَا · katabnâ', 'nous avons écrit']] },
    { t: 'Le présent : يَكْتُبُ', rows: [['أَكْتُبُ · aktoubou', "j'écris"], ['تَكْتُبُ · taktoubou', 'tu écris (h.)'], ['تَكْتُبِينَ · taktoubîna', 'tu écris (f.)'], ['يَكْتُبُ · yaktoubou', 'il écrit'], ['تَكْتُبُ · taktoubou', 'elle écrit'], ['نَكْتُبُ · naktoubou', 'nous écrivons']] },
    { t: 'Mon, ton, son', rows: [['كِتَابِي · kitâbî', 'mon livre'], ['كِتَابُكَ · kitâbouka', 'ton livre (h.)'], ['كِتَابُكِ · kitâbouki', 'ton livre (f.)'], ['كِتَابُهُ · kitâbouhou', 'son livre (à lui)'], ['كِتَابُهَا · kitâbouhâ', 'son livre (à elle)'], ['كِتَابُنَا · kitâbounâ', 'notre livre']] },
    { t: 'Lettres solaires et lunaires', rows: [['الشَّمْسُ · ach-chams', 'le soleil : le « l » disparaît'], ['الْقَمَرُ · al-qamar', 'la lune : le « l » se prononce']] }
  ],
  sounds: [
    ['3', 'ع', 'son serré au fond de la gorge, comme si on retenait un « a »'], ['7', 'ح', 'h soufflé fort, comme pour embuer une vitre'],
    ['kh', 'خ', 'jota espagnole, « Bach »'], ['gh', 'غ', 'r grasseyé de « Paris »'], ['q', 'ق', 'k tout au fond de la gorge'],
    ['th', 'ث', '« think » en anglais'], ['dh', 'ذ', '« this » en anglais'], ['S D T Z', 'ص ض ط ظ', 'lettres lourdes : langue en arrière, voix grave'],
    ['’', 'ء', 'hamza : petit coup de glotte, comme entre les deux « a » de « Arabe-anglais » dit vite'], ['h', 'ه', 'h expiré léger, toujours prononcé'],
    ['â î oû', 'ا ي و', 'voyelles longues : on les tient deux fois plus longtemps'], ['a i ou', 'ـَ ـِ ـُ', 'voyelles courtes, notées par de petits signes']
  ],
  soundsNote: `<p>La voix de synthèse de ton téléphone lit l'arabe littéraire : appuie sur le haut-parleur pour écouter. Les petits signes au-dessus et au-dessous des lettres sont les voyelles : on les met pour apprendre, les journaux ne les écrivent pas.</p>`
};
