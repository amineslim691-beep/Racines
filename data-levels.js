/* Racines — niveaux 2 (Quotidien) et 3 (Conversation) */
(function () {
  const K = LANGS.kab, S = LANGS.souf, A = LANGS.msa;
  const L2 = (u) => Object.assign(u, { lvl: 2 }), L3 = (u) => Object.assign(u, { lvl: 3 });

  /* ======================= KABYLE ======================= */
  K.units.push(
    L2({ id: 'k2-ass', title: 'Ass-iw', sub: 'Raconter sa journée',
      tip: `<p>Pour raconter ce qui s'est passé, on utilise l'accompli : {{kkreɣ}} (je me suis levé), {{ruḥeɣ}} (je suis allé). Pour ce qui va arriver : {{ad}} + verbe, {{ad ruḥeɣ}} (j'irai).</p>`,
      items: [
        ['Kkreɣ zik.', 'Je me suis levé tôt.'], ['Sewweɣ lqahwa.', "J'ai préparé le café."], ['Ruḥeɣ ɣer uxeddim.', 'Je suis allé au travail.'],
        ['Xedmeɣ armi d tameddit.', "J'ai travaillé jusqu'au soir."], ['Uɣaleɣ-d ɣer uxxam.', 'Je suis rentré à la maison.'], ['Ččiɣ imensi.', "J'ai dîné."],
        ['Ad ṭṭseɣ zik ass-a.', 'Je dormirai tôt ce soir.'], ['Azekka ad ruḥeɣ ɣer ssuq.', "Demain, j'irai au marché."], ['Iḍelli ur xdimeɣ ara.', "Hier, je n'ai pas travaillé."],
        ['Acu txedmeḍ iḍelli ?', "Qu'as-tu fait hier ?"], ['imekli', 'le déjeuner'], ['imensi', 'le dîner'], ['zik', 'tôt ; autrefois']
      ] }),
    L2({ id: 'k2-abrid', title: 'Deg ubrid', sub: 'Se déplacer, demander son chemin',
      tip: `<p>{{ɣer}} = vers, à (direction) : {{ɣer Tizi Wezzu}}. {{s}} = avec, en (moyen) : {{s takeṛṛust}} (en voiture). « À pied » se dit {{ɣef uḍar}}.</p>`,
      items: [
        ['Anwa abrid ɣer Tizi Wezzu ?', 'Quelle est la route de Tizi Ouzou ?'], ['Kemmel srid.', 'Continue tout droit.'], ['Ẓẓi ɣer yeffus.', 'Tourne à droite.'],
        ['Ẓẓi ɣer zelmeḍ.', 'Tourne à gauche.'], ['Yebɛed ?', "C'est loin ?"], ['Yeqreb.', "C'est près."], ['takeṛṛust', 'voiture'], ['lkar', 'car, bus'],
        ['Ad nruḥ s takeṛṛust.', 'On ira en voiture.'], ['Ad nruḥ ɣef uḍar.', 'On ira à pied.'], ['Rǧu-yi da.', 'Attends-moi ici.'], ['syin', 'ensuite']
      ] }),
    L2({ id: 'k2-lhal', title: 'Lḥal', sub: 'Le temps qu’il fait',
      tip: `<p>Beaucoup de phrases sur le temps commencent par {{yella}} (il y a) ou par le verbe {{yekkat}} (« il frappe ») : {{yekkat ugeffur}}, il pleut.</p>`,
      items: [
        ['Yekkat wedfel.', 'Il neige.'], ['Yella waḍu.', 'Il y a du vent.'], ['Tella tafukt.', 'Il fait soleil.'], ['Yesmeḍ lḥal.', 'Il fait froid.'],
        ['asigna', 'nuage'], ['aḍu', 'vent'], ['Ass-a yeḥma lḥal aṭas.', "Aujourd'hui il fait très chaud."], ['Deg tegrest, yekkat wedfel ɣef Jerjer.', "En hiver, il neige sur le Djurdjura."]
      ] }),
    L2({ id: 'k2-lqecc', title: 'Llebsa', sub: 'Les vêtements',
      tip: `<p>{{els}} = s'habiller, mettre (un vêtement) : {{lseɣ}} (j'ai mis), {{ad lseɣ}} (je mettrai). La {{taqendurt taqbaylit}}, la robe kabyle, se porte aux fêtes.</p>`,
      items: [
        ['taqendurt', 'robe'], ['taqendurt taqbaylit', 'la robe kabyle'], ['abernus', 'burnous'], ['aserwal', 'pantalon'], ['tacacit', 'bonnet, chapeau'],
        ['isebbaḍen', 'chaussures'], ['Lseɣ abernus n jeddi.', "J'ai mis le burnous de mon grand-père."], ['Ad lseɣ taqendurt i tmeɣra.', 'Je mettrai la robe pour la fête.']
      ] }),
    L2({ id: 'k2-lmal', title: 'Lmal', sub: 'Les animaux',
      tip: `<p>Les animaux suivent la règle du féminin : {{aydi}} (chien) → {{taydit}} (chienne), {{ayaziḍ}} (coq) → {{tayaziḍt}} (poule).</p>`,
      items: [
        ['aydi', 'chien'], ['amcic', 'chat'], ['aɣyul', 'âne'], ['aserdun', 'mulet'], ['tafunast', 'vache'], ['ikerri', 'mouton'], ['taɣaṭ', 'chèvre'],
        ['ayaziḍ', 'coq'], ['tayaziḍt', 'poule'], ['Yesɛa baba tafunast.', 'Mon père a une vache.']
      ] }),
    L2({ id: 'k2-axeddim', title: 'Axeddim d leqraya', sub: 'Le travail et l’école',
      tip: `<p>Pour dire son métier : {{nekk d}} + métier, sans verbe être. {{Nekk d aselmad}} : je suis enseignant.</p>`,
      items: [
        ['axeddim', 'le travail'], ['aselmad', 'enseignant'], ['anelmad', 'élève'], ['aɣerbaz', 'école'], ['leqraya', 'les études'],
        ['Nekk d aselmad.', 'Je suis enseignant.'], ['Anda txeddmeḍ ?', 'Où travailles-tu ?'], ['Xeddmeɣ di Fransa.', 'Je travaille en France.']
      ] }),
    L2({ id: 'k2-tiliɣri', title: 'Tiliɣri', sub: 'Au téléphone',
      tip: `<p>{{ssiwel}} = appeler : {{siwel-iyi}} (appelle-moi), {{ad k-ssiwleɣ}} (je t'appellerai, à un homme), {{ad kem-ssiwleɣ}} (à une femme).</p>`,
      items: [
        ['tiliɣri', 'téléphone'], ['Siwel-iyi.', 'Appelle-moi.'], ['Ad k-ssiwleɣ azekka.', "Je t'appellerai demain."], ['Ur k-sliɣ ara.', 'Je ne t’entends pas.'],
        ['Tura tesliḍ-iyi ?', "Tu m'entends maintenant ?"], ['Ih, tura sliɣ-k.', "Oui, maintenant je t'entends."]
      ] }),
    L3({ id: 'k3-tikti', title: 'Tikti', sub: 'Donner son avis',
      tip: `<p>{{ɣileɣ}} = je pense, je crois. {{Tesɛiḍ lḥeqq}} = tu as raison. Pour nuancer : {{ahat}}, peut-être.</p>`,
      items: [
        ['Nekk ɣileɣ yelha.', 'Moi, je pense que c’est bien.'], ['Tesɛiḍ lḥeqq.', 'Tu as raison.'], ['Ur qbileɣ ara.', "Je ne suis pas d'accord."],
        ['Ahat.', 'Peut-être.'], ['S tidet ?', 'Vraiment ?'], ['Taqbaylit tewɛer ?', 'Le kabyle, c’est difficile ?'], ['Ala, ur tewɛir ara.', 'Non, ce n’est pas difficile.']
      ] }),
    L3({ id: 'k3-zik', title: 'Zik-nni', sub: 'Raconter un souvenir',
      tip: `<p>Pour une habitude dans le passé, on utilise l'inaccompli : {{ttruḥuɣ}} (j'allais, d'habitude). {{Mi lliɣ d amecṭuḥ}} : quand j'étais petit.</p><p>Les contes kabyles s'ouvrent souvent par {{Macahu !}}</p>`,
      items: [
        ['Mi lliɣ d amecṭuḥ…', 'Quand j’étais petit…'], ['Mi lliɣ d amecṭuḥ, ttruḥuɣ ɣer tala.', 'Quand j’étais petit, j’allais à la fontaine.'],
        ['Zik, ulac tiliɣri.', 'Autrefois, il n’y avait pas de téléphone.'], ['Yiwen wass…', 'Un jour…'], ['tamacahut', 'conte'], ['timucuha', 'contes'],
        ['Macahu !', 'Formule d’ouverture des contes'], ['Seg wass-nni…', 'Depuis ce jour-là…']
      ] }),
    L3({ id: 'k3-inzan', title: 'Inzan', sub: 'Proverbes kabyles',
      tip: `<p>Les {{inzan}} (proverbes) ponctuent la conversation des anciens. En placer un au bon moment fait toujours sourire.</p>`,
      items: [
        ['Win yebɣan tament, ad yeṣber i tuqqsin n tzizwa.', 'Qui veut le miel supporte les piqûres d’abeilles.'],
        ['Ulac abbu mebla times.', 'Pas de fumée sans feu.'], ['Afus deg ufus.', 'Main dans la main (ensemble, on y arrive).'],
        ['Ayen yuran, ad yeḍru.', 'Ce qui est écrit arrivera.'], ['inzan', 'proverbes'], ['anza', 'proverbe']
      ] })
  );
  K.stories.push(
    { id: 'k2s', lvl: 2, title: 'Ass n Lyes', sub: 'La journée de Lyes', lines: [
      ['Ass-a, Lyes yekker zik.', "Aujourd'hui, Lyes s'est levé tôt."], ['Yeswa lqahwa, yečča aɣrum.', 'Il a bu le café, il a mangé du pain.'],
      ['Syin, yeddem takeṛṛust, yeruḥ ɣer uxeddim.', 'Ensuite, il a pris la voiture et il est allé au travail.'], ['Yexdem armi d tameddit.', "Il a travaillé jusqu'au soir."],
      ['Mi d-yuɣal ɣer uxxam, yessawel i yemma-s.', 'Quand il est rentré à la maison, il a appelé sa mère.'], ['Yenna-yas : « Azekka ad d-aseɣ ɣer taddart. »', 'Il lui a dit : « Demain, je viendrai au village. »']],
      qs: [['Quand Lyes s’est-il levé ?', ['Tard', 'Tôt', 'À midi'], 1], ['Comment va-t-il au travail ?', ['En voiture', 'À pied', 'En bus'], 0],
        ['Qui appelle-t-il le soir ?', ['Son père', 'Son frère', 'Sa mère'], 2], ['Que fera-t-il demain ?', ['Il viendra au village', 'Il travaillera', 'Il dormira'], 0]] },
    { id: 'k3s', lvl: 3, title: 'Aqcic d weɣyul', sub: 'Le garçon et l’âne (conte)', lines: [
      ['Macahu ! Yiwen wass, yella yiwen weqcic.', 'Il était une fois un garçon.'], ['Yezdeɣ di taddart ɣef udrar.', 'Il habitait un village sur la montagne.'],
      ['Yal ass, yettruḥ ɣer tala s weɣyul-is.', 'Chaque jour, il allait à la fontaine avec son âne.'], ['Yiwen wass, aɣyul ur yebɣi ara ad yeddu.', "Un jour, l'âne ne voulait plus avancer."],
      ['Aqcic yenna-yas : « Ma tedduḍ, ad ak-d-fkeɣ tazart. »', 'Le garçon lui a dit : « Si tu avances, je te donnerai des figues. »'], ['Aɣyul yedda, yewweḍ ɣer tala.', 'L’âne a avancé et il est arrivé à la fontaine.'],
      ['Seg wass-nni, aqcic yettawi yal tikkelt tazart.', 'Depuis ce jour-là, le garçon emporte toujours des figues.']],
      qs: [['Où habitait le garçon ?', ['Dans un village sur la montagne', 'En ville', 'Près de la mer'], 0], ['Où allait-il chaque jour ?', ['Au marché', 'À la fontaine', 'À l’école'], 1],
        ['Que promet-il à l’âne ?', ['De l’eau', 'Du pain', 'Des figues'], 2], ['Qu’emporte-t-il depuis ?', ['Des figues', 'Un bâton', 'Du pain'], 0]] }
  );
  K.dialogues.push(
    { id: 'k2d1', lvl: 2, title: 'Abrid ɣer Tizi', sub: 'Demander son chemin', lines: [
      { me: [['Semmeḥ-iyi, anwa abrid ɣer Tizi Wezzu ?', 'Pardon, quelle est la route de Tizi Ouzou ?', 1], ['Ččiɣ imensi.', "J'ai dîné."], ['Yekkat wedfel.', 'Il neige.']] },
      { b: 'Kemmel srid, syin ẓẓi ɣer yeffus.', f: 'Continue tout droit, puis tourne à droite.' },
      { me: [['Yebɛed ?', "C'est loin ?", 1], ['Siwel-iyi.', 'Appelle-moi.'], ['Lseɣ abernus.', "J'ai mis le burnous."]] },
      { b: 'Ala, yeqreb aṭas.', f: "Non, c'est tout près." },
      { me: [['Tanemmirt aṭas !', 'Merci beaucoup !', 1], ['Ur qbileɣ ara.', "Je ne suis pas d'accord."], ['Ad nruḥ ɣef uḍar.', 'On ira à pied.']] },
      { b: 'Ulac aɣilif. Abrid ameggaz !', f: 'De rien. Bonne route !' }
    ] },
    { id: 'k2d2', lvl: 2, title: 'Deg tiliɣri', sub: 'Un appel de gma', lines: [
      { b: 'Allo, azul ! Amek telliḍ ?', f: 'Allô, salut ! Comment vas-tu ?' },
      { me: [['Labas ! Ur k-sliɣ ara mliḥ.', "Ça va ! Je ne t'entends pas bien.", 1], ['Kemmel srid.', 'Continue tout droit.'], ['Yesɛa baba tafunast.', 'Mon père a une vache.']] },
      { b: 'Tura tesliḍ-iyi ?', f: "Tu m'entends maintenant ?" },
      { me: [['Ih, tura sliɣ-k.', "Oui, maintenant je t'entends.", 1], ['Ẓẓi ɣer zelmeḍ.', 'Tourne à gauche.'], ['Ahat.', 'Peut-être.']] },
      { b: 'Ad nemlil azekka ?', f: 'On se voit demain ?' },
      { me: [['Ih, ad k-ssiwleɣ taṣebḥit.', "Oui, je t'appellerai le matin.", 1], ['Ččiɣ imensi.', "J'ai dîné."], ['Ur k-sliɣ ara.', "Je ne t'entends pas."]] }
    ] },
    { id: 'k3d1', lvl: 3, title: 'Taqbaylit tewɛer ?', sub: 'Donner son avis', lines: [
      { b: 'Acu tɣileḍ, taqbaylit tewɛer ?', f: 'Qu’en penses-tu, le kabyle est difficile ?' },
      { me: [['Ala, nekk ɣileɣ telha aṭas !', 'Non, moi je pense qu’elle est très belle !', 1], ['Rǧu-yi da.', 'Attends-moi ici.'], ['Yekkat ugeffur.', 'Il pleut.']] },
      { b: 'S tidet ?', f: 'Vraiment ?' },
      { me: [['Ih, s tidet. Bɣiɣ ad hedreɣ akked tawacult-iw.', 'Oui, vraiment. Je veux parler avec ma famille.', 1], ['Ur k-sliɣ ara.', "Je ne t'entends pas."], ['Ad nruḥ s takeṛṛust.', 'On ira en voiture.']] },
      { b: 'Tesɛiḍ lḥeqq ! Afus deg ufus !', f: 'Tu as raison ! Main dans la main !' },
      { me: [['Tanemmirt, ayen yuran ad yeḍru !', 'Merci, ce qui est écrit arrivera !', 1], ['Ẓẓi ɣer yeffus.', 'Tourne à droite.'], ['Iḍelli ur xdimeɣ ara.', "Hier je n'ai pas travaillé."]] }
    ] }
  );

  /* ======================= SOUF ======================= */
  S.units.push(
    L2({ id: 's2-nhar', title: 'Nhari', sub: 'Raconter sa journée',
      tip: `<p>Au passé, « je » se termine en {{-t}} : {{nodt}} (je me suis levé), {{mchit}} (je suis allé), {{khdemt}} (j'ai travaillé). Pour le futur, le présent suffit souvent : {{ghodwa nemchi}}, demain j'irai.</p>`,
      items: [
        ['Nodt bekri.', 'نضت بكري', 'Je me suis levé tôt.'], ['Chrobt gahwa.', 'شربت قهوة', "J'ai bu un café."], ['Mchit l-khedma.', 'مشيت للخدمة', 'Je suis allé au travail.'],
        ['Khdemt 7atta l3chiya.', 'خدمت حتى العشية', "J'ai travaillé jusqu'à l'après-midi."], ['Rawa7t l-el7ouch.', 'روحت للحوش', 'Je suis rentré à la maison.'], ['T3achit.', 'تعشيت', "J'ai dîné."],
        ['Ghodwa nemchi l-soug.', 'غدوة نمشي للسوق', "Demain, j'irai au marché."], ['Elbare7 ma khdemtech.', 'البارح ما خدمتش', "Hier, je n'ai pas travaillé."], ['Wech 3melt elbare7 ?', 'وش عملت البارح؟', "Qu'as-tu fait hier ?"],
        ['el-ftour', 'الفطور', 'le petit-déjeuner'], ['el-ghda', 'الغدا', 'le déjeuner'], ['el-3cha', 'العشا', 'le dîner'], ['bekri', 'بكري', 'tôt ; autrefois']
      ] }),
    L2({ id: 's2-trig', title: 'Fi trig', sub: 'Se déplacer, demander son chemin',
      tip: `<p>{{l-}} = vers, à : {{l-soug}} (au marché). {{bel-}} = en, avec : {{bel-karhba}} (en voiture). Au Souf, la voiture se dit {{karhba}}, comme en Tunisie.</p>`,
      items: [
        ['Win trig el-Wad ?', 'وين طريق الوادي؟', 'Où est la route d’El Oued ?'], ['Rou7 toul.', 'روح طول', 'Va tout droit.'], ['Dour 3la limin.', 'دور على اليمين', 'Tourne à droite.'],
        ['Dour 3la lisar.', 'دور على اليسار', 'Tourne à gauche.'], ['B3id ?', 'بعيد؟', "C'est loin ?"], ['Grib.', 'قريب', "C'est près."], ['karhba', 'كرهبة', 'voiture'], ['el-kar', 'الكار', 'le car, le bus'],
        ['Nemchou bel-karhba.', 'نمشو بالكرهبة', 'On y va en voiture.'], ['Nemchou 3la rjelina.', 'نمشو على رجلينا', 'On y va à pied.'], ['Stennani hna.', 'استناني هنا', 'Attends-moi ici.']
      ] }),
    L2({ id: 's2-jaw', title: 'El-jaw', sub: 'Le temps et les saisons',
      tip: `<p>Au Souf, on parle beaucoup de la chaleur ({{el7amou}}) et du vent de sable, l'{{3ajaj}}. {{Kayen}} = il y a.</p>`,
      items: [
        ['Kayen er-ri7.', 'كاين الريح', 'Il y a du vent.'], ['Kayen el-3ajaj.', 'كاين العجاج', 'Il y a une tempête de sable.'], ['Rah tsob ennou.', 'راه تصب النو', 'Il pleut.'],
        ['essif', 'الصيف', 'l’été'], ['ech-chta', 'الشتا', 'l’hiver'], ['errbi3', 'الربيع', 'le printemps'], ['el-khrif', 'الخريف', 'l’automne'],
        ['Fi essif, el7amou yaser.', 'في الصيف، الحمو ياسر', 'En été, il fait très chaud.']
      ] }),
    L2({ id: 's2-lbes', title: 'El-lbes', sub: 'Les vêtements',
      tip: `<p>{{lbest}} = j'ai mis (un vêtement). Le {{chech}}, long tissu enroulé sur la tête, protège du soleil et du sable.</p>`,
      items: [
        ['jebba', 'جبة', 'robe, tunique traditionnelle'], ['bernous', 'برنوس', 'burnous'], ['chech', 'شاش', 'chèche (turban)'], ['serwal', 'سروال', 'pantalon'],
        ['sabbat', 'صباط', 'chaussures'], ['7ouli', 'حولي', 'voile traditionnel des femmes'], ['Lbest el-bernous mta3 jeddi.', 'لبست البرنوس متاع جدي', "J'ai mis le burnous de mon grand-père."]
      ] }),
    L2({ id: 's2-hayawan', title: 'El-7ayawanat', sub: 'Les animaux',
      tip: `<p>Le chameau ({{jmel}}) et la chamelle ({{naga}}, avec le q prononcé g) restent les animaux emblématiques du Souf.</p>`,
      items: [
        ['jmel', 'جمل', 'chameau'], ['naga', 'ناقة', 'chamelle'], ['m3za', 'معزة', 'chèvre'], ['kebch', 'كبش', 'bélier, mouton'], ['djaja', 'دجاجة', 'poule'],
        ['kelb', 'كلب', 'chien'], ['gattous', 'قطوس', 'chat'], ['7mar', 'حمار', 'âne'], ['3and jeddi jmel.', 'عند جدي جمل', 'Mon grand-père a un chameau.']
      ] }),
    L2({ id: 's2-khedma', title: 'El-khedma w el-giraya', sub: 'Le travail et l’école',
      tip: `<p>Pour dire son métier, pas de verbe : {{Naya oustad}}, je suis enseignant. {{Giraya}} (les études) vient de « qra », lire, avec le q prononcé g.</p>`,
      items: [
        ['el-khedma', 'الخدمة', 'le travail'], ['oustad', 'أستاذ', 'enseignant'], ['tilmidh', 'تلميذ', 'élève'], ['el-madrsa', 'المدرسة', 'l’école'], ['el-giraya', 'القراية', 'les études'],
        ['Naya oustad.', 'نايا أستاذ', 'Je suis enseignant.'], ['Win tekhdem ?', 'وين تخدم؟', 'Où travailles-tu ?'], ['Nekhdem fi Fransa.', 'نخدم في فرنسا', 'Je travaille en France.']
      ] }),
    L2({ id: 's2-tel', title: 'Ettilifoun', sub: 'Au téléphone',
      tip: `<p>{{3ayet}} = appeler : {{3ayetli}} (appelle-moi). {{Nkallmek}} = je te parle / je t'appelle.</p>`,
      items: [
        ['ettilifoun', 'التيليفون', 'le téléphone'], ['3ayetli.', 'عيطلي', 'Appelle-moi.'], ['Nkallmek ghodwa.', 'نكلمك غدوة', "Je t'appelle demain."],
        ['Ma nesm3ekch.', 'ما نسمعكش', "Je ne t'entends pas."], ['Tawwa tesm3ni ?', 'تو تسمعني؟', "Tu m'entends maintenant ?"], ['Ih, tawwa nesm3ek.', 'إيه، تو نسمعك', "Oui, maintenant je t'entends."]
      ] }),
    L3({ id: 's3-ray', title: 'Er-ray', sub: 'Donner son avis',
      tip: `<p>{{Nchouf belli…}} = je pense que… (litt. « je vois que »). {{3andek el-7ag}} = tu as raison, avec le q de « 7aq » prononcé g.</p>`,
      items: [
        ['Nchouf belli mli7.', 'نشوف بلي مليح', 'Je pense que c’est bien.'], ['3andek el-7ag.', 'عندك الحق', 'Tu as raison.'], ['Ma nwafgech.', 'ما نوافقش', "Je ne suis pas d'accord."],
        ['Yemken.', 'يمكن', 'Peut-être.'], ['Essoufiya s3iba ?', 'السوفية صعيبة؟', 'Le parler du Souf, c’est difficile ?'], ['La, mahich s3iba.', 'لا، ماهيش صعيبة', 'Non, ce n’est pas difficile.']
      ] }),
    L3({ id: 's3-zman', title: 'Bekri', sub: 'Raconter un souvenir',
      tip: `<p>{{Ki kont…}} = quand j'étais… Pour une habitude passée : {{kont}} + présent, {{kont nel3ab}} (je jouais). Les histoires commencent par {{Kan ya ma kan}}.</p>`,
      items: [
        ['Ki kont sghir…', 'كي كنت صغير…', 'Quand j’étais petit…'], ['Ki kont sghir, kont nel3ab fi remla.', 'كي كنت صغير، كنت نلعب في الرملة', 'Quand j’étais petit, je jouais dans le sable.'],
        ['Bekri, ma kanech tilifoun.', 'بكري، ما كانش تيليفون', 'Autrefois, il n’y avait pas de téléphone.'], ['Jeddi kan y7ki-lna 7kayat.', 'جدي كان يحكيلنا حكايات', 'Mon grand-père nous racontait des histoires.'],
        ['7kaya', 'حكاية', 'histoire, conte'], ['Kan ya ma kan…', 'كان يا ما كان…', 'Il était une fois…'], ['bessa7', 'بصح', 'mais']
      ] }),
    L3({ id: 's3-mthal', title: 'Lemthal', sub: 'Proverbes',
      tip: `<p>Ces proverbes se disent dans tout le Maghreb ; au Souf, on les prononce avec le g à la place du q.</p>`,
      items: [
        ['Elli fat mat.', 'اللي فات مات', 'Ce qui est passé est mort (tournons la page).'], ['Koul 3otla fiha khir.', 'كل عطلة فيها خير', 'Chaque retard a du bon.'],
        ['Es-sbar mefta7 el-faraj.', 'الصبر مفتاح الفرج', 'La patience est la clé du soulagement.'], ['Elli ma y3refek ykhassrek.', 'اللي ما يعرفك يخسرك', 'Qui ne te connaît pas te sous-estime.'],
        ['Elli 7ab yakel el-3sel ysber l-garss en-n7al.', 'اللي حب ياكل العسل يصبر لقرص النحل', 'Qui veut le miel supporte la piqûre des abeilles.']
      ] })
  );
  S.stories.push(
    { id: 's2s', lvl: 2, title: 'Nhar fil-Wad', sub: 'Une journée à El Oued', lines: [
      ['Nodt bekri w chrobt gahwa.', 'نضت بكري و شربت قهوة', "Je me suis levé tôt et j'ai bu un café."], ['Mchit l-soug m3a khouya.', 'مشيت للسوق مع خويا', 'Je suis allé au marché avec mon frère.'],
      ['Chrina tmar w khobz el-mella.', 'شرينا تمر و خبز الملة', 'Nous avons acheté des dattes et du pain cuit dans le sable.'], ['El7amou kan yaser.', 'الحمو كان ياسر', 'Il faisait très chaud.'],
      ['Rawa7na l-el7ouch w rgedna chwiya.', 'روحنا للحوش و رقدنا شوية', 'Nous sommes rentrés et nous avons fait une petite sieste.'], ['Fil-3chiya, mchina l-el-ghout.', 'في العشية، مشينا للغوط', "L'après-midi, nous sommes allés au ghout."]],
      qs: [['Avec qui va-t-il au marché ?', ['Son père', 'Son frère', 'Son cousin'], 1], ['Qu’achètent-ils ?', ['Des dattes et du pain', 'Du thé et du sucre', 'De la viande'], 0],
        ['Quel temps fait-il ?', ['Froid', 'Il pleut', 'Très chaud'], 2], ['Où vont-ils l’après-midi ?', ['Au ghout', 'Au travail', 'À l’école'], 0]] },
    { id: 's3s', lvl: 3, title: 'Ki kont sghir', sub: 'Souvenirs d’enfance', lines: [
      ['Ki kont sghir, kont nesken m3a jeddi.', 'كي كنت صغير، كنت نسكن مع جدي', "Quand j'étais petit, j'habitais avec mon grand-père."], ['Kol 3chiya, kona nel3bou fi remla.', 'كل عشية، كنا نلعبو في الرملة', 'Chaque après-midi, nous jouions dans le sable.'],
      ['Fil-lil, jeddi kan y7ki-lna 7kayat.', 'في الليل، جدي كان يحكيلنا حكايات', 'La nuit, mon grand-père nous racontait des histoires.'], ['Kan ygoul : « Kan ya ma kan… »', 'كان يقول: «كان يا ما كان…»', 'Il disait : « Il était une fois… »'],
      ['Bekri ma kanech tilifoun, bessa7 kanet el-fer7a.', 'بكري ما كانش تيليفون، بصح كانت الفرحة', 'Autrefois il n’y avait pas de téléphone, mais il y avait la joie.'], ['Tawwa jeddi kbir, w naya nchoufou fi kol 3otla.', 'تو جدي كبير، و نايا نشوفو في كل عطلة', 'Maintenant mon grand-père est âgé, et je le vois à chaque vacances.']],
      qs: [['Avec qui habitait-il ?', ['Son grand-père', 'Son oncle', 'Son frère'], 0], ['Où jouaient-ils ?', ['Dans le jardin', 'Dans le sable', 'Dans la rue'], 1],
        ['Que faisait le grand-père la nuit ?', ['Il dormait tôt', 'Il travaillait', 'Il racontait des histoires'], 2], ['Quand le voit-il maintenant ?', ['À chaque vacances', 'Chaque jour', 'Jamais'], 0]] }
  );
  S.dialogues.push(
    { id: 's2d1', lvl: 2, title: 'Win trig el-Wad ?', sub: 'Demander son chemin', lines: [
      { me: [['Smahli, win trig el-Wad ?', 'سامحلي، وين طريق الوادي؟', 'Pardon, où est la route d’El Oued ?', 1], ['T3achit.', 'تعشيت', "J'ai dîné."], ['Kayen er-ri7.', 'كاين الريح', 'Il y a du vent.']] },
      { b: 'Rou7 toul, w ba3d dour 3la limin.', ar: 'روح طول، و بعد دور على اليمين', f: 'Va tout droit, puis tourne à droite.' },
      { me: [['B3id ?', 'بعيد؟', "C'est loin ?", 1], ['3ayetli.', 'عيطلي', 'Appelle-moi.'], ['Lbest el-bernous.', 'لبست البرنوس', "J'ai mis le burnous."]] },
      { b: 'La, grib yaser.', ar: 'لا، قريب ياسر', f: "Non, c'est tout près." },
      { me: [['Ya3tik essa77a !', 'يعطيك الصحة', 'Merci !', 1], ['Ma nwafgech.', 'ما نوافقش', "Je ne suis pas d'accord."], ['Nemchou 3la rjelina.', 'نمشو على رجلينا', 'On y va à pied.']] }
    ] },
    { id: 's2d2', lvl: 2, title: 'Ettilifoun', sub: 'Un appel du Souf', lines: [
      { b: 'Allo, sa77itou ! Wech7alek ?', ar: 'ألو، صحيتو! وشحالك؟', f: 'Allô, salut ! Comment vas-tu ?' },
      { me: [['Labas ! Ma nesm3ekch mli7.', 'لاباس! ما نسمعكش مليح', "Ça va ! Je ne t'entends pas bien.", 1], ['Rou7 toul.', 'روح طول', 'Va tout droit.'], ['3and jeddi jmel.', 'عند جدي جمل', 'Mon grand-père a un chameau.']] },
      { b: 'Tawwa tesm3ni ?', ar: 'تو تسمعني؟', f: "Tu m'entends maintenant ?" },
      { me: [['Ih, tawwa nesm3ek.', 'إيه، تو نسمعك', "Oui, maintenant je t'entends.", 1], ['Dour 3la lisar.', 'دور على اليسار', 'Tourne à gauche.'], ['Yemken.', 'يمكن', 'Peut-être.']] },
      { b: 'Wagtech tji l-Souf ?', ar: 'وقتاش تجي للسوف؟', f: 'Quand viens-tu au Souf ?' },
      { me: [['Fi essif, inchallah.', 'في الصيف، إن شاء الله', "En été, si Dieu le veut.", 1], ['T3achit.', 'تعشيت', "J'ai dîné."], ['Ma nesm3ekch.', 'ما نسمعكش', "Je ne t'entends pas."]] }
    ] },
    { id: 's3d1', lvl: 3, title: 'Essoufiya s3iba ?', sub: 'Donner son avis', lines: [
      { b: 'Wech tchouf, essoufiya s3iba ?', ar: 'وش تشوف، السوفية صعيبة؟', f: 'Qu’en penses-tu, le parler du Souf est difficile ?' },
      { me: [['La, nchouf belli mli7a yaser !', 'لا، نشوف بلي مليحة ياسر', 'Non, je pense qu’il est très beau !', 1], ['Stennani hna.', 'استناني هنا', 'Attends-moi ici.'], ['Rah tsob ennou.', 'راه تصب النو', 'Il pleut.']] },
      { b: 'Bel7ag ?', ar: 'بالحق؟', f: 'Vraiment ?' },
      { me: [['Ih, bel7ag. Nechti nahder m3a el3ayla.', 'إيه، بالحق. نشتي نهدر مع العايلة', 'Oui, vraiment. Je veux parler avec la famille.', 1], ['Ma nesm3ekch.', 'ما نسمعكش', "Je ne t'entends pas."], ['Nemchou bel-karhba.', 'نمشو بالكرهبة', 'On y va en voiture.']] },
      { b: '3andek el-7ag ! Es-sbar mefta7 el-faraj.', ar: 'عندك الحق! الصبر مفتاح الفرج', f: 'Tu as raison ! La patience est la clé du soulagement.' },
      { me: [['Ya3tik essa77a, inchallah !', 'يعطيك الصحة، إن شاء الله', 'Merci, si Dieu le veut !', 1], ['Dour 3la limin.', 'دور على اليمين', 'Tourne à droite.'], ['Elbare7 ma khdemtech.', 'البارح ما خدمتش', "Hier je n'ai pas travaillé."]] }
    ] }
  );

  /* ======================= ARABE LITTÉRAIRE ======================= */
  A.units.push(
    L2({ id: 'a2-yawm', title: 'Ma journée', sub: 'Yawmî',
      tip: `<p>Au présent, « je » commence par <span class="ar">أَ</span> : <span class="ar">أَشْرَبُ</span> (je bois). Au passé, il se termine par <span class="ar">ـْتُ</span> : <span class="ar">ذَهَبْتُ</span> (je suis allé). Le futur ajoute <span class="ar">سَـ</span> : <span class="ar">سَأُسَافِرُ</span> (je voyagerai).</p>`,
      items: [
        ['أَسْتَيْقِظُ مُبَكِّرًا.', 'astayqiZou moubakkiran', 'Je me réveille tôt.'], ['أَشْرَبُ الْقَهْوَةَ.', 'achrabou l-qahwa', 'Je bois le café.'], ['أَذْهَبُ إِلَى الْعَمَلِ.', 'adh-habou ilâ l-3amal', 'Je vais au travail.'],
        ['أَعْمَلُ حَتَّى الْمَسَاءِ.', 'a3malou 7attâ l-masâ’', "Je travaille jusqu'au soir."], ['أَرْجِعُ إِلَى الْبَيْتِ.', 'arji3ou ilâ l-bayt', 'Je rentre à la maison.'], ['أَتَنَاوَلُ الْعَشَاءَ.', 'atanâwalou l-3achâ’', 'Je dîne.'],
        ['مَاذَا فَعَلْتَ أَمْسِ؟', 'mâdhâ fa3alta amsi ?', "Qu'as-tu fait hier ?"], ['ذَهَبْتُ إِلَى السُّوقِ أَمْسِ.', 'dhahabtou ilâ s-soûqi amsi', 'Je suis allé au marché hier.'], ['سَأُسَافِرُ غَدًا.', 'sa’ousâfirou ghadan', 'Je voyagerai demain.'],
        ['الْفُطُورُ', 'al-fouToûr', 'le petit-déjeuner'], ['الْغَدَاءُ', 'al-ghadâ’', 'le déjeuner'], ['الْعَشَاءُ', 'al-3achâ’', 'le dîner']
      ] }),
    L2({ id: 'a2-safar', title: 'Voyager', sub: 'As-safar',
      tip: `<p><span class="ar">عَلَى الْيَمِينِ</span> = à droite, <span class="ar">عَلَى الْيَسَارِ</span> = à gauche. <span class="ar">بِـ</span> + moyen de transport : <span class="ar">بِالطَّائِرَةِ</span> (en avion).</p>`,
      items: [
        ['سَيَّارَةٌ', 'sayyâra', 'voiture'], ['حَافِلَةٌ', '7âfila', 'bus'], ['قِطَارٌ', 'qiTâr', 'train'], ['طَائِرَةٌ', 'Tâ’ira', 'avion'], ['مَطَارٌ', 'maTâr', 'aéroport'],
        ['تَذْكِرَةٌ', 'tadhkira', 'billet'], ['فُنْدُقٌ', 'foundouq', 'hôtel'], ['اِذْهَبْ مُسْتَقِيمًا.', 'idh-hab moustaqîman', 'Va tout droit.'], ['عَلَى الْيَمِينِ', '3alâ l-yamîn', 'à droite'],
        ['عَلَى الْيَسَارِ', '3alâ l-yasâr', 'à gauche'], ['أُرِيدُ تَذْكِرَةً إِلَى الْجَزَائِرِ.', 'ourîdou tadhkiratan ilâ l-jazâ’ir', 'Je veux un billet pour Alger.']
      ] }),
    L2({ id: 'a2-taqs', title: 'Le temps', sub: 'AT-Taqs',
      tip: `<p><span class="ar">الْجَوُّ</span> + adjectif décrit le temps : <span class="ar">الْجَوُّ بَارِدٌ</span> (il fait froid). Les saisons prennent toutes l'article <span class="ar">الْ</span>.</p>`,
      items: [
        ['الطَّقْسُ', 'aT-Taqs', 'le temps (météo)'], ['شَمْسٌ', 'chams', 'soleil'], ['مَطَرٌ', 'maTar', 'pluie'], ['رِيحٌ', 'rî7', 'vent'], ['ثَلْجٌ', 'thalj', 'neige'], ['سَحَابٌ', 'sa7âb', 'nuages'],
        ['الصَّيْفُ', 'aS-Sayf', 'l’été'], ['الشِّتَاءُ', 'ach-chitâ’', 'l’hiver'], ['الرَّبِيعُ', 'ar-rabî3', 'le printemps'], ['الْخَرِيفُ', 'al-kharîf', 'l’automne'],
        ['الْجَوُّ بَارِدٌ الْيَوْمَ.', 'al-jawwou bâridun l-yawm', "Il fait froid aujourd'hui."]
      ] }),
    L2({ id: 'a2-malabis', title: 'Les vêtements', sub: 'Al-malâbis',
      tip: `<p><span class="ar">لِأَنَّ</span> = parce que. <span class="ar">أَلْبَسُ مِعْطَفًا لِأَنَّ الْجَوَّ بَارِدٌ</span> : je mets un manteau parce qu'il fait froid.</p>`,
      items: [
        ['قَمِيصٌ', 'qamîS', 'chemise'], ['سِرْوَالٌ', 'sirwâl', 'pantalon'], ['فُسْتَانٌ', 'foustân', 'robe'], ['حِذَاءٌ', '7idhâ’', 'chaussure'], ['مِعْطَفٌ', 'mi3Taf', 'manteau'],
        ['قُبَّعَةٌ', 'qoubba3a', 'chapeau'], ['أَلْبَسُ مِعْطَفًا لِأَنَّ الْجَوَّ بَارِدٌ.', 'albasou mi3Tafan li’anna l-jawwa bârid', 'Je mets un manteau parce qu’il fait froid.']
      ] }),
    L2({ id: 'a2-hayawan', title: 'Les animaux', sub: 'Al-7ayawânât',
      tip: `<p>Le féminin des animaux se fait aussi avec <span class="ar">ـة</span> : <span class="ar">قِطٌّ</span> (chat) → <span class="ar">قِطَّةٌ</span> (chatte).</p>`,
      items: [
        ['جَمَلٌ', 'jamal', 'chameau'], ['حِصَانٌ', '7iSân', 'cheval'], ['كَلْبٌ', 'kalb', 'chien'], ['قِطٌّ', 'qiTT', 'chat'], ['بَقَرَةٌ', 'baqara', 'vache'],
        ['خَرُوفٌ', 'kharoûf', 'mouton'], ['دَجَاجَةٌ', 'dajâja', 'poule'], ['طَائِرٌ', 'Tâ’ir', 'oiseau'], ['سَمَكٌ', 'samak', 'poisson'], ['أَسَدٌ', 'asad', 'lion']
      ] }),
    L2({ id: 'a2-amal', title: 'Travail et études', sub: 'Al-3amal wad-dirâsa',
      tip: `<p><span class="ar">أَعْمَلُ</span> (je travaille) et <span class="ar">أَدْرُسُ</span> (j'étudie) suivent le même modèle que <span class="ar">أَكْتُبُ</span>.</p>`,
      items: [
        ['أَيْنَ تَعْمَلُ؟', 'ayna ta3malou ?', 'Où travailles-tu ?'], ['أَعْمَلُ فِي مَدْرَسَةٍ.', 'a3malou fî madrasa', 'Je travaille dans une école.'], ['أَدْرُسُ الْعَرَبِيَّةَ.', 'adrousou l-3arabiyya', "J'étudie l'arabe."],
        ['جَامِعَةٌ', 'jâmi3a', 'université'], ['دَرْسٌ', 'dars', 'leçon'], ['اِمْتِحَانٌ', 'imti7ân', 'examen'], ['وَاجِبٌ', 'wâjib', 'devoir'], ['زَمِيلٌ', 'zamîl', 'collègue']
      ] }),
    L2({ id: 'a2-hatif', title: 'Au téléphone', sub: 'Al-hâtif',
      tip: `<p><span class="ar">اِتَّصَلَ بِـ</span> = appeler quelqu'un : <span class="ar">اِتَّصِلْ بِي</span> (appelle-moi), <span class="ar">سَأَتَّصِلُ بِكَ</span> (je t'appellerai).</p>`,
      items: [
        ['هَاتِفٌ', 'hâtif', 'téléphone'], ['رَقْمٌ', 'raqm', 'numéro'], ['رِسَالَةٌ', 'risâla', 'message, lettre'], ['اِتَّصِلْ بِي.', 'ittaSil bî', 'Appelle-moi.'],
        ['سَأَتَّصِلُ بِكَ غَدًا.', 'sa’attaSilou bika ghadan', "Je t'appellerai demain."], ['لَا أَسْمَعُكَ جَيِّدًا.', 'lâ asma3ouka jayyidan', "Je ne t'entends pas bien."]
      ] }),
    L3({ id: 'a3-ray', title: 'Donner son avis', sub: 'Ar-ra’y',
      tip: `<p><span class="ar">أَظُنُّ أَنَّ</span> = je pense que. <span class="ar">فِي رَأْيِي</span> = à mon avis. Pour nuancer : <span class="ar">رُبَّمَا</span> (peut-être).</p>`,
      items: [
        ['فِي رَأْيِي', 'fî ra’yî', 'à mon avis'], ['أَظُنُّ أَنَّ هَذَا صَحِيحٌ.', 'aZounnou anna hâdhâ Sa7î7', 'Je pense que c’est juste.'], ['أَنَا مُوَافِقٌ.', 'anâ mouwâfiq', "Je suis d'accord."],
        ['لَسْتُ مُوَافِقًا.', 'lastou mouwâfiqan', "Je ne suis pas d'accord."], ['مَعَكَ حَقٌّ.', 'ma3aka 7aqq', 'Tu as raison.'], ['رُبَّمَا', 'roubbamâ', 'peut-être'], ['بِالتَّأْكِيدِ', 'bit-ta’kîd', 'certainement']
      ] }),
    L3({ id: 'a3-dhikra', title: 'Souvenirs', sub: 'Adh-dhikrayât',
      tip: `<p><span class="ar">كَانَ</span> + présent exprime une habitude passée : <span class="ar">كُنْتُ أَلْعَبُ</span> (je jouais). Les contes s'ouvrent par <span class="ar">كَانَ يَا مَا كَانَ</span>.</p>`,
      items: [
        ['عِنْدَمَا كُنْتُ صَغِيرًا…', '3indamâ kountou Saghîran…', 'Quand j’étais petit…'], ['كُنْتُ أَلْعَبُ فِي الشَّارِعِ.', 'kountou al3abou fî ch-châri3', 'Je jouais dans la rue.'],
        ['كَانَ جَدِّي يَحْكِي لَنَا قِصَصًا.', 'kâna jaddî ya7kî lanâ qiSaSan', 'Mon grand-père nous racontait des histoires.'], ['كَانَ يَا مَا كَانَ…', 'kâna yâ mâ kân…', 'Il était une fois…'],
        ['فِي قَدِيمِ الزَّمَانِ', 'fî qadîmi z-zamân', 'il y a très longtemps'], ['ذِكْرَى', 'dhikrâ', 'souvenir'], ['قِصَّةٌ', 'qiSSa', 'histoire']
      ] }),
    L3({ id: 'a3-amthal', title: 'Proverbes', sub: 'Al-amthâl',
      tip: `<p>Ces proverbes sont connus dans tout le monde arabe. Ils sont courts : on les apprend par cœur.</p>`,
      items: [
        ['مَنْ جَدَّ وَجَدَ.', 'man jadda wajad', 'Qui persévère réussit.'], ['الصَّبْرُ مِفْتَاحُ الْفَرَجِ.', 'aS-Sabrou miftâ7ou l-faraj', 'La patience est la clé du soulagement.'],
        ['الْعِلْمُ نُورٌ.', 'al-3ilmou noûr', 'Le savoir est une lumière.'], ['الْوَقْتُ كَالسَّيْفِ.', 'al-waqtou kas-sayf', 'Le temps est comme une épée.'],
        ['خَيْرُ الْكَلَامِ مَا قَلَّ وَدَلَّ.', 'khayrou l-kalâmi mâ qalla wa dall', 'Les meilleures paroles sont brèves et claires.'], ['الصَّدِيقُ وَقْتَ الضِّيقِ.', 'aS-Sadîqou waqta D-Dîq', 'C’est dans le besoin qu’on reconnaît l’ami.']
      ] })
  );
  A.stories.push(
    { id: 'a2s', lvl: 2, title: 'رِحْلَةُ كَرِيمٍ', sub: 'Le voyage de Karim', lines: [
      ['سَافَرَ كَرِيمٌ إِلَى الْجَزَائِرِ بِالطَّائِرَةِ.', 'sâfara karîmoun ilâ l-jazâ’iri biT-Tâ’ira', 'Karim a voyagé à Alger en avion.'], ['وَصَلَ إِلَى الْمَطَارِ فِي الصَّبَاحِ.', 'waSala ilâ l-maTâri fî S-Sabâ7', "Il est arrivé à l'aéroport le matin."],
      ['كَانَ الْجَوُّ حَارًّا جِدًّا.', 'kâna l-jawwou 7ârran jiddan', 'Il faisait très chaud.'], ['رَكِبَ الْحَافِلَةَ إِلَى الْفُنْدُقِ.', 'rakiba l-7âfilata ilâ l-foundouq', "Il a pris le bus jusqu'à l'hôtel."],
      ['فِي الْمَسَاءِ، اتَّصَلَ بِأُمِّهِ.', 'fî l-masâ’i, ittaSala bi’oummihi', 'Le soir, il a appelé sa mère.'], ['قَالَ لَهَا: «أَنَا بِخَيْرٍ، الْبَلَدُ جَمِيلٌ!»', 'qâla lahâ : anâ bikhayr, al-baladou jamîl !', 'Il lui a dit : « Je vais bien, le pays est beau ! »']],
      qs: [['Comment Karim a-t-il voyagé ?', ['En train', 'En avion', 'En voiture'], 1], ['Quel temps faisait-il ?', ['Très chaud', 'Froid', 'Il pleuvait'], 0],
        ['Comment est-il allé à l’hôtel ?', ['À pied', 'En taxi', 'En bus'], 2], ['Qui a-t-il appelé ?', ['Sa mère', 'Son père', 'Un ami'], 0]] },
    { id: 'a3s', lvl: 3, title: 'الْأَسَدُ وَالْفَأْرُ', sub: 'Le lion et la souris (fable)', lines: [
      ['كَانَ يَا مَا كَانَ، أَسَدٌ نَائِمٌ فِي الْغَابَةِ.', 'kâna yâ mâ kân, asadoun nâ’imoun fî l-ghâba', 'Il était une fois un lion endormi dans la forêt.'], ['جَاءَ فَأْرٌ صَغِيرٌ وَلَعِبَ فَوْقَهُ.', 'jâ’a fa’roun Saghîroun wa la3iba fawqahou', 'Une petite souris est venue jouer sur lui.'],
      ['اِسْتَيْقَظَ الْأَسَدُ وَأَمْسَكَ الْفَأْرَ.', 'istayqaZa l-asadou wa amsaka l-fa’r', 'Le lion s’est réveillé et a attrapé la souris.'], ['قَالَ الْفَأْرُ: «اُتْرُكْنِي، وَسَأُسَاعِدُكَ يَوْمًا مَا.»', 'qâla l-fa’rou : outrouknî, wa sa’ousâ3idouka yawman mâ', 'La souris a dit : « Laisse-moi, et je t’aiderai un jour. »'],
      ['ضَحِكَ الْأَسَدُ وَتَرَكَهُ.', 'Da7ika l-asadou wa tarakahou', 'Le lion a ri et l’a laissée partir.'], ['بَعْدَ أَيَّامٍ، وَقَعَ الْأَسَدُ فِي شَبَكَةٍ.', 'ba3da ayyâm, waqa3a l-asadou fî chabaka', 'Quelques jours après, le lion est tombé dans un filet.'],
      ['جَاءَ الْفَأْرُ وَقَطَعَ الشَّبَكَةَ بِأَسْنَانِهِ.', 'jâ’a l-fa’rou wa qaTa3a ch-chabakata bi’asnânihi', 'La souris est venue et a coupé le filet avec ses dents.'], ['قَالَ الْأَسَدُ: «شُكْرًا يَا صَدِيقِي!»', 'qâla l-asadou : choukran yâ Sadîqî !', 'Le lion a dit : « Merci, mon ami ! »']],
      qs: [['Où dormait le lion ?', ['Dans le désert', 'Dans la forêt', 'Près de la rivière'], 1], ['Que promet la souris ?', ['De l’aider un jour', 'De partir loin', 'De lui apporter à manger'], 0],
        ['Que s’est-il passé ensuite ?', ['Le lion est tombé malade', 'Le lion a dormi', 'Le lion est tombé dans un filet'], 2], ['Comment la souris l’a-t-elle aidé ?', ['Elle a coupé le filet', 'Elle a appelé à l’aide', 'Elle a apporté de l’eau'], 0]] }
  );
  A.dialogues.push(
    { id: 'a2d1', lvl: 2, title: 'À la gare', sub: 'Acheter un billet', lines: [
      { b: 'صَبَاحُ الْخَيْرِ، كَيْفَ أُسَاعِدُكَ؟', tr: 'Sabâ7ou l-khayr, kayfa ousâ3idouka ?', f: 'Bonjour, comment puis-je t’aider ?' },
      { me: [['أُرِيدُ تَذْكِرَةً إِلَى الْجَزَائِرِ.', 'ourîdou tadhkiratan ilâ l-jazâ’ir', 'Je veux un billet pour Alger.', 1], ['الْعِلْمُ نُورٌ.', 'al-3ilmou noûr', 'Le savoir est une lumière.'], ['أَتَنَاوَلُ الْعَشَاءَ.', 'atanâwalou l-3achâ’', 'Je dîne.']] },
      { b: 'بِالْقِطَارِ أَمْ بِالْحَافِلَةِ؟', tr: 'bil-qiTâri am bil-7âfila ?', f: 'En train ou en bus ?' },
      { me: [['بِالْقِطَارِ، مِنْ فَضْلِكَ.', 'bil-qiTâr, min faDlika', "En train, s'il te plaît.", 1], ['لَا أَسْمَعُكَ جَيِّدًا.', 'lâ asma3ouka jayyidan', "Je ne t'entends pas bien."], ['الْجَوُّ بَارِدٌ.', 'al-jawwou bârid', 'Il fait froid.']] },
      { b: 'هَذِهِ تَذْكِرَتُكَ. رِحْلَةً سَعِيدَةً!', tr: 'hâdhihi tadhkiratouka. ri7latan sa3îda !', f: 'Voici ton billet. Bon voyage !' },
      { me: [['شُكْرًا جَزِيلًا!', 'choukran jazîlan', 'Merci beaucoup !', 1], ['أَيْنَ تَعْمَلُ؟', 'ayna ta3malou ?', 'Où travailles-tu ?'], ['رُبَّمَا.', 'roubbamâ', 'Peut-être.']] }
    ] },
    { id: 'a2d2', lvl: 2, title: 'Au téléphone', sub: 'Un appel', lines: [
      { b: 'أَلُو، السَّلَامُ عَلَيْكُمْ!', tr: 'alô, as-salâmou 3alaykoum !', f: 'Allô, bonjour !' },
      { me: [['وَعَلَيْكُمُ السَّلَامُ! لَا أَسْمَعُكَ جَيِّدًا.', 'wa 3alaykoumou s-salâm ! lâ asma3ouka jayyidan', "Bonjour ! Je ne t'entends pas bien.", 1], ['اِذْهَبْ مُسْتَقِيمًا.', 'idh-hab moustaqîman', 'Va tout droit.'], ['أَنَا مُوَافِقٌ.', 'anâ mouwâfiq', "Je suis d'accord."]] },
      { b: 'هَلْ تَسْمَعُنِي الْآنَ؟', tr: 'hal tasma3ounî l-âna ?', f: "Tu m'entends maintenant ?" },
      { me: [['نَعَمْ، أَسْمَعُكَ الْآنَ.', 'na3am, asma3ouka l-âna', "Oui, je t'entends maintenant.", 1], ['أَدْرُسُ الْعَرَبِيَّةَ.', 'adrousou l-3arabiyya', "J'étudie l'arabe."], ['عَلَى الْيَسَارِ', '3alâ l-yasâr', 'À gauche']] },
      { b: 'مَتَى نَلْتَقِي؟', tr: 'matâ naltaqî ?', f: 'Quand nous voyons-nous ?' },
      { me: [['غَدًا، سَأَتَّصِلُ بِكَ.', 'ghadan, sa’attaSilou bika', "Demain, je t'appellerai.", 1], ['الطَّقْسُ', 'aT-Taqs', 'La météo'], ['أَشْرَبُ الْقَهْوَةَ.', 'achrabou l-qahwa', 'Je bois le café.']] }
    ] },
    { id: 'a3d1', lvl: 3, title: 'Ton avis ?', sub: 'Discuter', lines: [
      { b: 'هَلِ الْعَرَبِيَّةُ صَعْبَةٌ فِي رَأْيِكَ؟', tr: 'hali l-3arabiyyatou Sa3batoun fî ra’yika ?', f: 'L’arabe est-il difficile, à ton avis ?' },
      { me: [['فِي رَأْيِي، هِيَ جَمِيلَةٌ جِدًّا.', 'fî ra’yî, hiya jamîlatoun jiddan', 'À mon avis, elle est très belle.', 1], ['سَأُسَافِرُ غَدًا.', 'sa’ousâfirou ghadan', 'Je voyagerai demain.'], ['قَمِيصٌ', 'qamîS', 'Chemise']] },
      { b: 'وَلَكِنَّ الْقَوَاعِدَ صَعْبَةٌ!', tr: 'wa lâkinna l-qawâ3ida Sa3ba !', f: 'Mais la grammaire est difficile !' },
      { me: [['مَعَكَ حَقٌّ، لَكِنْ مَنْ جَدَّ وَجَدَ.', 'ma3aka 7aqq, lâkin man jadda wajad', 'Tu as raison, mais qui persévère réussit.', 1], ['أَرْجِعُ إِلَى الْبَيْتِ.', 'arji3ou ilâ l-bayt', 'Je rentre à la maison.'], ['اِتَّصِلْ بِي.', 'ittaSil bî', 'Appelle-moi.']] },
      { b: 'بِالتَّأْكِيدِ! أَحْسَنْتَ!', tr: 'bit-ta’kîd ! a7santa !', f: 'Certainement ! Bravo !' },
      { me: [['شُكْرًا، الصَّبْرُ مِفْتَاحُ الْفَرَجِ.', 'choukran, aS-Sabrou miftâ7ou l-faraj', 'Merci, la patience est la clé du soulagement.', 1], ['عَلَى الْيَمِينِ', '3alâ l-yamîn', 'À droite'], ['لَا أَسْمَعُكَ جَيِّدًا.', 'lâ asma3ouka jayyidan', "Je ne t'entends pas bien."]] }
    ] }
  );
  /* ---------- Unités supplémentaires (diversification) ---------- */
  K.units.push(
    L2({ id: 'k2-tanalt', title: 'Deg tkuzint', sub: 'À la cuisine',
      tip: `<p>{{sewwu}} = cuisiner, préparer : {{sewweɣ}} (j'ai préparé), {{ad sewweɣ}} (je vais préparer). La cuillère se dit {{taɣenjawt}} (pluriel {{tiɣenjawin}}).</p>`,
      items: [
        ['Sewweɣ seksu.', "J'ai préparé du couscous."], ['tasilt', 'marmite'], ['taɣenjawt', 'cuillère'], ['tabsit', 'assiette'],
        ['Fk-iyi lemleḥ.', 'Passe-moi le sel.'], ['Yeḥma waman.', "L'eau est chaude."], ['Ad sewweɣ lqahwa ?', 'Je fais du café ?'], ['Yelha uɣrum-im, a yemma.', 'Ton pain est bon, maman.']
      ] }),
    L2({ id: 'k2-tamurt', title: 'Tamurt-nneɣ', sub: 'La nature de Kabylie',
      tip: `<p>{{-nneɣ}} = notre : {{tamurt-nneɣ}} (notre pays), {{taddart-nneɣ}} (notre village). Le Sébaou, la grande rivière de Tizi Ouzou, se dit {{asif n Sibaw}}.</p>`,
      items: [
        ['adrar n Jerjer', 'le Djurdjura'], ['asif n Sibaw', 'le Sébaou'], ['tizgi', 'forêt'], ['aɣbalu', 'source'], ['tazemmurt', 'olivier (l’arbre)'],
        ['taddart-nneɣ', 'notre village'], ['Taddart-nneɣ tecbeḥ aṭas.', 'Notre village est très beau.']
      ] }),
    L3({ id: 'k3-acku', title: 'Acku, maca, ma', sub: 'Relier ses idées',
      tip: `<p>Les petits mots de liaison : {{acku}} (parce que), {{maca}} (mais), {{ma}} (si), {{ihi}} (donc), {{imi}} (puisque). Avec eux, on passe des phrases courtes aux vraies explications.</p>`,
      items: [
        ['acku', 'parce que'], ['maca', 'mais'], ['ma', 'si'], ['ihi', 'donc'], ['imi', 'puisque'], ['akud', 'le temps (durée)'],
        ['Ur d-usiɣ ara acku ḥelkeɣ.', "Je ne suis pas venu parce que j'étais malade."], ['Bɣiɣ ad ruḥeɣ, maca ur sɛiɣ ara akud.', "Je veux y aller, mais je n'ai pas le temps."],
        ['Ma yekkat ugeffur, ad neqqim deg uxxam.', "S'il pleut, on restera à la maison."]
      ] }),
    L3({ id: 'k3-isurifen', title: 'Tirga', sub: 'Parler de ses projets',
      tip: `<p>{{ssarameɣ}} = j'espère. {{akken}} = pour (que) : {{akken ad hedreɣ}} (pour parler). {{aseggas i d-iteddun}} = l'année prochaine.</p>`,
      items: [
        ['Ssarameɣ.', "J'espère."], ['aseggas i d-iteddun', "l'année prochaine"], ['Ssarameɣ ad ruḥeɣ ɣer tmurt aseggas i d-iteddun.', "J'espère aller au pays l'année prochaine."],
        ['Ad lemdeɣ taqbaylit akken ad hedreɣ d yemma.', "J'apprendrai le kabyle pour parler avec ma mère."], ['Ad nemlil, ma yebɣa Rebbi.', 'On se verra, si Dieu le veut.']
      ] })
  );
  S.units.push(
    L2({ id: 's2-tiyab', title: 'Et-tiyab', sub: 'À la cuisine',
      tip: `<p>{{tayeb}} = cuisiner : {{ttayeb}} (elle cuisine). La marmite se dit {{gedra}}, avec le q prononcé g. {{Nwajed}} = je prépare.</p>`,
      items: [
        ['Yemma ttayeb kesksi.', 'يما تطيب كسكسي', 'Maman cuisine du couscous.'], ['gedra', 'قدرة', 'marmite'], ['s7an', 'صحن', 'assiette'], ['Medli el-mel7.', 'مدلي الملح', 'Passe-moi le sel.'],
        ['Ech-chorba skhouna.', 'الشربة سخونة', 'La chorba est chaude.'], ['Nwajed gahwa ?', 'نوجد قهوة؟', 'Je prépare du café ?'], ['Ya3tik essa77a 3la el-makla.', 'يعطيك الصحة على الماكلة', 'Merci pour le repas.']
      ] }),
    L2({ id: 's2-sahra', title: 'Es-sa7ra', sub: 'Le désert et l’oasis',
      tip: `<p>Le Souf est bordé par le Grand Erg oriental : l'{{3erg}}, la mer de dunes. La nuit, le ciel y est plein d'étoiles, {{ennjoum}}.</p>`,
      items: [
        ['es-sa7ra', 'الصحرا', 'le désert'], ['el-3erg', 'العرق', 'l’erg (mer de dunes)'], ['el-wa7a', 'الواحة', 'l’oasis'], ['el-bir', 'البير', 'le puits'],
        ['nejma', 'نجمة', 'étoile'], ['Fil-lil, ennjoum yaser.', 'في الليل، النجوم ياسر', 'La nuit, il y a beaucoup d’étoiles.'], ['Nechti nchouf es-sa7ra.', 'نشتي نشوف الصحرا', 'Je veux voir le désert.']
      ] }),
    L3({ id: 's3-khater', title: 'Khater, bessa7, ida', sub: 'Relier ses idées',
      tip: `<p>{{khater}} = parce que, {{bessa7}} = mais, {{ida}} = si, {{ya3ni}} = c'est-à-dire. Ils servent à expliquer, nuancer, poser une condition.</p>`,
      items: [
        ['khater', 'خاطر', 'parce que'], ['ida', 'إذا', 'si'], ['ya3ni', 'يعني', 'c’est-à-dire'], ['el-wagt', 'الوقت', 'le temps (durée)'],
        ['Ma jitech khater kont mridh.', 'ما جيتش خاطر كنت مريض', "Je ne suis pas venu parce que j'étais malade."], ['Nechti nemchi, bessa7 ma 3andich el-wagt.', 'نشتي نمشي، بصح ما عنديش الوقت', "Je veux y aller, mais je n'ai pas le temps."],
        ['Ida tsob ennou, nag3do fil-7ouch.', 'إذا تصب النو، نقعدو في الحوش', "S'il pleut, on reste à la maison."]
      ] }),
    L3({ id: 's3-mostakbal', title: 'El-mosta9bal', sub: 'Parler de ses projets',
      tip: `<p>{{bech}} = pour (+ verbe) : {{bech nahder}} (pour parler). {{el-3am ej-jay}} = l'année prochaine. {{nitmanna}} = j'espère.</p>`,
      items: [
        ['Nitmanna.', 'نتمنى', "J'espère."], ['el-3am ej-jay', 'العام الجاي', "l'année prochaine"], ['Inchallah el-3am ej-jay nemchi l-Souf.', 'إن شاء الله العام الجاي نمشي للسوف', "Si Dieu le veut, l'an prochain j'irai au Souf."],
        ['Net3allem essoufiya bech nahder m3a jeddi.', 'نتعلم السوفية باش نهدر مع جدي', "J'apprends le parler du Souf pour parler avec mon grand-père."]
      ] })
  );
  A.units.push(
    L2({ id: 'a2-tabkh', title: 'À la cuisine', sub: 'AT-Tabkh',
      tip: `<p><span class="ar">نَاوِلْنِي</span> = passe-moi. On ajoute <span class="ar">مِنْ فَضْلِكَ</span> pour être poli.</p>`,
      items: [
        ['طَبَخَتْ أُمِّي الْكُسْكُسَ.', 'Tabakhat oummî l-kouskous', 'Ma mère a cuisiné le couscous.'], ['مِلْعَقَةٌ', 'mil3aqa', 'cuillère'], ['صَحْنٌ', 'Sa7n', 'assiette'], ['قِدْرٌ', 'qidr', 'marmite'],
        ['نَاوِلْنِي الْمِلْحَ مِنْ فَضْلِكَ.', 'nâwilnî l-mil7a min faDlika', "Passe-moi le sel, s'il te plaît."], ['الْحَسَاءُ سَاخِنٌ.', 'al-7asâ’ou sâkhin', 'La soupe est chaude.'], ['شُكْرًا عَلَى الطَّعَامِ.', 'choukran 3alâ T-Ta3âm', 'Merci pour le repas.']
      ] }),
    L2({ id: 'a2-tabia', title: 'La nature', sub: 'AT-Tabî3a',
      tip: `<p>Beaucoup de noms de nature ont un pluriel « brisé » : <span class="ar">جَبَلٌ</span> → <span class="ar">جِبَالٌ</span> (montagnes), <span class="ar">نَجْمٌ</span> → <span class="ar">نُجُومٌ</span> (étoiles).</p>`,
      items: [
        ['جَبَلٌ', 'jabal', 'montagne'], ['بَحْرٌ', 'ba7r', 'mer'], ['نَهْرٌ', 'nahr', 'fleuve'], ['صَحْرَاءُ', 'Sa7râ’', 'désert'], ['غَابَةٌ', 'ghâba', 'forêt'],
        ['شَجَرَةٌ', 'chajara', 'arbre'], ['وَاحَةٌ', 'wâ7a', 'oasis'], ['نُجُومٌ', 'noujoûm', 'étoiles'], ['فِي اللَّيْلِ، النُّجُومُ كَثِيرَةٌ فِي الصَّحْرَاءِ.', 'fî l-layl, an-noujoûmou kathîratoun fî S-Sa7râ’', 'La nuit, les étoiles sont nombreuses dans le désert.']
      ] }),
    L3({ id: 'a3-rabt', title: 'Relier ses idées', sub: 'Adawât ar-rabT',
      tip: `<p><span class="ar">لِأَنَّ</span> (parce que), <span class="ar">لَكِنْ</span> (mais), <span class="ar">إِذَا</span> (si), <span class="ar">لِذَلِكَ</span> (c'est pourquoi). <span class="ar">لَمْ</span> + verbe = négation du passé, plus soutenue que <span class="ar">مَا</span>.</p>`,
      items: [
        ['لِأَنَّ', 'li’anna', 'parce que'], ['لَكِنْ', 'lâkin', 'mais'], ['إِذَا', 'idhâ', 'si'], ['لِذَلِكَ', 'lidhâlika', 'c’est pourquoi'],
        ['لَمْ آتِ لِأَنِّي كُنْتُ مَرِيضًا.', 'lam âti li’annî kountou marîDan', "Je ne suis pas venu parce que j'étais malade."], ['أُرِيدُ أَنْ أَذْهَبَ، لَكِنْ لَيْسَ عِنْدِي وَقْتٌ.', 'ourîdou an adh-haba, lâkin laysa 3indî waqt', "Je veux y aller, mais je n'ai pas le temps."],
        ['إِذَا أَمْطَرَتْ، سَنَبْقَى فِي الْبَيْتِ.', 'idhâ amTarat, sanabqâ fî l-bayt', "S'il pleut, nous resterons à la maison."]
      ] }),
    L3({ id: 'a3-mustaqbal', title: 'Projets', sub: 'Al-moustaqbal',
      tip: `<p><span class="ar">أَتَمَنَّى أَنْ</span> + verbe = j'espère… <span class="ar">لِـ</span> + verbe = pour : <span class="ar">لِأَقْرَأَ</span> (pour lire).</p>`,
      items: [
        ['أَتَمَنَّى', 'atamannâ', "j'espère, je souhaite"], ['فِي السَّنَةِ الْقَادِمَةِ', 'fî s-sanati l-qâdima', "l'année prochaine"], ['سَأَزُورُ الْجَزَائِرَ فِي الصَّيْفِ.', 'sa’azoûrou l-jazâ’ira fî S-Sayf', "Je visiterai l'Algérie en été."],
        ['أَتَعَلَّمُ الْعَرَبِيَّةَ لِأَقْرَأَ الْكُتُبَ.', 'ata3allamou l-3arabiyyata li’aqra’a l-koutoub', "J'apprends l'arabe pour lire les livres."], ['أَتَمَنَّى لَكَ التَّوْفِيقَ.', 'atamannâ laka t-tawfîq', 'Je te souhaite bonne réussite.']
      ] })
  );
})();
