/* Racines — enrichissement : jours, nombres, maison, loisirs, caractère */
(function () {
  const K = LANGS.kab, S = LANGS.souf, A = LANGS.msa;
  const U = (lvl, u) => Object.assign(u, { lvl });

  K.units.push(
    U(1, { id: 'k1-ussan', title: 'Ussan n ddurt', sub: 'Les jours de la semaine',
      tip: `<p>Au quotidien, les jours ont des noms d'origine arabe. « Le jour de… » se dit {{ass n}} : {{ass n lǧemɛa}}, le vendredi.</p>`,
      items: [
        ['Lḥed', 'dimanche'], ['Letnayen', 'lundi'], ['Ttlata', 'mardi'], ['Larbeɛ', 'mercredi'], ['Lexmis', 'jeudi'], ['Lǧemɛa', 'vendredi'], ['Ssebt', 'samedi'],
        ['Ass-a d lǧemɛa.', "Aujourd'hui, c'est vendredi."], ['Azekka d ssebt.', 'Demain, c’est samedi.']
      ] }),
    U(1, { id: 'k1-nb2', title: 'De 11 à 100', sub: 'Les nombres et l’âge',
      tip: `<p>Pour l'âge, on compte les années : {{Acḥal n yiseggasen i tesɛiḍ ?}} (combien d'années as-tu ?). Réponse : {{Sɛiɣ}} + nombre + {{n yiseggasen}}.</p>`,
      items: [
        ['ḥdac', 'onze'], ['tnac', 'douze'], ['xmesṭac', 'quinze'], ['tlatin', 'trente'], ['rebɛin', 'quarante'], ['xemsin', 'cinquante'], ['meyya', 'cent'],
        ['Acḥal n yiseggasen i tesɛiḍ ?', 'Quel âge as-tu ?'], ['Sɛiɣ tlatin n yiseggasen.', "J'ai trente ans."]
      ] }),
    U(2, { id: 'k2-axxam', title: 'Axxam-iw', sub: 'Ma maison, pièce par pièce',
      tip: `<p>La maison kabyle traditionnelle s'organise autour de la cour, {{afrag}}. Pour dire « ma maison est grande » : {{Axxam-iw d ameqqran}}, avec {{d}} à la place du verbe être.</p>`,
      items: [
        ['takuzint', 'cuisine'], ['ṭṭabla', 'table'], ['akursi', 'chaise'], ['usu', 'lit'], ['taq', 'fenêtre'], ['afrag', 'cour'],
        ['Axxam-iw d ameqqran.', 'Ma maison est grande.'], ['Qqim ɣef ukursi.', 'Assieds-toi sur la chaise.']
      ] }),
    U(2, { id: 'k2-urar', title: 'Urar d wayen ḥemmleɣ', sub: 'Loisirs et goûts',
      tip: `<p>{{Ḥemmleɣ}} = j'aime : {{Ḥemmleɣ takurt n uḍar}} (j'aime le football). Avec un verbe : {{Ḥemmleɣ ad ɣreɣ}} (j'aime lire).</p>`,
      items: [
        ['takurt n uḍar', 'le football'], ['urar', 'jeu, jouer'], ['aẓawan', 'musique'], ['adlis', 'livre'], ['idlisen', 'livres'],
        ['Acu tḥemmleḍ ?', "Qu'est-ce que tu aimes ?"], ['Ḥemmleɣ takurt n uḍar.', "J'aime le football."], ['Ḥemmleɣ ad ɣreɣ idlisen.', "J'aime lire des livres."], ['Nekk daɣen !', 'Moi aussi !']
      ] }),
    U(3, { id: 'k3-tikli', title: 'Tikli', sub: 'Parler du caractère',
      tip: `<p>Pour décrire quelqu'un, on dit souvent ce qu'il « a » : {{yesɛa ul yelhan}}, il a bon cœur. {{Bab n wawal}}, l'homme de parole, est un grand compliment.</p>`,
      items: [
        ['D aḥnin.', 'Il est gentil.'], ['Yesɛa ul yelhan.', 'Il a bon cœur.'], ['Tesɛa ṣṣbeṛ.', 'Elle est patiente.'], ['Ur yesɛi ara ṣṣbeṛ.', "Il n'est pas patient."],
        ['D bab n wawal.', "C'est un homme de parole."], ['ṣṣbeṛ', 'la patience']
      ] })
  );
  K.stories.push({ id: 'k2s2', lvl: 2, title: 'Ass n ssebt', sub: 'Un samedi en famille', lines: [
    ['Ass-a d ssebt, ulac axeddim.', "Aujourd'hui c'est samedi, il n'y a pas de travail."], ['Gma d nekk nruḥ ad nurar takurt.', 'Mon frère et moi sommes allés jouer au ballon.'],
    ['Syin, nuɣal-d ɣer uxxam.', 'Ensuite, nous sommes rentrés à la maison.'], ['Yemma tessewwa imensi.', 'Maman a préparé le dîner.'],
    ['Nečča akk deg tkuzint.', 'Nous avons tous mangé dans la cuisine.'], ['Deg yiḍ, ɣriɣ adlis.', "La nuit, j'ai lu un livre."]],
    qs: [['Quel jour est-ce ?', ['Vendredi', 'Samedi', 'Lundi'], 1], ['Que font les deux frères ?', ['Ils jouent au ballon', 'Ils travaillent', 'Ils vont au marché'], 0],
      ['Où mangent-ils ?', ['Dans la cour', 'Au restaurant', 'Dans la cuisine'], 2], ['Que fait le narrateur la nuit ?', ['Il lit un livre', 'Il regarde un match', 'Il dort tôt'], 0]] });
  K.dialogues.push({ id: 'k2d3', lvl: 2, title: 'Acu tḥemmleḍ ?', sub: 'Âge et loisirs', lines: [
    { b: 'Acḥal n yiseggasen i tesɛiḍ ?', f: 'Quel âge as-tu ?' },
    { me: [['Sɛiɣ tlatin n yiseggasen.', "J'ai trente ans.", 1], ['Azekka d ssebt.', "Demain c'est samedi."], ['Qqim ɣef ukursi.', 'Assieds-toi sur la chaise.']] },
    { b: 'Acu tḥemmleḍ ?', f: "Qu'est-ce que tu aimes ?" },
    { me: [['Ḥemmleɣ takurt n uḍar.', "J'aime le football.", 1], ['D bab n wawal.', "C'est un homme de parole."], ['Ur yesɛi ara ṣṣbeṛ.', "Il n'est pas patient."]] },
    { b: 'Nekk daɣen ! Ad nurar takurt azekka ?', f: 'Moi aussi ! On joue au ballon demain ?' },
    { me: [['Ih, ar azekka !', 'Oui, à demain !', 1], ['Axxam-iw d ameqqran.', 'Ma maison est grande.'], ['Lḥed.', 'Dimanche.']] }
  ] });

  S.units.push(
    U(1, { id: 's1-iyam', title: 'Ayyam el-jem3a', sub: 'Les jours de la semaine',
      tip: `<p>Les jours viennent de l'arabe. Remarque le « th » du Souf dans {{ethlatha}} (mardi), comme dans {{thlatha}} (trois). {{Wech men nhar elyoum ?}} = quel jour sommes-nous ?</p>`,
      items: [
        ['el-a7ad', 'الأحد', 'dimanche'], ['el-ethnin', 'الاثنين', 'lundi'], ['ethlatha', 'الثلاثاء', 'mardi'], ['el-arb3a', 'الأربعاء', 'mercredi'], ['el-khmis', 'الخميس', 'jeudi'],
        ['ej-jem3a', 'الجمعة', 'vendredi'], ['es-sebt', 'السبت', 'samedi'], ['Wech men nhar elyoum ?', 'وش من نهار اليوم؟', 'Quel jour sommes-nous ?'], ['Elyoum ej-jem3a.', 'اليوم الجمعة', "Aujourd'hui, c'est vendredi."]
      ] }),
    U(1, { id: 's1-nb2', title: 'Men 11 l 100', sub: 'Les nombres et l’âge',
      tip: `<p>{{Gaddech 3omrek ?}} = quel âge as-tu ? (litt. « combien ta vie ? »). Réponse : {{3omri}} + nombre + {{3am}}.</p>`,
      items: [
        ['7dach', 'حداش', 'onze'], ['tnach', 'طناش', 'douze'], ['khmastach', 'خمسطاش', 'quinze'], ['thlathin', 'ثلاثين', 'trente'], ['arb3in', 'أربعين', 'quarante'],
        ['khamsin', 'خمسين', 'cinquante'], ['mya', 'مية', 'cent'], ['Gaddech 3omrek ?', 'قداش عمرك؟', 'Quel âge as-tu ?'], ['3omri thlathin 3am.', 'عمري ثلاثين عام', "J'ai trente ans."]
      ] }),
    U(2, { id: 's2-dar', title: 'Dakhel el7ouch', sub: 'Ma maison, pièce par pièce',
      tip: `<p>La fenêtre se dit {{taga}}, avec le q de « ṭāqa » prononcé g. Les toits en coupoles, {{gbab}}, gardent les pièces fraîches en été.</p>`,
      items: [
        ['el-bit', 'البيت', 'la chambre, la pièce'], ['el-kouzina', 'الكوزينة', 'la cuisine'], ['et-tabla', 'الطابلة', 'la table'], ['el-koursi', 'الكرسي', 'la chaise'],
        ['el-ferch', 'الفرش', 'le lit, le matelas'], ['et-taga', 'الطاقة', 'la fenêtre'], ['El7ouch mta3na kbir.', 'الحوش متاعنا كبير', 'Notre maison est grande.'], ['Ga3mez 3la el-koursi.', 'قعمز على الكرسي', 'Assieds-toi sur la chaise.']
      ] }),
    U(2, { id: 's2-wanasa', title: 'El-wanasa', sub: 'Loisirs et goûts',
      tip: `<p>{{N7ab}} = j'aime : {{N7ab el-koura}} (j'aime le foot). Avec un verbe, pas d'infinitif : {{N7ab negra}} (j'aime lire), litt. « j'aime je lis ».</p>`,
      items: [
        ['el-koura', 'الكورة', 'le football'], ['el-mousiqa', 'الموسيقى', 'la musique'], ['ktab', 'كتاب', 'livre'], ['Wech t7ab ?', 'وش تحب؟', "Qu'est-ce que tu aimes ?"],
        ['N7ab el-koura.', 'نحب الكورة', "J'aime le football."], ['N7ab negra ktouba.', 'نحب نقرا كتوبة', "J'aime lire des livres."], ['Ana zeda !', 'أنا زادة', 'Moi aussi !']
      ] }),
    U(3, { id: 's3-tbi3a', title: 'Et-tbi3a', sub: 'Parler du caractère',
      tip: `<p>On décrit le caractère avec {{3andou}} (il a) : {{3andou es-sbar}}, il est patient. {{Galbou mli7}} : il a bon cœur.</p>`,
      items: [
        ['Dryef.', 'ظريف', 'Il est gentil.'], ['Galbou mli7.', 'قلبو مليح', 'Il a bon cœur.'], ['3andha es-sbar.', 'عندها الصبر', 'Elle est patiente.'],
        ['Ma 3andouch es-sbar.', 'ما عندوش الصبر', "Il n'est pas patient."], ['Kelemtou wa7da.', 'كلمتو وحدة', "Il n'a qu'une parole."]
      ] })
  );
  S.stories.push({ id: 's2s2', lvl: 2, title: 'Nhar es-sebt', sub: 'Un samedi en famille', lines: [
    ['Elyoum es-sebt, ma kanech khedma.', 'اليوم السبت، ما كانش خدمة', "Aujourd'hui c'est samedi, il n'y a pas de travail."], ['Naya w khouya mchina nel3bou el-koura.', 'نايا و خويا مشينا نلعبو الكورة', 'Mon frère et moi sommes allés jouer au foot.'],
    ['Ba3d, rawa7na l-el7ouch.', 'بعد، روحنا للحوش', 'Ensuite, nous sommes rentrés à la maison.'], ['Yemma tayybet el-3cha.', 'يما طيبت العشا', 'Maman a préparé le dîner.'],
    ['Klina ga3 fil-kouzina.', 'كلينا قاع في الكوزينة', 'Nous avons tous mangé dans la cuisine.'], ['Fil-lil, greit ktab.', 'في الليل، قريت كتاب', "La nuit, j'ai lu un livre."]],
    qs: [['Quel jour est-ce ?', ['Vendredi', 'Samedi', 'Lundi'], 1], ['Que font les deux frères ?', ['Ils jouent au foot', 'Ils travaillent', 'Ils vont au ghout'], 0],
      ['Où mangent-ils ?', ['Dehors', 'Au restaurant', 'Dans la cuisine'], 2], ['Que fait le narrateur la nuit ?', ['Il lit un livre', 'Il regarde un match', 'Il dort tôt'], 0]] });
  S.dialogues.push({ id: 's2d3', lvl: 2, title: 'Wech t7ab ?', sub: 'Âge et loisirs', lines: [
    { b: 'Gaddech 3omrek ?', ar: 'قداش عمرك؟', f: 'Quel âge as-tu ?' },
    { me: [['3omri thlathin 3am.', 'عمري ثلاثين عام', "J'ai trente ans.", 1], ['Elyoum ej-jem3a.', 'اليوم الجمعة', "Aujourd'hui c'est vendredi."], ['Ga3mez 3la el-koursi.', 'قعمز على الكرسي', 'Assieds-toi sur la chaise.']] },
    { b: 'Wech t7ab ?', ar: 'وش تحب؟', f: "Qu'est-ce que tu aimes ?" },
    { me: [['N7ab el-koura.', 'نحب الكورة', "J'aime le football.", 1], ['Galbou mli7.', 'قلبو مليح', 'Il a bon cœur.'], ['Ma 3andouch es-sbar.', 'ما عندوش الصبر', "Il n'est pas patient."]] },
    { b: 'Ana zeda ! Nel3bou ghodwa ?', ar: 'أنا زادة! نلعبو غدوة؟', f: 'Moi aussi ! On joue demain ?' },
    { me: [['Ih, nchoufek ghodwa !', 'إيه، نشوفك غدوة', 'Oui, à demain !', 1], ['El7ouch mta3na kbir.', 'الحوش متاعنا كبير', 'Notre maison est grande.'], ['El-a7ad.', 'الأحد', 'Dimanche.']] }
  ] });

  A.units.push(
    U(1, { id: 'a1-ayyam', title: 'Les jours', sub: 'Ayyâm al-ousboû3',
      tip: `<p>Les jours sont presque tous des nombres : <span class="ar">الْأَحَدُ</span> (« le premier »), <span class="ar">الِاثْنَيْنِ</span> (« le deuxième »), <span class="ar">الثُّلَاثَاءُ</span> (« le troisième »)…</p>`,
      items: [
        ['الْأَحَدُ', 'al-a7ad', 'dimanche'], ['الِاثْنَيْنِ', 'al-ithnayn', 'lundi'], ['الثُّلَاثَاءُ', 'ath-thoulâthâ’', 'mardi'], ['الْأَرْبِعَاءُ', 'al-arbi3â’', 'mercredi'],
        ['الْخَمِيسُ', 'al-khamîs', 'jeudi'], ['الْجُمُعَةُ', 'al-joumou3a', 'vendredi'], ['السَّبْتُ', 'as-sabt', 'samedi'],
        ['أَيُّ يَوْمٍ هُوَ الْيَوْمَ؟', 'ayyou yawmin houwa l-yawm ?', 'Quel jour sommes-nous ?'], ['الْيَوْمَ يَوْمُ الْجُمُعَةِ.', 'al-yawma yawmou l-joumou3a', "Aujourd'hui, c'est vendredi."]
      ] }),
    U(1, { id: 'a1-nb2', title: 'De 11 à 100', sub: 'Les nombres et l’âge',
      tip: `<p><span class="ar">كَمْ عُمْرُكَ؟</span> = quel âge as-tu ? (« combien ta vie ? »). Réponse : <span class="ar">عُمْرِي</span> + nombre + <span class="ar">سَنَةً</span>.</p>`,
      items: [
        ['أَحَدَ عَشَرَ', 'a7ada 3achar', 'onze'], ['اِثْنَا عَشَرَ', 'ithnâ 3achar', 'douze'], ['خَمْسَةَ عَشَرَ', 'khamsata 3achar', 'quinze'], ['ثَلَاثُونَ', 'thalâthoûn', 'trente'],
        ['أَرْبَعُونَ', 'arba3oûn', 'quarante'], ['خَمْسُونَ', 'khamsoûn', 'cinquante'], ['كَمْ عُمْرُكَ؟', 'kam 3oumrouka ?', 'Quel âge as-tu ?'], ['عُمْرِي ثَلَاثُونَ سَنَةً.', '3oumrî thalâthoûna sana', "J'ai trente ans."]
      ] }),
    U(2, { id: 'a2-bayt', title: 'Ma maison', sub: 'Baytî',
      tip: `<p><span class="ar">فِي</span> = dans : <span class="ar">السَّرِيرُ فِي الْغُرْفَةِ</span> (le lit est dans la chambre). Toujours sans verbe « être ».</p>`,
      items: [
        ['صَالَةٌ', 'Sâla', 'salon'], ['سَرِيرٌ', 'sarîr', 'lit'], ['طَاوِلَةٌ', 'Tâwila', 'table'], ['كُرْسِيٌّ', 'koursiyy', 'chaise'], ['نَافِذَةٌ', 'nâfidha', 'fenêtre'],
        ['حَمَّامٌ', '7ammâm', 'salle de bain'], ['بَيْتِي كَبِيرٌ.', 'baytî kabîr', 'Ma maison est grande.'], ['السَّرِيرُ فِي الْغُرْفَةِ.', 'as-sarîrou fî l-ghourfa', 'Le lit est dans la chambre.']
      ] }),
    U(2, { id: 'a2-hiwaya', title: 'Loisirs', sub: 'Al-hiwâyât',
      tip: `<p><span class="ar">أُحِبُّ</span> = j'aime. Avec un nom d'action : <span class="ar">أُحِبُّ الْقِرَاءَةَ</span> (j'aime la lecture). <span class="ar">أَيْضًا</span> = aussi.</p>`,
      items: [
        ['كُرَةُ الْقَدَمِ', 'kouratou l-qadam', 'le football'], ['مُوسِيقَى', 'moûsîqâ', 'musique'], ['رِيَاضَةٌ', 'riyâDa', 'sport'], ['مَاذَا تُحِبُّ؟', 'mâdhâ tou7ibbou ?', "Qu'est-ce que tu aimes ?"],
        ['أُحِبُّ كُرَةَ الْقَدَمِ.', 'ou7ibbou kourata l-qadam', "J'aime le football."], ['أُحِبُّ الْقِرَاءَةَ.', 'ou7ibbou l-qirâ’a', "J'aime la lecture."], ['وَأَنَا أَيْضًا!', 'wa anâ ayDan !', 'Moi aussi !']
      ] }),
    U(3, { id: 'a3-akhlaq', title: 'Le caractère', sub: 'Al-akhlâq',
      tip: `<p>Ces adjectifs prennent <span class="ar">ـة</span> au féminin : <span class="ar">صَبُورٌ</span> → <span class="ar">صَبُورَةٌ</span>. <span class="ar">قَلْبُهُ طَيِّبٌ</span> = il a bon cœur (« son cœur est bon »).</p>`,
      items: [
        ['كَرِيمٌ', 'karîm', 'généreux'], ['صَبُورٌ', 'Saboûr', 'patient'], ['صَادِقٌ', 'Sâdiq', 'honnête, sincère'], ['لَطِيفٌ', 'laTîf', 'gentil'], ['شُجَاعٌ', 'choujâ3', 'courageux'],
        ['قَلْبُهُ طَيِّبٌ.', 'qalbouhou Tayyib', 'Il a bon cœur.'], ['هِيَ صَبُورَةٌ.', 'hiya Saboûra', 'Elle est patiente.']
      ] })
  );
  A.stories.push({ id: 'a2s2', lvl: 2, title: 'يَوْمُ السَّبْتِ', sub: 'Un samedi en famille', lines: [
    ['الْيَوْمَ يَوْمُ السَّبْتِ، لَا عَمَلَ.', 'al-yawma yawmou s-sabt, lâ 3amal', "Aujourd'hui c'est samedi, pas de travail."], ['ذَهَبْتُ مَعَ أَخِي لِنَلْعَبَ كُرَةَ الْقَدَمِ.', 'dhahabtou ma3a akhî linal3aba kourata l-qadam', 'Je suis allé avec mon frère jouer au football.'],
    ['ثُمَّ رَجَعْنَا إِلَى الْبَيْتِ.', 'thoumma raja3nâ ilâ l-bayt', 'Puis nous sommes rentrés à la maison.'], ['طَبَخَتْ أُمِّي الْعَشَاءَ.', 'Tabakhat oummî l-3achâ’', 'Ma mère a préparé le dîner.'],
    ['أَكَلْنَا جَمِيعًا فِي الْمَطْبَخِ.', 'akalnâ jamî3an fî l-maTbakh', 'Nous avons tous mangé dans la cuisine.'], ['فِي اللَّيْلِ، قَرَأْتُ كِتَابًا.', 'fî l-layl, qara’tou kitâban', "La nuit, j'ai lu un livre."]],
    qs: [['Quel jour est-ce ?', ['Vendredi', 'Samedi', 'Lundi'], 1], ['Que font les deux frères ?', ['Ils jouent au football', 'Ils travaillent', 'Ils vont au marché'], 0],
      ['Où mangent-ils ?', ['Dans le salon', 'Au restaurant', 'Dans la cuisine'], 2], ['Que fait le narrateur la nuit ?', ['Il lit un livre', 'Il regarde un match', 'Il dort tôt'], 0]] });
  A.dialogues.push({ id: 'a2d3', lvl: 2, title: 'Faire connaissance', sub: 'Âge et loisirs', lines: [
    { b: 'كَمْ عُمْرُكَ؟', tr: 'kam 3oumrouka ?', f: 'Quel âge as-tu ?' },
    { me: [['عُمْرِي ثَلَاثُونَ سَنَةً.', '3oumrî thalâthoûna sana', "J'ai trente ans.", 1], ['الْيَوْمَ يَوْمُ الْجُمُعَةِ.', 'al-yawma yawmou l-joumou3a', "Aujourd'hui c'est vendredi."], ['بَيْتِي كَبِيرٌ.', 'baytî kabîr', 'Ma maison est grande.']] },
    { b: 'مَاذَا تُحِبُّ؟', tr: 'mâdhâ tou7ibbou ?', f: "Qu'est-ce que tu aimes ?" },
    { me: [['أُحِبُّ كُرَةَ الْقَدَمِ.', 'ou7ibbou kourata l-qadam', "J'aime le football.", 1], ['هِيَ صَبُورَةٌ.', 'hiya Saboûra', 'Elle est patiente.'], ['السَّبْتُ', 'as-sabt', 'Samedi']] },
    { b: 'وَأَنَا أَيْضًا! هَلْ نَلْعَبُ غَدًا؟', tr: 'wa anâ ayDan ! hal nal3abou ghadan ?', f: 'Moi aussi ! On joue demain ?' },
    { me: [['نَعَمْ، إِلَى اللِّقَاءِ غَدًا!', 'na3am, ilâ l-liqâ’i ghadan !', 'Oui, à demain !', 1], ['قَلْبُهُ طَيِّبٌ.', 'qalbouhou Tayyib', 'Il a bon cœur.'], ['خَمْسُونَ', 'khamsoûn', 'Cinquante']] }
  ] });
})();
