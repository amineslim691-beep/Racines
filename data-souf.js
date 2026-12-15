/* Arabe du Souf (El Oued) — écriture latine « arabizi » + écriture arabe.
   Item : [latin, arabe, français, note?] */
window.LANGS = window.LANGS || {};
LANGS.souf = {
  id: 'souf', name: 'Souf', native: 'Essoufiya', place: 'El Oued', dir: 'ltr', tts: 'ar', ttsNote: 'Voix de synthèse en arabe standard : utile pour les sons, pas pour l’accent du Souf.',
  greet: 'Sa77itou', motif: 'souf',
  units: [
    { id: 'salut', title: 'Sa77itou !', sub: 'Saluer, remercier',
      tip: `<p>Au Souf, {{Sa77itou}} sert à saluer et aussi à remercier. On l'enchaîne presque toujours avec {{Wech7alek ?}}</p><p>Quand on parle à plusieurs : {{Wech7alkoum ?}}</p>`,
      items: [
        ['Assalamou 3alikoum', 'السلام عليكم', 'Bonjour (la paix sur vous)'], ['Sa77itou', 'صحيتو', 'Salut ! (aussi : merci)'],
        ['Wech7alek ?', 'وشحالك؟', 'Comment vas-tu ?', 'à plusieurs : wech7alkoum ?'], ['Labas, el7amdoulillah.', 'لاباس، الحمد لله', 'Ça va, Dieu merci.'],
        ['Rak labas ?', 'راك لاباس؟', 'Tu vas bien ? (à un homme)', 'à une femme : raki labas ?'], ['Ya3tik essa77a.', 'يعطيك الصحة', 'Merci (Dieu te donne la santé).'],
        ['Ysallmek.', 'يسلمك', 'Merci à toi (réponse).'], ['Marhba bik.', 'مرحبا بيك', 'Bienvenue.'], ['Smahli.', 'سامحلي', 'Pardon, excuse-moi.'],
        ['Fil-amân.', 'في الأمان', 'Au revoir.'], ['Tesba7 3la khir.', 'تصبح على خير', 'Bonne nuit.']
      ] },
    { id: 'moi', title: 'Naya souffi', sub: 'Se présenter',
      tip: `<p>« Moi » se dit {{ana}} ou, très souvent au Souf, {{naya}}. Pour dire « moi aussi » : {{W naya thani}}.</p><p>{{Nechti}} veut dire « je veux » et aussi « j'aime bien ».</p>`,
      items: [
        ['naya', 'نايا', 'moi', 'on dit aussi ana'], ['inta', 'انت', 'toi (homme)'], ['inti', 'انتي', 'toi (femme)'], ['houwa', 'هو', 'lui, il'], ['hiya', 'هي', 'elle'], ['a7na', 'حنا', 'nous'],
        ['Esmi Yacine.', 'اسمي ياسين', "Je m'appelle Yacine."], ['Wech esmek ?', 'وش اسمك؟', "Comment tu t'appelles ?"],
        ['Mnin inta ?', 'منين انت؟', "D'où es-tu ?"], ['Naya souffi.', 'نايا سوفي', 'Je suis du Souf.'], ['Nesken fi Fransa.', 'نسكن في فرنسا', "J'habite en France."],
        ['Nefhem chwiya.', 'نفهم شوية', 'Je comprends un peu.'], ['Nechti net3allem essoufiya.', 'نشتي نتعلم السوفية', 'Je veux apprendre le parler du Souf.'],
        ['W naya thani.', 'و نايا ثاني', 'Moi aussi.']
      ] },
    { id: 'fam', title: 'El3ayla', sub: 'La famille',
      tip: `<p>Le suffixe {{-i}} ou {{-ya}} veut dire « mon, ma » : {{khouya}} (mon frère), {{benti}} (ma fille).</p><p>Le Souf garde les sons « th » et « dh » de l'arabe ancien : {{dhrari}} (les enfants), {{hadha}} (celui-ci). Ailleurs en Algérie on dit souvent « drari », « hada ».</p>`,
      items: [
        ['baba', 'بابا', 'mon père'], ['yemma', 'يما', 'ma mère'], ['khouya', 'خويا', 'mon frère'], ['oukhti', 'أختي', 'ma sœur'],
        ['weldi', 'ولدي', 'mon fils'], ['benti', 'بنتي', 'ma fille'], ['rajel', 'راجل', 'homme, mari'], ['mra', 'مرا', 'femme, épouse'],
        ['dhrari', 'ذراري', 'les enfants'], ['jeddi', 'جدي', 'mon grand-père'], ['3ammi', 'عمي', 'mon oncle paternel'], ['khali', 'خالي', 'mon oncle maternel'],
        ['el3ayla', 'العايلة', 'la famille'], ['Hadha khouya.', 'هذا خويا', "C'est mon frère."], ['Hadhi oukhti.', 'هذي أختي', "C'est ma sœur."]
      ] },
    { id: 'nb', title: 'Les nombres', sub: 'Compter, demander combien',
      tip: `<p>Avec la prononciation du Souf, le « ث » se garde : {{thlatha}} (trois), {{thmanya}} (huit).</p><p>{{Gaddech ?}} (combien ?) : le « q » de l'arabe se prononce « g ».</p>`,
      items: [
        ['wa7ed', 'واحد', 'un'], ['zouj', 'زوج', 'deux', 'on entend aussi zouz'], ['thlatha', 'ثلاثة', 'trois'], ['arb3a', 'أربعة', 'quatre'],
        ['khamsa', 'خمسة', 'cinq'], ['setta', 'ستة', 'six'], ['sab3a', 'سبعة', 'sept'], ['thmanya', 'ثمانية', 'huit'], ['tes3a', 'تسعة', 'neuf'],
        ['3achra', 'عشرة', 'dix'], ['3echrin', 'عشرين', 'vingt'], ['Gaddech ?', 'قداش؟', 'Combien ?'], ['yaser', 'ياسر', 'beaucoup']
      ] },
    { id: 'tab', title: 'Ech-chhiwa', sub: 'Manger et boire',
      tip: `<p>{{Nechti + verbe}} = je veux… : {{Nechti nechrob}} (je veux boire), {{Nechti nakel}} (je veux manger).</p><p>Le thé du Souf se boit {{mna3na3}}, à la menthe. Et {{el3afya}}, au Souf, c'est aussi le feu sur lequel il chauffe.</p>`,
      items: [
        ['ma', 'ما', 'eau'], ['khobz', 'خبز', 'pain'], ['khobz el-mella', 'خبز الملة', 'pain cuit dans le sable'], ['l7am', 'لحم', 'viande'],
        ['tmar', 'تمر', 'dattes'], ['7lib', 'حليب', 'lait'], ['gahwa', 'قهوة', 'café'], ['tay', 'تاي', 'thé'], ['kes tay mna3na3', 'كاس تاي منعنع', 'un verre de thé à la menthe'],
        ['ghanjaya', 'غنجاية', 'cuillère'], ['Nechti nechrob ma.', 'نشتي نشرب ما', "Je veux boire de l'eau."], ['Nechti nakel.', 'نشتي ناكل', 'Je veux manger.'],
        ['Bnin yaser !', 'بنين ياسر', "C'est très bon !"], ['Chba3t, ya3tik essa77a.', 'شبعت، يعطيك الصحة', "J'ai assez mangé, merci."]
      ] },
    { id: 'lieu', title: 'El7ouch w el-ghout', sub: 'La maison, le jardin, la ville',
      tip: `<p>Le {{ghout}} est le jardin typique du Souf : une cuvette creusée dans le sable où les palmiers puisent l'eau. El Oued est « la ville aux mille coupoles » : une coupole se dit {{gobba}}.</p>`,
      items: [
        ['el7ouch', 'الحوش', 'la maison'], ['bab', 'باب', 'porte'], ['el-ghout', 'الغوط', 'le jardin-palmeraie du Souf'], ['7achchana', 'حشانة', 'palmier dattier'],
        ['remla', 'رملة', 'sable'], ['gobba', 'قبة', 'coupole'], ['trig', 'طريق', 'route', 'le q devient g'], ['soug', 'سوق', 'marché'],
        ['hna', 'هنا', 'ici'], ['ghadi', 'غادي', 'là-bas'], ['b7adha', 'بحذا', 'à côté'], ['Win el7ouch ?', 'وين الحوش؟', 'Où est la maison ?']
      ] },
    { id: 'tps', title: 'El-wagt', sub: "Maintenant, aujourd'hui, demain",
      tip: `<p>{{Tawwa}} (maintenant) est un mot phare du Souf, comme en Tunisie. {{Tawwa nji}} : j'arrive tout de suite. {{Tawwika}} : dans un instant.</p>`,
      items: [
        ['tawwa', 'تو', 'maintenant'], ['tawwika', 'تويكا', 'dans un instant'], ['elyoum', 'اليوم', "aujourd'hui"], ['elbare7', 'البارح', 'hier'],
        ['ghodwa', 'غدوة', 'demain'], ['ennhar', 'النهار', 'le jour'], ['ellil', 'الليل', 'la nuit'], ['es-sba7', 'الصباح', 'le matin'],
        ['el3chiya', 'العشية', "l'après-midi"], ['ech-chhar', 'الشهر', 'le mois'], ['el3am', 'العام', "l'année"],
        ['Tawwa nji.', 'تو نجي', "J'arrive tout de suite."], ['Nchoufek ghodwa.', 'نشوفك غدوة', 'À demain (je te vois demain).']
      ] },
    { id: 'verb', title: 'Ordres utiles', sub: 'Viens, assieds-toi, regarde',
      tip: `<p>Mots typiques du Souf : {{Hay jay !}} (viens !), {{Ga3mez !}} (assieds-toi !), {{Chbe7 !}} (regarde !).</p><p>Le « q » se prononce « g » : {{goul}} (dis), {{goum}} (lève-toi), {{egra}} (lis).</p>`,
      items: [
        ['Kol !', 'كول', 'mange !'], ['Ochrob !', 'اشرب', 'bois !'], ['Rou7 !', 'روح', 'va !'], ['Hay jay !', 'هي جاي', 'viens !'],
        ['Ga3mez !', 'قعمز', 'assieds-toi !'], ['Chbe7 !', 'اشبح', 'regarde !'], ['Goum !', 'قوم', 'lève-toi !'], ['Goul !', 'قول', 'dis !'],
        ['Esma3 !', 'اسمع', 'écoute !'], ['Egra !', 'اقرا', 'lis !'], ['Ekteb !', 'اكتب', 'écris !'], ['Rgod !', 'ارقد', 'dors !'],
        ['Odkhol !', 'ادخل', 'entre !'], ['Okhroj !', 'اخرج', 'sors !'], ['Ma nagdech.', 'مانقدش', 'Je ne peux pas.']
      ] },
    { id: 'souk', title: 'Fi soug', sub: 'Acheter, marchander',
      tip: `<p>La négation entoure le verbe : {{ma … ch}}. {{3andi}} (j'ai) → {{Ma 3andich}} (je n'ai pas).</p><p>{{Medli}} (donne-moi) est un mot très soufi.</p>`,
      items: [
        ['Gaddech hadha ?', 'قداش هذا؟', 'Combien coûte ceci ?'], ['Ghali yaser !', 'غالي ياسر', 'Trop cher !'], ['floss', 'فلوس', 'argent'],
        ['Ma 3andich floss.', 'ما عنديش فلوس', "Je n'ai pas d'argent."], ['Medli khobza.', 'مدلي خبزة', 'Donne-moi un pain.'],
        ['blach', 'بلاش', 'gratuit'], ['Barka.', 'بركة', "Ça suffit, c'est tout."], ['Ih', 'إيه', 'oui'], ['La', 'لا', 'non'],
        ['Aha', 'آها', 'non (mot du Souf)'], ['Wech techti ?', 'وش تشتي؟', 'Que veux-tu ?']
      ] },
    { id: 'comp', title: 'Fhemt ?', sub: 'Comprendre, questionner',
      tip: `<p>Mots-questions du Souf : {{wechou}} (quoi), {{menhou}} (qui), {{win}} (où), {{kifech}} (comment), {{3lech}} (pourquoi), {{gaddech}} (combien).</p><p>{{Yarham waldik}} (Dieu bénisse tes parents) sert de « s'il te plaît ».</p>`,
      items: [
        ['wechou ?', 'وشو؟', 'quoi ?'], ['menhou ?', 'منهو؟', 'qui ?'], ['win ?', 'وين؟', 'où ?'], ['wagtech ?', 'وقتاش؟', 'quand ?'],
        ['kifech ?', 'كيفاش؟', 'comment ?'], ['3lech ?', 'علاش؟', 'pourquoi ?'], ['Ma fhemtech.', 'ما فهمتش', "Je n'ai pas compris."],
        ['Ma na3rafch.', 'ما نعرفش', 'Je ne sais pas.'], ['3awed, yarham waldik.', 'عاود يرحم والديك', "Répète, s'il te plaît."],
        ['Bechwiya.', 'بالشوية', 'Doucement, lentement.'], ['Kifech ngoulou « merci » ?', 'كيفاش نقولو «merci»؟', 'Comment on dit « merci » ?'],
        ['Wech bik ?', 'وشبيك؟', "Qu'est-ce que tu as ?"]
      ] },
    { id: 'adj', title: 'Couleurs et caractère', sub: 'Décrire',
      tip: `<p>Les couleurs ont une forme en {{a-}} : {{a7mar}} (rouge), {{azreg}} (bleu — encore le « q » prononcé « g »).</p><p>Au Souf, on dit d'un enfant malin qu'il est {{fayeg}}, et d'un paresseux qu'il est {{arfel}}.</p>`,
      items: [
        ['kbir', 'كبير', 'grand'], ['sghir', 'صغير', 'petit'], ['mli7', 'مليح', 'bien, bon'], ['jdid', 'جديد', 'nouveau'],
        ['abyedh', 'أبيض', 'blanc'], ['ak7al', 'أكحل', 'noir'], ['a7mar', 'أحمر', 'rouge'], ['asfar', 'أصفر', 'jaune'], ['akhdhar', 'أخضر', 'vert'], ['azreg', 'أزرق', 'bleu'],
        ['fayeg', 'فايق', 'malin, intelligent'], ['arfel', 'أرفل', 'paresseux (mot du Souf)'],
        ['El7amou yaser !', 'الحمو ياسر', 'Il fait très chaud !'], ['Saga3 yaser !', 'صاقع ياسر', 'Il fait très froid !']
      ] },
    { id: 'expr', title: 'Kelmat el-galb', sub: 'Expressions du quotidien',
      tip: `<p>Ces expressions reviennent dans chaque conversation. {{Bel7ag}} (vraiment !) et {{Seyyeb 3lik}} (laisse tomber) sont typiques du Souf.</p>`,
      items: [
        ['Ma3lich.', 'ماعليش', "Ce n'est pas grave."], ['Inchallah.', 'إن شاء الله', 'Si Dieu le veut.'], ['Rabbi y3awnek.', 'ربي يعاونك', "Que Dieu t'aide."],
        ['Bel7ag !', 'بالحق', 'Vraiment !'], ['Seyyeb 3lik.', 'سيب عليك', 'Laisse tomber.'], ['Tew7achtek yaser.', 'توحشتك ياسر', "Tu m'as beaucoup manqué."],
        ['Rani nitmaskhar !', 'راني نتمسخر', 'Je plaisante !'], ['Mabrouk !', 'مبروك', 'Félicitations !'], ['Bsa77tek !', 'بصحتك', 'À ta santé ! Bon appétit !']
      ] }
  ],
  dialogues: [
    { id: 'd1', title: 'Retrouvailles au Souf', sub: 'Un cousin t’accueille', lines: [
      { b: 'Sa77itou ! Wech7alek ?', ar: 'صحيتو! وشحالك؟', f: 'Salut ! Comment vas-tu ?' },
      { me: [['Labas, el7amdoulillah.', 'لاباس، الحمد لله', 'Ça va, Dieu merci.', 1], ['Ghali yaser !', 'غالي ياسر', 'Trop cher !'], ['Tesba7 3la khir.', 'تصبح على خير', 'Bonne nuit.']] },
      { b: 'Tew7achnak yaser !', ar: 'توحشناك ياسر', f: 'Tu nous as beaucoup manqué !' },
      { me: [['W naya thani !', 'و نايا ثاني', 'Moi aussi !', 1], ['Ma 3andich floss.', 'ما عنديش فلوس', "Je n'ai pas d'argent."], ['Rgod !', 'ارقد', 'Dors !']] },
      { b: 'Hay jay, ga3mez !', ar: 'هي جاي، قعمز', f: 'Viens, assieds-toi !' },
      { me: [['Ya3tik essa77a.', 'يعطيك الصحة', 'Merci.', 1], ['Win el7ouch ?', 'وين الحوش؟', 'Où est la maison ?'], ['Ma fhemtech.', 'ما فهمتش', "Je n'ai pas compris."]] },
      { b: 'Techti tay wella gahwa ?', ar: 'تشتي تاي ولا قهوة؟', f: 'Tu veux du thé ou du café ?' },
      { me: [['Tay mna3na3, yarham waldik.', 'تاي منعنع، يرحم والديك', "Du thé à la menthe, s'il te plaît.", 1], ['Gaddech hadha ?', 'قداش هذا؟', 'Combien ça coûte ?'], ['Okhroj !', 'اخرج', 'Sors !']] }
    ] },
    { id: 'd2', title: 'Fi soug', sub: 'Marchander des dattes', lines: [
      { b: 'Marhba ! Wech techti ?', ar: 'مرحبا! وش تشتي؟', f: 'Bienvenue ! Que veux-tu ?' },
      { me: [['Nechti tmar.', 'نشتي تمر', 'Je veux des dattes.', 1], ['Nesken fi Fransa.', 'نسكن في فرنسا', "J'habite en France."], ['Smahli.', 'سامحلي', 'Pardon.']] },
      { b: 'Tmar el-ghout, bnin yaser !', ar: 'تمر الغوط، بنين ياسر', f: 'Des dattes du ghout, très bonnes !' },
      { me: [['Gaddech ?', 'قداش؟', 'Combien ?', 1], ['Wech bik ?', 'وشبيك؟', "Qu'est-ce que tu as ?"], ['Rgod !', 'ارقد', 'Dors !']] },
      { b: 'Khamsin.', ar: 'خمسين', f: 'Cinquante.' },
      { me: [['Ghali yaser !', 'غالي ياسر', 'Trop cher !', 1], ['Tew7achtek yaser.', 'توحشتك ياسر', "Tu m'as manqué."], ['Mabrouk !', 'مبروك', 'Félicitations !']] },
      { b: 'Ma3lich, arb3in.', ar: 'ماعليش، أربعين', f: "D'accord, quarante." },
      { me: [['Mli7, medli !', 'مليح، مدلي', "C'est bien, donne-moi !", 1], ['La, ma na3rafch.', 'لا، ما نعرفش', 'Non, je ne sais pas.'], ['Fil-amân.', 'في الأمان', 'Au revoir.']] }
    ] },
    { id: 'd3', title: 'Bechwiya !', sub: 'Faire répéter', lines: [
      { b: 'Wagtech jit mel Fransa ?', ar: 'وقتاش جيت من فرنسا؟', f: 'Quand es-tu arrivé de France ?' },
      { me: [['Ma fhemtech. 3awed, yarham waldik.', 'ما فهمتش. عاود يرحم والديك', "Je n'ai pas compris. Répète, s'il te plaît.", 1], ['Bnin yaser !', 'بنين ياسر', "C'est très bon !"], ['Barka.', 'بركة', 'Ça suffit.']] },
      { b: 'Wagtech… jit… mel Fransa ?', ar: 'وقتاش… جيت… من فرنسا؟', f: 'Quand… es-tu arrivé… de France ?' },
      { me: [['Elbare7.', 'البارح', 'Hier.', 1], ['Ak7al.', 'أكحل', 'Noir.'], ['Ga3mez !', 'قعمز', 'Assieds-toi !']] },
      { b: 'Marhba bik fi blad-ek !', ar: 'مرحبا بيك في بلادك', f: 'Bienvenue dans ton pays !' },
      { me: [['Ya3tik essa77a !', 'يعطيك الصحة', 'Merci !', 1], ['Ghali yaser !', 'غالي ياسر', 'Trop cher !'], ['Ma nagdech.', 'مانقدش', 'Je ne peux pas.']] }
    ] },
    { id: 'd4', title: 'Le repas', sub: 'Kol, kol !', lines: [
      { b: 'Kol, kol ! Ma t7achamch !', ar: 'كول، كول! ما تحشمش', f: "Mange, mange ! Ne sois pas timide !" },
      { me: [['Bnin yaser !', 'بنين ياسر', "C'est très bon !", 1], ['Ma 3andich floss.', 'ما عنديش فلوس', "Je n'ai pas d'argent."], ['Win ?', 'وين؟', 'Où ?']] },
      { b: 'Zid chwiya !', ar: 'زيد شوية', f: 'Reprends un peu !' },
      { me: [['Chba3t, ya3tik essa77a.', 'شبعت، يعطيك الصحة', "J'ai assez mangé, merci.", 1], ['Hay jay !', 'هي جاي', 'Viens !'], ['Saga3 yaser !', 'صاقع ياسر', 'Il fait très froid !']] },
      { b: 'Bsa77tek !', ar: 'بصحتك', f: 'Bon appétit ! (à ta santé)' },
      { me: [['Ysallmek.', 'يسلمك', 'Merci à toi.', 1], ['Goum !', 'قوم', 'Lève-toi !'], ['Ma3lich.', 'ماعليش', "Ce n'est pas grave."]] }
    ] }
  ],
  grammar: [
    { t: 'Les pronoms', rows: [['naya / ana', 'je, moi'], ['inta', 'tu (homme)'], ['inti', 'tu (femme)'], ['houwa', 'il'], ['hiya', 'elle'], ['a7na', 'nous'], ['intouma', 'vous'], ['houma', 'ils, elles']] },
    { t: 'Le présent : kteb (écrire)', rows: [['nekteb', "j'écris"], ['tekteb', 'tu écris'], ['tektbi', 'tu écris (à une femme)'], ['yekteb', 'il écrit'], ['tekteb', 'elle écrit'], ['nektbou', 'nous écrivons'], ['tektbou', 'vous écrivez'], ['yektbou', 'ils écrivent']] },
    { t: 'Le passé : kteb (écrire)', rows: [['ktebt', "j'ai écrit / tu as écrit"], ['ktebti', 'tu as écrit (femme)'], ['kteb', 'il a écrit'], ['ketbet', 'elle a écrit'], ['ktebna', 'nous avons écrit'], ['ktebtou', 'vous avez écrit'], ['ketbou', 'ils ont écrit']] },
    { t: 'La négation : ma … ch', rows: [['nefhem → ma nefhemch', 'je comprends → je ne comprends pas'], ['fhemt → ma fhemtech', "j'ai compris → je n'ai pas compris"], ['3andi → ma 3andich', "j'ai → je n'ai pas"]] },
    { t: 'Être en train : rani…', rows: [['rani', 'je suis'], ['rak / raki', 'tu es (h. / f.)'], ['rah / raha', 'il est / elle est'], ['rana', 'nous sommes'], ['Rani labas.', 'Je vais bien.']] }
  ],
  sounds: [
    ['3', 'ع', "« 3ayn » : un son serré au fond de la gorge, comme si on retenait un « a »"], ['7', 'ح', 'un « h » soufflé fort, comme pour embuer une vitre'],
    ['kh', 'خ', 'la jota espagnole, le « ch » allemand de « Bach »'], ['gh', 'غ', 'le « r » français de « Paris »'],
    ['g', 'ق', 'au Souf, le « q » de l’arabe devient « g » : gal (il a dit), gahwa (café)'], ['ch', 'ش', '« ch » de « chat »'],
    ['th', 'ث', 'le « th » anglais de « think » : thlatha (trois)'], ['dh', 'ذ', 'le « th » anglais de « this » : hadha (celui-ci)'],
    ['D / T / S', 'ض ط ص', 'consonnes « lourdes » : la langue recule, la voix devient grave'], ['ou', 'و', '« ou » de « loup »'],
    ['lettre doublée', 'ّ', 'on appuie plus longtemps : 7achchana']
  ],
  soundsNote: `<p>Le parler du Souf est un parler bédouin, proche de l'accent tunisien et libyen. Il garde les sons « th » et « dh » de l'arabe ancien et prononce le « q » comme un « g ».</p><p>Les chiffres dans l'écriture latine remplacent des lettres arabes qui n'existent pas en français : c'est l'écriture des SMS algériens.</p>`
};
