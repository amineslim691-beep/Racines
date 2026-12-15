/* Racines — contenus supplémentaires : unités, histoires, grammaire, comparateur trilingue */
(function () {
  const K = LANGS.kab, S = LANGS.souf, A = LANGS.msa;

  /* ---------- Unités supplémentaires ---------- */
  K.units.push(
    { id: 'emo', title: 'Iḥulfan', sub: 'Les émotions',
      tip: `<p>Beaucoup d'émotions se disent avec un verbe conjugué : {{ferḥeɣ}} = je suis content (litt. « je me suis réjoui »). Pour « il est content » : {{yefreḥ}} ; « elle est contente » : {{tefreḥ}}.</p>`,
      items: [
        ['Ferḥeɣ.', 'Je suis content.'], ['Ḥzeneɣ.', 'Je suis triste.'], ['Ɛyiɣ.', 'Je suis fatigué.'], ['Ugadeɣ.', "J'ai peur."],
        ['Rfiɣ.', 'Je suis fâché.'], ['Yefreḥ.', 'Il est content.'], ['Tefreḥ.', 'Elle est contente.'],
        ['Ḥemmleɣ-k.', "Je t'aime (à un homme)."], ['Ḥemmleɣ-kem.', "Je t'aime (à une femme)."], ['Ḥemmleɣ-kem a yemma.', "Je t'aime, maman."]
      ] },
    { id: 'sante', title: 'Tazmert', sub: 'La santé',
      tip: `<p>{{Yeqreḥ-iyi…}} = … me fait mal. On met la partie du corps après : {{Yeqreḥ-iyi uqerru}} (j'ai mal à la tête), {{Yeqreḥ-iyi uɛebbuḍ}} (j'ai mal au ventre).</p>`,
      items: [
        ['ṭṭbib', 'médecin'], ['ddwa', 'médicament'], ['sbiṭar', 'hôpital'], ['aṭan', 'maladie'], ['Ḥelkeɣ.', 'Je suis malade.'],
        ['Yeqreḥ-iyi uqerru.', "J'ai mal à la tête."], ['Yeqreḥ-iyi uɛebbuḍ.', "J'ai mal au ventre."], ['Bɣiɣ ad ruḥeɣ ɣer ṭṭbib.', 'Je veux aller chez le médecin.']
      ] },
    { id: 'fete', title: 'Tameɣra', sub: 'Fêtes et mariages',
      tip: `<p>{{Yennayer}}, le nouvel an amazigh, se fête le 12 janvier. On se souhaite {{Aseggas ameggaz !}} (bonne année).</p><p>Au mariage, les femmes chantent l'{{acewwiq}}, un chant traditionnel kabyle.</p>`,
      items: [
        ['tameɣra', 'fête, mariage'], ['tislit', 'la mariée'], ['isli', 'le marié'], ['acewwiq', 'chant traditionnel'],
        ['Yennayer', 'nouvel an amazigh'], ['Aseggas ameggaz !', 'Bonne année !'], ['Mebṛuk !', 'Félicitations !'], ['Lɛid mebṛuk !', 'Bonne fête (Aïd) !']
      ] }
  );
  S.units.push(
    { id: 'emo', title: 'El-i7sas', sub: 'Les émotions',
      tip: `<p>{{Rani + adjectif}} = je suis… : {{Rani fer7an}} (je suis content). Une femme dit {{Rani fer7ana}} : on ajoute {{-a}} au féminin.</p>`,
      items: [
        ['Rani fer7an.', 'راني فرحان', 'Je suis content.', 'une femme : rani fer7ana'], ['Rani 7zin.', 'راني حزين', 'Je suis triste.'], ['Rani ta3ban.', 'راني تعبان', 'Je suis fatigué.'],
        ['Rani khayef.', 'راني خايف', "J'ai peur."], ['Rani za3fan.', 'راني زعفان', 'Je suis fâché.'], ['N7abbek.', 'نحبك', "Je t'aime."], ['N7abbek ya yemma.', 'نحبك يا يما', "Je t'aime, maman."]
      ] },
    { id: 'sante', title: 'Essa77a', sub: 'La santé',
      tip: `<p>{{Rasi youja3ni}} = ma tête me fait mal. Change la partie du corps : {{kerchi youja3ni}} (j'ai mal au ventre).</p><p>À un malade, on dit {{Labas 3lik}} ou {{Rabbi ychafik}}.</p>`,
      items: [
        ['tbib', 'طبيب', 'médecin'], ['dwa', 'دوا', 'médicament'], ['sbitar', 'سبيطار', 'hôpital'], ['mridh', 'مريض', 'malade'],
        ['Rasi youja3ni.', 'راسي يوجعني', "J'ai mal à la tête."], ['Kerchi youja3ni.', 'كرشي يوجعني', "J'ai mal au ventre."],
        ['Lazem nemchi l-tbib.', 'لازم نمشي للطبيب', 'Je dois aller chez le médecin.'], ['Labas 3lik.', 'لاباس عليك', 'Bon rétablissement.'], ['Rabbi ychafik.', 'ربي يشفيك', 'Que Dieu te guérisse.']
      ] },
    { id: 'fete', title: 'El-a3yad', sub: 'Fêtes et mariages',
      tip: `<p>À l'Aïd, on se dit {{Sa77a 3idkoum}} ou {{3id mabrouk}}, et on répond {{Kol 3am w intouma b-khir}}.</p>`,
      items: [
        ['el3erss', 'العرس', 'le mariage'], ['el3rousa', 'العروسة', 'la mariée'], ['el3rous', 'العروس', 'le marié'], ['zgharit', 'زغاريت', 'les youyous'],
        ['3id mabrouk !', 'عيد مبروك', "Bonne fête (Aïd) !"], ['Sa77a 3idkoum !', 'صحة عيدكم', 'Bonne fête à vous !'], ['Kol 3am w intouma b-khir.', 'كل عام وانتوما بخير', 'Que chaque année vous trouve en bonne santé.'],
        ['Mabrouk 3lik !', 'مبروك عليك', 'Félicitations !']
      ] }
  );
  A.units.push(
    { id: 'emo', title: 'Les émotions', sub: 'Al-machâ3ir',
      tip: `<p>Au féminin, l'adjectif prend <span class="ar">ـة</span> : <span class="ar">أَنَا سَعِيدٌ</span> (un homme) → <span class="ar">أَنَا سَعِيدَةٌ</span> (une femme).</p>`,
      items: [
        ['سَعِيدٌ', 'sa3îd', 'heureux'], ['حَزِينٌ', '7azîn', 'triste'], ['مُتْعَبٌ', 'mout3ab', 'fatigué'], ['خَائِفٌ', 'khâ’if', 'qui a peur'], ['غَاضِبٌ', 'ghâDib', 'fâché'],
        ['أَنَا سَعِيدٌ.', 'anâ sa3îd', 'Je suis heureux.'], ['أَنَا مُتْعَبٌ.', 'anâ mout3ab', 'Je suis fatigué.'], ['أُحِبُّكِ يَا أُمِّي.', 'ou7ibbouki yâ oummî', "Je t'aime, maman."]
      ] },
    { id: 'sante', title: 'La santé', sub: 'Aṣ-ṣi77a',
      tip: `<p><span class="ar">أَحْتَاجُ إِلَى…</span> = j'ai besoin de… : <span class="ar">أَحْتَاجُ إِلَى طَبِيبٍ</span> (j'ai besoin d'un médecin).</p>`,
      items: [
        ['مَرِيضٌ', 'marîD', 'malade'], ['طَبِيبٌ', 'Tabîb', 'médecin'], ['دَوَاءٌ', 'dawâ’', 'médicament'], ['صَيْدَلِيَّةٌ', 'Saydaliyya', 'pharmacie'],
        ['أَنَا مَرِيضٌ.', 'anâ marîD', 'Je suis malade.'], ['أَحْتَاجُ إِلَى طَبِيبٍ.', 'a7tâjou ilâ Tabîb', "J'ai besoin d'un médecin."], ['شِفَاءً عَاجِلًا!', 'chifâ’an 3âjilan', 'Prompt rétablissement !']
      ] },
    { id: 'metier', title: 'Les métiers', sub: 'Al-mihan',
      tip: `<p><span class="ar">مَا عَمَلُكَ؟</span> = quel est ton travail ? On répond <span class="ar">أَنَا</span> + le métier. Au féminin : <span class="ar">مُعَلِّمَةٌ</span>, <span class="ar">طَبِيبَةٌ</span>…</p>`,
      items: [
        ['مُعَلِّمٌ', 'mou3allim', 'enseignant'], ['طَالِبٌ', 'Tâlib', 'élève, étudiant'], ['مُهَنْدِسٌ', 'mouhandis', 'ingénieur'], ['سَائِقٌ', 'sâ’iq', 'chauffeur'],
        ['تَاجِرٌ', 'tâjir', 'commerçant'], ['فَلَّاحٌ', 'fallâ7', 'agriculteur'], ['طَبَّاخٌ', 'Tabbâkh', 'cuisinier'], ['مَا عَمَلُكَ؟', 'mâ 3amalouka ?', 'Quel est ton travail ?']
      ] }
  );

  /* ---------- Histoires ---------- */
  K.stories = [
    { id: 's1', title: 'Yidir deg tmurt', sub: 'Yidir rentre au pays', lines: [
      ['Yidir d aqcic n Tizi Wezzu.', 'Yidir est un garçon de Tizi Ouzou.'], ['Yezdeɣ di Fransa.', 'Il habite en France.'],
      ['Anebdu-a, yuɣal ɣer tmurt.', 'Cet été, il est rentré au pays.'], ['Yemma-s tefreḥ aṭas.', 'Sa mère est très contente.'],
      ['Tessewwa seksu.', 'Elle a préparé du couscous.'], ['Yečča, yeswa, yenna-yas : « Tanemmirt, a yemma ! »', 'Il a mangé, il a bu, et il lui a dit : « Merci, maman ! »'],
      ['Azekka, ad yali ɣer udrar.', 'Demain, il montera à la montagne.']],
      qs: [['Où habite Yidir ?', ['En France', 'À Tizi Ouzou', 'À Alger'], 0], ['Comment est sa mère ?', ['Fatiguée', 'Très contente', 'Fâchée'], 1],
        ['Qu’a-t-elle préparé ?', ['Du café', 'Du pain', 'Du couscous'], 2], ['Que fera Yidir demain ?', ['Il montera à la montagne', 'Il rentrera en France', 'Il dormira'], 0]] },
    { id: 's2', title: 'Ass n ssuq', sub: 'Le jour du marché', lines: [
      ['Ass-a d ass n ssuq.', "Aujourd'hui, c'est jour de marché."], ['Nekk d baba nruḥ ɣer ssuq.', 'Mon père et moi sommes allés au marché.'],
      ['Nwala tazart d tiẓurin.', 'Nous avons vu des figues sèches et du raisin.'], ['Baba yenna : « Acḥal i teswa tazart ? »', 'Mon père a dit : « Combien coûtent les figues ? »'],
      ['Amsewwaq yenna : « Rebɛa. »', 'Le vendeur a dit : « Quatre. »'], ['Baba yenna : « Yeɣla aṭas ! »', "Mon père a dit : « C'est trop cher ! »"],
      ['Ar taggara, nuɣ-d tazart s tlata.', 'À la fin, nous avons acheté les figues pour trois.']],
      qs: [['Avec qui le narrateur va-t-il au marché ?', ['Sa mère', 'Son père', 'Son frère'], 1], ['Qu’ont-ils vu ?', ['Des figues et du raisin', 'Des olives et du miel', 'Du pain et du lait'], 0],
        ['Qu’a dit le père du prix ?', ['C’est bien', 'C’est gratuit', 'C’est trop cher'], 2], ['Pour combien ont-ils acheté ?', ['Trois', 'Quatre', 'Dix'], 0]] }
  ];
  S.stories = [
    { id: 's1', title: 'Fil-ghout', sub: 'Au jardin de palmiers', lines: [
      ['Jeddi 3andou ghout kbir.', 'جدي عندو غوط كبير', 'Mon grand-père a un grand ghout.'], ['Fih nkhel yaser.', 'فيه نخل ياسر', 'Il y a beaucoup de palmiers dedans.'],
      ['Kol sba7, jeddi yemchi l-ghout.', 'كل صباح، جدي يمشي للغوط', 'Chaque matin, mon grand-père va au ghout.'], ['Naya nemchi m3ah.', 'نايا نمشي معاه', 'Moi, je vais avec lui.'],
      ['Ygolli : « Chbe7, hadha tmar mli7 ! »', 'يقللي: «اشبح، هذا تمر مليح!»', 'Il me dit : « Regarde, ces dattes sont bonnes ! »'], ['Nakel tmar w nechrob ma.', 'ناكل تمر و نشرب ما', "Je mange des dattes et je bois de l'eau."],
      ['El3chiya nrou7ou l-el7ouch.', 'العشية نروحو للحوش', "L'après-midi, on rentre à la maison."]],
      qs: [['Qu’a le grand-père ?', ['Une voiture', 'Un grand ghout', 'Un magasin'], 1], ['Quand va-t-il au ghout ?', ['Chaque matin', 'Le soir', 'Le vendredi'], 0],
        ['Que dit-il des dattes ?', ['Elles sont chères', 'Elles sont petites', 'Elles sont bonnes'], 2], ['Quand rentrent-ils ?', ['L’après-midi', 'La nuit', 'Demain'], 0]] },
    { id: 's2', title: 'El3erss', sub: 'Le mariage du cousin', lines: [
      ['Ghodwa 3erss weld 3ammi.', 'غدوة عرس ولد عمي', "Demain, c'est le mariage de mon cousin."], ['El3ayla kamla jat mel blad.', 'العايلة كاملة جات من البلاد', 'Toute la famille est venue du pays.'],
      ['Yemma w khalti ytaybou kesksi.', 'يما و خالتي يطيبو كسكسي', 'Ma mère et ma tante cuisinent du couscous.'], ['Ennsa yzaghrtou.', 'النسا يزغرتو', 'Les femmes lancent des youyous.'],
      ['Naya fer7an yaser.', 'نايا فرحان ياسر', 'Moi, je suis très content.'], ['Ngoul l-weld 3ammi : « Mabrouk 3lik ! »', 'نقول لولد عمي: «مبروك عليك!»', 'Je dis à mon cousin : « Félicitations ! »']],
      qs: [['Qui se marie ?', ['Le frère', 'L’oncle', 'Le cousin'], 2], ['Que cuisinent la mère et la tante ?', ['Du couscous', 'Du pain', 'Du thé'], 0],
        ['Que font les femmes ?', ['Elles dorment', 'Des youyous', 'Elles achètent'], 1], ['Que dit le narrateur ?', ['Félicitations', 'Bonne nuit', 'Pardon'], 0]] }
  ];
  A.stories = [
    { id: 's1', title: 'يَوْمُ سَمِيرٍ', sub: 'La journée de Samir', lines: [
      ['سَمِيرٌ طَالِبٌ فِي الْمَدْرَسَةِ.', 'samîroun Tâlibun fî l-madrasa', "Samir est élève à l'école."], ['يَسْتَيْقِظُ سَمِيرٌ فِي الصَّبَاحِ.', 'yastayqiZou samîroun fî S-Sabâ7', 'Samir se réveille le matin.'],
      ['يَشْرَبُ الْحَلِيبَ وَيَأْكُلُ الْخُبْزَ.', 'yachrabou l-7alîba wa ya’koulou l-khoubz', 'Il boit le lait et mange le pain.'], ['ثُمَّ يَذْهَبُ إِلَى الْمَدْرَسَةِ.', 'thoumma yadh-habou ilâ l-madrasa', "Puis il va à l'école."],
      ['يَقْرَأُ وَيَكْتُبُ مَعَ أَصْدِقَائِهِ.', 'yaqra’ou wa yaktoubou ma3a aSdiqâ’ihi', 'Il lit et écrit avec ses amis.'], ['فِي الْمَسَاءِ يَرْجِعُ إِلَى الْبَيْتِ.', 'fî l-masâ’i yarji3ou ilâ l-bayt', 'Le soir, il rentre à la maison.'],
      ['هُوَ سَعِيدٌ جِدًّا.', 'houwa sa3îdun jiddan', 'Il est très heureux.']],
      qs: [['Qui est Samir ?', ['Un enseignant', 'Un élève', 'Un médecin'], 1], ['Que boit-il le matin ?', ['Du lait', 'Du café', 'Du thé'], 0],
        ['Où va-t-il ?', ['Au marché', 'À la mosquée', 'À l’école'], 2], ['Comment est-il ?', ['Très heureux', 'Fatigué', 'Triste'], 0]] },
    { id: 's2', title: 'فِي السُّوقِ', sub: 'Fatima au marché', lines: [
      ['ذَهَبَتْ فَاطِمَةُ إِلَى السُّوقِ.', 'dhahabat fâTimatou ilâ s-soûq', 'Fatima est allée au marché.'], ['أَرَادَتْ أَنْ تَشْتَرِيَ تَمْرًا.', 'arâdat an tachtariya tamran', 'Elle voulait acheter des dattes.'],
      ['سَأَلَتِ الْبَائِعَ: بِكَمْ هَذَا؟', 'sa’alati l-bâ’i3a : bikam hâdhâ ?', 'Elle a demandé au vendeur : « Combien ? »'], ['قَالَ الْبَائِعُ: بِعِشْرِينَ دِينَارًا.', 'qâla l-bâ’i3ou : bi3ichrîna dînâran', 'Le vendeur a dit : « Vingt dinars. »'],
      ['قَالَتْ: هَذَا غَالٍ!', 'qâlat : hâdhâ ghâlin !', "Elle a dit : « C'est cher ! »"], ['فِي النِّهَايَةِ اشْتَرَتْهُ بِخَمْسَةَ عَشَرَ دِينَارًا.', 'fî n-nihâyati chtarathou bikhamsata 3achara dînâran', 'Finalement, elle les a achetées pour quinze dinars.']],
      qs: [['Où est allée Fatima ?', ['Au marché', 'À l’école', 'À l’hôpital'], 0], ['Que voulait-elle acheter ?', ['Du pain', 'Des dattes', 'Du miel'], 1],
        ['Quel était le premier prix ?', ['Quinze dinars', 'Dix dinars', 'Vingt dinars'], 2], ['Pour combien a-t-elle acheté ?', ['Quinze dinars', 'Vingt dinars', 'Cinq dinars'], 0]] }
  ];

  /* ---------- Grammaire : exercices ---------- */
  K.drills = {
    conj: K.conj,
    gender: [['aqcic', 'taqcict', 'garçon / fille'], ['amɣar', 'tamɣart', 'vieil homme / vieille femme'], ['aqbayli', 'taqbaylit', 'un Kabyle / une Kabyle'], ['ameddakel', 'tameddakelt', 'ami / amie'],
      ['amellal', 'tamellalt', 'blanc / blanche'], ['ameqqran', 'tameqqrant', 'grand / grande'], ['amecṭuḥ', 'tamecṭuḥt', 'petit / petite'], ['acebḥan', 'tacebḥant', 'beau / belle'],
      ['aberkan', 'taberkant', 'noir / noire'], ['azeggaɣ', 'tazeggaɣt', 'rouge (m. / f.)'], ['aydi', 'taydit', 'chien / chienne'], ['aɣyul', 'taɣyult', 'âne / ânesse'], ['amaziɣ', 'tamaziɣt', 'amazigh / langue amazighe']],
    genderRule: 'Le féminin entoure le mot de t…t : a… → ta…t.',
    plural: [['argaz', 'irgazen', 'homme / hommes'], ['axxam', 'ixxamen', 'maison / maisons'], ['adrar', 'idurar', 'montagne / montagnes'], ['afus', 'ifassen', 'main / mains'], ['abrid', 'iberdan', 'chemin / chemins'],
      ['aqcic', 'arrac', 'garçon / garçons'], ['tabburt', 'tibbura', 'porte / portes'], ['taddart', 'tudrin', 'village / villages'], ['aḍar', 'iḍarren', 'pied / pieds'], ['tamdint', 'timdinin', 'ville / villes']],
    pluralRule: 'Souvent, a- devient i- et on ajoute -en ; mais beaucoup de pluriels sont irréguliers : il faut les apprendre.',
    neg: [['Fehmeɣ.', 'Ur fhimeɣ ara.', 'Je comprends.'], ['Bɣiɣ aman.', 'Ur bɣiɣ ara aman.', "Je veux de l'eau."], ['Yelha.', 'Ur yelhi ara.', "C'est bien."], ['Ẓriɣ.', 'Ur ẓriɣ ara.', 'Je sais.'],
      ['Sɛiɣ idrimen.', 'Ur sɛiɣ ara idrimen.', "J'ai de l'argent."], ['Yella waman.', 'Ulac aman.', "Il y a de l'eau."], ['Yexdem.', 'Ur yexdim ara.', 'Il a travaillé.'], ['Ččiɣ.', 'Ur ččiɣ ara.', "J'ai mangé."], ['Ruḥeɣ.', 'Ur ruḥeɣ ara.', 'Je suis allé.']],
    negRule: 'La négation entoure le verbe : ur … ara. Au passé, beaucoup de verbes prennent un i (fehmeɣ → ur fhimeɣ ara).',
    order: [['Yečča uqcic aɣrum.', 'Le garçon a mangé le pain.', 'Ordre habituel : verbe, sujet, objet. Le sujet placé après le verbe change de forme : aqcic → uqcic.'],
      ['Baba yella deg uxxam.', 'Mon père est à la maison.', 'On peut mettre le sujet en tête pour insister. « deg uxxam » : dans la maison.'],
      ['Ad ruḥeɣ ɣer taddart azekka.', "J'irai au village demain.", 'ad + verbe = futur. Le moment se met souvent à la fin.'],
      ['Ur sɛiɣ ara idrimen ass-a.', "Je n'ai pas d'argent aujourd'hui.", 'La négation ur … ara entoure le verbe.'],
      ['Anda yella uxxam-ik ?', 'Où est ta maison ?', 'Le mot interrogatif vient en premier.'],
      ['Bɣiɣ ad sweɣ aman.', "Je veux boire de l'eau.", 'vouloir + ad + verbe conjugué : il n’y a pas d’infinitif.'],
      ['Tameṭṭut-is d taqbaylit.', 'Sa femme est kabyle.', '« d » remplace le verbe être : X d Y = X est Y.'],
      ['Wagi d axxam-iw.', 'Ceci est ma maison.', '« d » = est ; -iw = mon, collé au nom.'],
      ['Yemma-s tella di Fransa.', 'Sa mère est en France.', 'tella : elle est (quelque part). Au masculin : yella.']]
  };
  S.drills = {
    conj: {
      persons: ['naya', 'inta', 'inti', 'houwa', 'hiya', 'a7na', 'intouma', 'houma'],
      tenses: { pres: 'Présent', past: 'Passé' },
      verbs: {
        'kteb – écrire': { pres: 'nekteb tekteb tektbi yekteb tekteb nektbou tektbou yektbou', past: 'ktebt ktebt ktebti kteb ketbet ktebna ktebtou ketbou' },
        'fhem – comprendre': { pres: 'nefhem tefhem tefhmi yefhem tefhem nefhmou tefhmou yefhmou', past: 'fhemt fhemt fhemti fhem fehmet fhemna fhemtou fehmou' },
        'chrob – boire': { pres: 'nechrob techrob techorbi yechrob techrob nechorbou techorbou yechorbou', past: 'chrebt chrebt chrebti chreb cherbet chrebna chrebtou cherbou' },
        'kla – manger': { pres: 'nakel takel takli yakel takel naklou taklou yaklou', past: 'klit klit kliti kla klat klina klitou klaw' },
        'mcha – aller': { pres: 'nemchi temchi temchi yemchi temchi nemchou temchou yemchou', past: 'mchit mchit mchiti mcha mchat mchina mchitou mchaw' },
        'ja – venir': { pres: 'nji tji tji yji tji njiw tjiw yjiw', past: 'jit jit jiti ja jat jina jitou jaw' },
        'gal – dire': { pres: 'ngoul tgoul tgouli ygoul tgoul ngoulou tgoulou ygoulou', past: 'goult goult goulti gal galet goulna goultou galou' },
        'chbe7 – regarder': { pres: 'nechbe7 techbe7 techeb7i yechbe7 techbe7 necheb7ou techeb7ou yecheb7ou', past: 'chbe7t chbe7t chbe7ti chbe7 cheb7et chbe7na chbe7tou cheb7ou' }
      }
    },
    gender: [['kbir', 'kbira', 'grand / grande'], ['sghir', 'sghira', 'petit / petite'], ['mli7', 'mli7a', 'bon / bonne'], ['jdid', 'jdida', 'neuf / neuve'], ['fayeg', 'fayga', 'malin / maligne'],
      ['ta3ban', 'ta3bana', 'fatigué / fatiguée'], ['fer7an', 'fer7ana', 'content / contente'], ['souffi', 'souffiya', 'soufi / soufie'], ['mridh', 'mridha', 'malade (m. / f.)'],
      ['a7mar', '7amra', 'rouge (m. / f.)'], ['azreg', 'zarga', 'bleu / bleue'], ['abyedh', 'bidha', 'blanc / blanche'], ['ak7al', 'ka7la', 'noir / noire'], ['akhdhar', 'khadhra', 'vert / verte'], ['asfar', 'safra', 'jaune (m. / f.)']],
    genderRule: 'On ajoute -a au féminin. Les couleurs changent de forme : a7mar → 7amra, azreg → zarga.',
    plural: [['weld', 'wled', 'garçon / garçons'], ['bent', 'bnat', 'fille / filles'], ['rajel', 'rjal', 'homme / hommes'], ['mra', 'nsa', 'femme / femmes'], ['bab', 'biban', 'porte / portes'], ['gobba', 'gbab', 'coupole / coupoles'], ['khou', 'khawa', 'frère / frères']],
    pluralRule: 'Comme en arabe, beaucoup de pluriels changent l’intérieur du mot (weld → wled, gobba → gbab).',
    neg: [['Nefhem.', 'Ma nefhemch.', 'Je comprends.'], ['3andi floss.', 'Ma 3andich floss.', "J'ai de l'argent."], ['Fhemt.', 'Ma fhemtech.', "J'ai compris."], ['Nechti.', 'Ma nechtich.', 'Je veux.'],
      ['Na3raf.', 'Ma na3rafch.', 'Je sais.'], ['Kla.', 'Ma klach.', 'Il a mangé.'], ['Ja.', 'Ma jach.', 'Il est venu.'], ['Yechrob gahwa.', 'Ma yechrobch gahwa.', 'Il boit du café.']],
    negRule: 'La négation entoure le verbe : ma … ch.',
    order: [['Naya nechti nechrob tay.', 'Moi, je veux boire du thé.', 'nechti + verbe au présent : il n’y a pas d’infinitif.'],
      ['Khouya yesken fi Fransa.', 'Mon frère habite en France.', 'Ordre habituel : sujet, verbe, complément.'],
      ['Win rah baba ?', 'Où est mon père ?', 'Le mot interrogatif en premier ; rah = il est (là).'],
      ['Ghodwa nemchou l-soug.', 'Demain, on va au marché.', 'Le présent sert aussi pour le futur ; le moment se place souvent en tête.'],
      ['Hadha el7ouch mta3 jeddi.', 'C’est la maison de mon grand-père.', 'mta3 = de (possession).'],
      ['El-gahwa bnina yaser.', 'Le café est très bon.', 'Pas de verbe être ; gahwa est féminin, donc bnin → bnina.'],
      ['Ma fhemtech wech goltli.', "Je n'ai pas compris ce que tu m'as dit.", 'ma … ch autour du verbe ; wech = ce que.']]
  };
  /* Arabe littéraire : conjugaison générée pour des verbes réguliers */
  const F = 'َ', Ki = 'ِ', Da = 'ُ', Su = 'ْ';
  const vH = { a: F, i: Ki, u: Da }, vT = { a: 'a', i: 'i', u: 'ou' };
  const join = (a, b) => (/h$/.test(a) && /^h/.test(b)) ? a + '-' + b : a + b;
  function conjMSA(r, tr, pv, rv) {
    const [c1, c2, c3] = r, [t1, t2, t3] = tr, st = c1 + F + c2 + vH[pv] + c3, stT = t1 + 'a' + t2 + vT[pv] + t3;
    const past = [st + Su + 'ت' + Da, st + Su + 'ت' + F, st + Su + 'ت' + Ki, st + F, st + F + 'ت' + Su, st + Su + 'ن' + F + 'ا', st + Su + 'ت' + Da + 'م' + Su, st + Da + 'وا'];
    const pastT = ['tou', 'ta', 'ti', 'a', 'at', 'nâ', 'toum', 'oû'].map(x => stT + x);
    const pre = ['أ', 'ت', 'ت', 'ي', 'ت', 'ن', 'ت', 'ي'], preT = ['a', 'ta', 'ta', 'ya', 'ta', 'na', 'ta', 'ya'];
    const pst = c1 + Su + c2 + vH[rv] + c3, pstT = join(t1, t2) + vT[rv] + t3;
    const end = [Da, Da, Ki + 'ين' + F, Da, Da, Da, Da + 'ون' + F, Da + 'ون' + F], endT = ['ou', 'ou', 'îna', 'ou', 'ou', 'ou', 'oûna', 'oûna'];
    const pres = pre.map((p, i) => p + F + pst + end[i]), presT = preT.map((p, i) => p + pstT + endT[i]);
    const fut = pres.map(x => 'س' + F + x), futT = presT.map((x, i) => 'sa' + (i === 0 ? '’' : '') + x);
    const z = (a, b) => a.map((x, i) => x + '|' + b[i]);
    return { past: z(past, pastT), pres: z(pres, presT), fut: z(fut, futT) };
  }
  const MV = [['كتب', ['k', 't', 'b'], 'a', 'u', 'kataba – écrire'], ['ذهب', ['dh', 'h', 'b'], 'a', 'a', 'dhahaba – aller'], ['جلس', ['j', 'l', 's'], 'a', 'i', 'jalasa – s’asseoir'],
    ['شرب', ['ch', 'r', 'b'], 'i', 'a', 'chariba – boire'], ['فهم', ['f', 'h', 'm'], 'i', 'a', 'fahima – comprendre'], ['دخل', ['d', 'kh', 'l'], 'a', 'u', 'dakhala – entrer'],
    ['خرج', ['kh', 'r', 'j'], 'a', 'u', 'kharaja – sortir'], ['سمع', ['s', 'm', '3'], 'i', 'a', 'sami3a – entendre'], ['فتح', ['f', 't', '7'], 'a', 'a', 'fata7a – ouvrir'], ['درس', ['d', 'r', 's'], 'a', 'u', 'darasa – étudier']];
  const mverbs = {};
  MV.forEach(([r, tr, pv, rv, n]) => { mverbs[n] = conjMSA([...r], tr, pv, rv); });
  A.drills = {
    conj: { persons: ['أَنَا anâ', 'أَنْتَ anta', 'أَنْتِ anti', 'هُوَ houwa', 'هِيَ hiya', 'نَحْنُ na7nou', 'أَنْتُمْ antoum', 'هُمْ houm'], tenses: { past: 'Passé', pres: 'Présent', fut: 'Futur (sa- + présent)' }, verbs: mverbs, ar: true },
    gender: [['كَبِيرٌ|kabîr', 'كَبِيرَةٌ|kabîra', 'grand / grande'], ['صَغِيرٌ|Saghîr', 'صَغِيرَةٌ|Saghîra', 'petit / petite'], ['جَمِيلٌ|jamîl', 'جَمِيلَةٌ|jamîla', 'beau / belle'], ['جَدِيدٌ|jadîd', 'جَدِيدَةٌ|jadîda', 'nouveau / nouvelle'],
      ['مُعَلِّمٌ|mou3allim', 'مُعَلِّمَةٌ|mou3allima', 'enseignant / enseignante'], ['طَالِبٌ|Tâlib', 'طَالِبَةٌ|Tâliba', 'élève (m. / f.)'], ['طَبِيبٌ|Tabîb', 'طَبِيبَةٌ|Tabîba', 'médecin (m. / f.)'], ['سَعِيدٌ|sa3îd', 'سَعِيدَةٌ|sa3îda', 'heureux / heureuse'],
      ['أَحْمَرُ|a7mar', 'حَمْرَاءُ|7amrâ’', 'rouge (m. / f.)'], ['أَسْوَدُ|aswad', 'سَوْدَاءُ|sawdâ’', 'noir / noire'], ['أَبْيَضُ|abyaD', 'بَيْضَاءُ|bayDâ’', 'blanc / blanche'], ['أَخْضَرُ|akhDar', 'خَضْرَاءُ|khaDrâ’', 'vert / verte'], ['أَزْرَقُ|azraq', 'زَرْقَاءُ|zarqâ’', 'bleu / bleue']],
    genderRule: 'Le féminin se fait avec ـة (-a). Les couleurs ont une forme à part : أَحْمَرُ → حَمْرَاءُ.',
    plural: [['كِتَابٌ|kitâb', 'كُتُبٌ|koutoub', 'livre / livres'], ['بَيْتٌ|bayt', 'بُيُوتٌ|bouyoût', 'maison / maisons'], ['وَلَدٌ|walad', 'أَوْلَادٌ|awlâd', 'garçon / garçons'], ['مَدْرَسَةٌ|madrasa', 'مَدَارِسُ|madâris', 'école / écoles'],
      ['رَجُلٌ|rajoul', 'رِجَالٌ|rijâl', 'homme / hommes'], ['قَلَمٌ|qalam', 'أَقْلَامٌ|aqlâm', 'stylo / stylos'], ['مُعَلِّمٌ|mou3allim', 'مُعَلِّمُونَ|mou3allimoûn', 'enseignant / enseignants'], ['مُعَلِّمَةٌ|mou3allima', 'مُعَلِّمَاتٌ|mou3allimât', 'enseignante / enseignantes']],
    pluralRule: 'Deux sortes de pluriels : le « brisé », qui change l’intérieur du mot (kitâb → koutoub), et le régulier, qui ajoute -oûn ou -ât.',
    neg: [['أَفْهَمُ|afhamou', 'لَا أَفْهَمُ|lâ afhamou', 'Je comprends.'], ['أَعْرِفُ|a3rifou', 'لَا أَعْرِفُ|lâ a3rifou', 'Je sais.'], ['أُرِيدُ|ourîdou', 'لَا أُرِيدُ|lâ ourîdou', 'Je veux.'],
      ['هَذَا كَبِيرٌ|hâdhâ kabîr', 'هَذَا لَيْسَ كَبِيرًا|hâdhâ laysa kabîran', "C'est grand."], ['أَنَا جَائِعٌ|anâ jâ’i3', 'لَسْتُ جَائِعًا|lastou jâ’i3an', "J'ai faim."],
      ['ذَهَبْتُ|dhahabtou', 'مَا ذَهَبْتُ|mâ dhahabtou', 'Je suis allé.'], ['فَهِمْتُ|fahimtou', 'مَا فَهِمْتُ|mâ fahimtou', "J'ai compris."]],
    negRule: 'Présent : لَا + verbe. Passé : مَا + verbe. Phrase sans verbe : لَيْسَ (« ne pas être »).',
    order: [['كَتَبَ الْوَلَدُ رِسَالَةً.|kataba l-waladou risâlatan', 'Le garçon a écrit une lettre.', 'Phrase verbale : verbe, sujet, objet. L’objet prend la terminaison -an.'],
      ['الْوَلَدُ يَكْتُبُ رِسَالَةً.|al-waladou yaktoubou risâlatan', 'Le garçon écrit une lettre.', 'Phrase nominale : on peut commencer par le sujet.'],
      ['الْبَيْتُ كَبِيرٌ.|al-baytou kabîr', 'La maison est grande.', 'Pas de verbe être : nom défini + adjectif indéfini = une phrase.'],
      ['الْبَيْتُ الْكَبِيرُ جَمِيلٌ.|al-baytou l-kabîrou jamîl', 'La grande maison est belle.', 'L’adjectif suit le nom et prend al- comme lui.'],
      ['هَلْ تَتَكَلَّمُ الْعَرَبِيَّةَ؟|hal tatakallamou l-3arabiyya ?', 'Parles-tu arabe ?', 'هَلْ en tête transforme la phrase en question.'],
      ['أَذْهَبُ إِلَى الْمَدْرَسَةِ كُلَّ يَوْمٍ.|adh-habou ilâ l-madrasati koulla yawm', "Je vais à l'école chaque jour.", 'Le complément de temps se met souvent à la fin.'],
      ['كِتَابُ الطَّالِبِ جَدِيدٌ.|kitâbou T-Tâlibi jadîd', "Le livre de l'élève est neuf.", 'Annexion : « livre de l’élève ». Le premier nom ne prend pas al-.'],
      ['سَأَذْهَبُ إِلَى السُّوقِ غَدًا.|sa’adh-habou ilâ s-soûqi ghadan', 'J’irai au marché demain.', 'سَـ + présent = futur.']]
  };

  /* ---------- Les trois langues côte à côte ---------- */
  window.COMPARE = [
    ['Bonjour', 'Azul', 'Sa77itou', 'صحيتو', 'مَرْحَبًا', 'mar7aban', ''],
    ['Merci', 'Tanemmirt', 'Ya3tik essa77a', 'يعطيك الصحة', 'شُكْرًا', 'choukran', ''],
    ['Oui', 'Ih', 'Ih', 'إيه', 'نَعَمْ', 'na3am', ''],
    ['Non', 'Ala', 'La', 'لا', 'لَا', 'lâ', 'Le Souf et l’arabe littéraire partagent « la ».'],
    ['Comment vas-tu ?', 'Amek telliḍ ?', 'Wech7alek ?', 'وشحالك؟', 'كَيْفَ حَالُكَ؟', 'kayfa 7âlouka ?', 'wech7alek contient « 7al » (l’état), comme 7âlouka.'],
    ['eau', 'aman', 'ma', 'ما', 'مَاءٌ', 'mâ’', 'Même mot au Souf et en arabe littéraire.'],
    ['pain', 'aɣrum', 'khobz', 'خبز', 'خُبْزٌ', 'khoubz', ''],
    ['café', 'lqahwa', 'gahwa', 'قهوة', 'قَهْوَةٌ', 'qahwa', 'Le même mot dans les trois : le kabyle l’a pris avec l’article (l-), le Souf prononce le q « g ».'],
    ['thé', 'latay', 'tay', 'تاي', 'شَايٌ', 'châyy', ''],
    ['sel', 'lemleḥ', 'mel7', 'ملح', 'مِلْحٌ', 'mil7', 'Le kabyle l’a emprunté à l’arabe avec l’article.'],
    ['miel', 'tamemt', '3sel', 'عسل', 'عَسَلٌ', '3asal', ''],
    ['dattes', 'tiyni', 'tmar', 'تمر', 'تَمْرٌ', 'tamr', ''],
    ['maison', 'axxam', '7ouch', 'حوش', 'بَيْتٌ', 'bayt', ''],
    ['porte', 'tabburt', 'bab', 'باب', 'بَابٌ', 'bâb', ''],
    ['route', 'abrid', 'trig', 'طريق', 'طَرِيقٌ', 'Tarîq', 'trig = Tarîq, avec le q prononcé g.'],
    ['marché', 'ssuq', 'soug', 'سوق', 'سُوقٌ', 'soûq', 'Le même mot dans les trois.'],
    ['père', 'baba', 'baba', 'بابا', 'أَبٌ', 'ab', ''],
    ['mère', 'yemma', 'yemma', 'يما', 'أُمٌّ', 'oumm', 'yemma (kabyle et Souf) et oumm partagent le son « mm ».'],
    ['frère', 'gma', 'khouya', 'خويا', 'أَخٌ', 'akh', 'khouya = akh + -ya (mon).'],
    ['sœur', 'ultma', 'oukhti', 'أختي', 'أُخْتٌ', 'oukht', ''],
    ['famille', 'tawacult', 'el3ayla', 'العايلة', 'عَائِلَةٌ', '3â’ila', ''],
    ['oncle paternel', 'ɛemmi', '3ammi', 'عمي', 'عَمٌّ', '3amm', 'Le kabyle a emprunté ce mot à l’arabe.'],
    ['oncle maternel', 'xali', 'khali', 'خالي', 'خَالٌ', 'khâl', 'Même chose : mot arabe passé en kabyle.'],
    ['un', 'yiwen', 'wa7ed', 'واحد', 'وَاحِدٌ', 'wâ7id', ''],
    ['deux', 'sin', 'zouj', 'زوج', 'اِثْنَانِ', 'ithnâni', ''],
    ['trois', 'tlata', 'thlatha', 'ثلاثة', 'ثَلَاثَةٌ', 'thalâtha', 'Le kabyle compte avec les nombres arabes à partir de 3.'],
    ['cinq', 'xemsa', 'khamsa', 'خمسة', 'خَمْسَةٌ', 'khamsa', ''],
    ['dix', 'ɛecra', '3achra', 'عشرة', 'عَشَرَةٌ', '3achara', ''],
    ["aujourd'hui", 'ass-a', 'elyoum', 'اليوم', 'الْيَوْمَ', 'al-yawma', ''],
    ['demain', 'azekka', 'ghodwa', 'غدوة', 'غَدًا', 'ghadan', 'ghodwa et ghadan viennent de la même racine.'],
    ['hier', 'iḍelli', 'elbare7', 'البارح', 'أَمْسِ', 'amsi', ''],
    ['maintenant', 'tura', 'tawwa', 'تو', 'الْآنَ', 'al-âna', ''],
    ['nuit', 'iḍ', 'ellil', 'الليل', 'لَيْلٌ', 'layl', ''],
    ['tête', 'aqerru', 'ras', 'راس', 'رَأْسٌ', 'ra’s', ''],
    ['main', 'afus', 'yed', 'يد', 'يَدٌ', 'yad', ''],
    ['cœur', 'ul', 'galb', 'قلب', 'قَلْبٌ', 'qalb', 'galb = qalb avec le q du Souf.'],
    ['grand', 'ameqqran', 'kbir', 'كبير', 'كَبِيرٌ', 'kabîr', ''],
    ['petit', 'amecṭuḥ', 'sghir', 'صغير', 'صَغِيرٌ', 'Saghîr', ''],
    ['rouge', 'azeggaɣ', 'a7mar', 'أحمر', 'أَحْمَرُ', 'a7mar', ''],
    ['Où ?', 'anda ?', 'win ?', 'وين؟', 'أَيْنَ؟', 'ayna ?', ''],
    ['Combien ?', 'acḥal ?', 'gaddech ?', 'قداش؟', 'كَمْ؟', 'kam ?', 'Le kabyle acḥal vient de l’arabe.'],
    ['Je ne comprends pas.', 'Ur fhimeɣ ara.', 'Ma fhemtech.', 'ما فهمتش', 'لَا أَفْهَمُ.', 'lâ afhamou', 'Le verbe kabyle fhem vient de l’arabe fahima.'],
    ['Si Dieu le veut', 'Ma yebɣa Rebbi', 'Inchallah', 'إن شاء الله', 'إِنْ شَاءَ اللَّهُ', 'in châ’a llâh', '']
  ];
})();
