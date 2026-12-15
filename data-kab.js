/* Kabyle (parler de Tizi Ouzou) — orthographe standard ; l'appli affiche l'écriture simplifiée et l'aide de prononciation.
   Item : [kabyle, français, note?] */
window.LANGS = window.LANGS || {};
LANGS.kab = {
  id: 'kab', name: 'Kabyle', native: 'Taqbaylit', place: 'Tizi Ouzou', dir: 'ltr', tts: null,
  greet: 'Azul', motif: 'kab',
  units: [
    { id: 'salut', title: 'Azul ! Saluer', sub: 'Bonjour, merci, au revoir',
      tip: `<p>On s'adresse différemment à un homme et à une femme. {{Ansuf yis-k}} (bienvenue, à un homme) devient {{Ansuf yis-m}} à une femme.</p><p>{{Azul}} sert à toute heure, entre amis comme avec les anciens.</p>`,
      items: [
        ['Azul', 'Bonjour, salut'], ['Sbaḥ lxir', 'Bonjour (le matin)'], ['Amek telliḍ ?', 'Comment vas-tu ?'],
        ['Labas, tanemmirt.', 'Ça va, merci.'], ['Tanemmirt', 'Merci'], ['Tanemmirt aṭas.', 'Merci beaucoup.'],
        ['Ulac aɣilif.', 'De rien, pas de souci.'], ['Ma ulac aɣilif', "S'il te plaît"], ['Semmeḥ-iyi.', 'Pardon, excuse-moi.'],
        ['Ansuf yis-k', 'Bienvenue (à un homme)', 'à une femme : ansuf yis-m'], ['Iḍ ameggaz.', 'Bonne nuit.'],
        ['Ar azekka.', 'À demain.'], ['Ar tufat.', 'À la prochaine.']
      ] },
    { id: 'moi', title: 'Qui es-tu ?', sub: 'Se présenter',
      tip: `<p>Les pronoms : {{nekk}} (moi), {{kečč}} (toi, homme), {{kemm}} (toi, femme), {{netta}} (lui), {{nettat}} (elle), {{nekkni}} (nous).</p><p>{{Isem-iw}} = mon nom. Le suffixe {{-iw}} veut dire « mon ».</p>`,
      items: [
        ['nekk', 'moi, je'], ['kečč', 'toi (homme)'], ['kemm', 'toi (femme)'], ['netta', 'lui, il'], ['nettat', 'elle'],
        ['Isem-iw Yidir.', "Je m'appelle Yidir."], ['Amek i k-qqaren ?', "Comment tu t'appelles ? (à un homme)", 'à une femme : amek i kem-qqaren ?'],
        ['Ansi i d-tekkiḍ ?', "D'où viens-tu ?"], ['Nekk seg Tizi Wezzu.', 'Je suis de Tizi Ouzou.'],
        ['Zedɣeɣ di Fransa.', "J'habite en France."], ['Fehmeɣ taqbaylit.', 'Je comprends le kabyle.'],
        ['Ssneɣ cwiṭ n teqbaylit.', 'Je connais un peu de kabyle.'], ['Bɣiɣ ad lemdeɣ taqbaylit.', 'Je veux apprendre le kabyle.']
      ] },
    { id: 'fam', title: 'Tawacult', sub: 'La famille',
      tip: `<p>{{baba}} veut déjà dire « mon père ». Pour « ton père » : {{baba-k}} (à un homme), {{baba-m}} (à une femme). « Son père » : {{baba-s}}.</p><p>{{Wagi d…}} = celui-ci, c'est… ; {{Tagi d…}} = celle-ci, c'est…</p>`,
      items: [
        ['baba', 'mon père', 'ton père : baba-k'], ['yemma', 'ma mère', 'ta mère : yemma-k'], ['gma', 'mon frère'], ['ultma', 'ma sœur'],
        ['mmi', 'mon fils'], ['yelli', 'ma fille'], ['argaz', 'homme, mari', 'pluriel : irgazen'], ['tameṭṭut', 'femme, épouse'],
        ['aqcic', 'garçon'], ['taqcict', 'fille (jeune)'], ['arraw', 'les enfants'], ['tawacult', 'la famille'],
        ['jeddi', 'mon grand-père'], ['ɛemmi', 'mon oncle paternel'], ['xali', 'mon oncle maternel'],
        ['Wagi d gma.', "Celui-ci, c'est mon frère."], ['Tagi d ultma.', "Celle-ci, c'est ma sœur."],
        ['Baba yella deg uxxam.', 'Mon père est à la maison.']
      ] },
    { id: 'nb', title: 'Les nombres', sub: 'Compter de 1 à 20',
      tip: `<p>Au quotidien, on compte avec les nombres d'origine arabe à partir de 3. Les nombres berbères existent aussi : {{yiwen, sin, kraḍ, kkuẓ, semmus}}… On les entend surtout à l'école et à la radio.</p><p>« 1 » et « 2 » s'accordent : {{yiwen}} / {{yiwet}}, {{sin}} / {{snat}}.</p>`,
      items: [
        ['yiwen', 'un', 'au féminin : yiwet'], ['sin', 'deux', 'au féminin : snat'], ['tlata', 'trois'], ['rebɛa', 'quatre'],
        ['xemsa', 'cinq'], ['setta', 'six'], ['sebɛa', 'sept'], ['tmanya', 'huit'], ['tesɛa', 'neuf'], ['ɛecra', 'dix'],
        ['ɛecrin', 'vingt'], ['Acḥal ?', 'Combien ?']
      ] },
    { id: 'tab', title: 'À table', sub: 'Manger et boire',
      tip: `<p>{{Bɣiɣ ad…}} = je veux… : {{Bɣiɣ ad sweɣ}} (je veux boire), {{Bɣiɣ ad ččeɣ}} (je veux manger).</p><p>Chez une famille kabyle, on te dira souvent {{Ečč !}} (mange !). Pour dire que tu n'as plus faim : {{Ṛwiɣ}}.</p>`,
      items: [
        ['aman', 'eau'], ['aɣrum', 'pain'], ['aksum', 'viande'], ['seksu', 'couscous'], ['ayefki', 'lait'], ['tamemt', 'miel'],
        ['zzit', 'huile'], ['lqahwa', 'café'], ['latay', 'thé'], ['tazart', 'figues sèches'], ['tiẓurin', 'raisin'], ['tamellalt', 'œuf'],
        ['Bɣiɣ ad sweɣ aman.', "Je veux boire de l'eau."], ['Bɣiɣ ad ččeɣ.', 'Je veux manger.'],
        ['Fk-iyi aɣrum, ma ulac aɣilif.', "Donne-moi du pain, s'il te plaît."], ['Tanemmirt, ṛwiɣ.', "Merci, j'ai assez mangé."]
      ] },
    { id: 'lieu', title: 'Axxam d taddart', sub: 'La maison et le village',
      tip: `<p>Après une préposition ou un verbe, le nom change parfois de forme : {{axxam}} → {{deg uxxam}} (dans la maison). C'est l'« état d'annexion », très fréquent en kabyle.</p>`,
      items: [
        ['axxam', 'maison', 'pluriel : ixxamen'], ['tabburt', 'porte'], ['taddart', 'village'], ['tamdint', 'ville'],
        ['abrid', 'route, chemin'], ['adrar', 'montagne', 'pluriel : idurar'], ['asif', 'rivière'], ['tala', 'fontaine'],
        ['iger', 'champ'], ['tajmaɛt', 'assemblée du village'], ['da', 'ici'], ['dihin', 'là-bas'],
        ['Anda yella uxxam-ik ?', 'Où est ta maison ? (à un homme)'], ['Zedɣeɣ di taddart.', "J'habite au village."]
      ] },
    { id: 'corps', title: 'Le corps', sub: 'Tête, mains, cœur',
      tip: `<p>Beaucoup de noms du corps ont un pluriel irrégulier : {{tiṭ}} (œil) → {{allen}} (yeux), {{afus}} (main) → {{ifassen}} (mains).</p>`,
      items: [
        ['aqerru', 'tête'], ['tiṭ', 'œil', 'les yeux : allen'], ['ameẓẓuɣ', 'oreille'], ['aqemmuc', 'bouche'], ['afus', 'main', 'les mains : ifassen'],
        ['aḍar', 'pied'], ['ul', 'cœur'], ['tuɣmas', 'dents'], ['acebbub', 'cheveux'], ['aɛebbuḍ', 'ventre']
      ] },
    { id: 'tps', title: 'Le temps', sub: "Aujourd'hui, demain",
      tip: `<p>{{ass}} = jour ; {{ass-a}} = aujourd'hui (« ce jour »). Le {{-a}} final veut dire « ce, cette ».</p>`,
      items: [
        ['ass-a', "aujourd'hui"], ['iḍelli', 'hier'], ['azekka', 'demain'], ['tura', 'maintenant'], ['ass', 'jour'], ['iḍ', 'nuit'],
        ['taṣebḥit', 'matin'], ['tameddit', 'soir, après-midi'], ['ddurt', 'semaine'], ['aggur', 'mois, lune'], ['aseggas', 'année'],
        ['Ad nemlil azekka.', 'On se voit demain.'], ['Acu txeddmeḍ ass-a ?', "Qu'est-ce que tu fais aujourd'hui ?"]
      ] },
    { id: 'verb', title: 'Agis !', sub: 'Les ordres du quotidien',
      tip: `<p>L'impératif, c'est la forme de base du verbe : {{ečč}} (mange), {{sew}} (bois). À plusieurs personnes, on ajoute {{-t}} : {{ečč-et}} (mangez).</p>`,
      items: [
        ['ečč', 'mange !'], ['sew', 'bois !'], ['ruḥ', 'va ! pars !'], ['as-d', 'viens !'], ['qqim', 'assieds-toi ! reste !'], ['kker', 'lève-toi !'],
        ['ini', 'dis !'], ['sel', 'écoute !'], ['wali', 'regarde !'], ['xdem', 'fais ! travaille !'], ['ɣer', 'lis ! étudie !'], ['aru', 'écris !'],
        ['awi-d', 'apporte !'], ['ṭṭes', 'dors !'], ['hdeṛ', 'parle !'], ['kcem', 'entre !'], ['ffeɣ', 'sors !'], ['Qqim da !', 'Assieds-toi ici !']
      ] },
    { id: 'souk', title: 'Au marché', sub: 'Acheter, compter',
      tip: `<p>{{yella}} = il y a ; {{ulac}} = il n'y a pas. {{Yella waman ?}} : y a-t-il de l'eau ? Remarque {{aman}} → {{waman}} après le verbe.</p>`,
      items: [
        ['Acḥal i yeswa ?', 'Combien ça coûte ?'], ['Yeɣla aṭas !', "C'est trop cher !"], ['aṭas', 'beaucoup'], ['cwiṭ', 'un peu'],
        ['idrimen', 'argent'], ['Ur sɛiɣ ara idrimen.', "Je n'ai pas d'argent."], ['Fk-iyi yiwet n lqahwa.', 'Donne-moi un café.'],
        ['Yella waman ?', "Y a-t-il de l'eau ?"], ['Ulac aman.', "Il n'y a pas d'eau."], ['Ih', 'oui'], ['Ala', 'non']
      ] },
    { id: 'comp', title: 'Comprendre', sub: 'Poser des questions',
      tip: `<p>Le mot interrogatif est souvent suivi de {{i}} : {{Amek i k-qqaren ?}}, {{Ansi i d-tekkiḍ ?}}</p><p>La négation entoure le verbe : {{ur … ara}}. {{Fehmeɣ}} → {{Ur fhimeɣ ara}}.</p>`,
      items: [
        ['acu ?', 'quoi ?'], ['anwa ?', 'qui ? (homme)', 'pour une femme : anta ?'], ['anda ?', 'où ?'], ['ansi ?', "d'où ?"], ['melmi ?', 'quand ?'],
        ['amek ?', 'comment ?'], ['acimi ?', 'pourquoi ?'], ['Ur fhimeɣ ara.', 'Je ne comprends pas.'], ['Ur ẓriɣ ara.', 'Je ne sais pas.'],
        ['Ɛawed, ma ulac aɣilif.', "Répète, s'il te plaît."], ['S ttawil, ma ulac aɣilif.', "Plus doucement, s'il te plaît."],
        ['Amek i qqaren « merci » s teqbaylit ?', 'Comment dit-on « merci » en kabyle ?'], ['Hdeṛ s teqbaylit !', 'Parle en kabyle !']
      ] },
    { id: 'adj', title: 'Couleurs et qualités', sub: 'Décrire les choses',
      tip: `<p>Les adjectifs se mettent au féminin comme les noms : {{ameqqran}} → {{tameqqrant}} (grande), {{amellal}} → {{tamellalt}} (blanche).</p>`,
      items: [
        ['ameqqran', 'grand'], ['amecṭuḥ', 'petit'], ['acebḥan', 'beau', 'belle : tacebḥant'], ['ajdid', 'nouveau'], ['aqdim', 'vieux (objet)'],
        ['amellal', 'blanc'], ['aberkan', 'noir'], ['azeggaɣ', 'rouge'], ['awraɣ', 'jaune'], ['azegzaw', 'vert, bleu'],
        ['Yelha.', "C'est bien, c'est bon."], ['Ur yelhi ara.', "Ce n'est pas bien."], ['Yeḥma lḥal.', 'Il fait chaud.'], ['Yella usemmiḍ.', 'Il fait froid.']
      ] },
    { id: 'tamurt', title: 'Tamurt', sub: 'Saisons et nature de Kabylie',
      tip: `<p>{{tamurt}} veut dire « le pays » : pour un Kabyle, c'est la Kabylie. On dit {{ad ruḥeɣ ɣer tmurt}} : je vais au pays.</p>`,
      items: [
        ['tamurt', 'le pays (natal)'], ['tafsut', 'printemps'], ['anebdu', 'été'], ['amwan', 'automne'], ['tagrest', 'hiver'],
        ['tafukt', 'soleil'], ['ageffur', 'pluie'], ['adfel', 'neige'], ['azemmur', 'olivier, olives'], ['zzit n uzemmur', "huile d'olive"],
        ['Yekkat ugeffur.', 'Il pleut.'], ['Ad ruḥeɣ ɣer tmurt.', 'Je vais au pays.']
      ] }
  ],
  dialogues: [
    { id: 'd1', title: 'Rencontre au village', sub: 'Un voisin te salue', lines: [
      { b: 'Azul ! Amek telliḍ ?', f: 'Bonjour ! Comment vas-tu ?' },
      { me: [['Labas, tanemmirt.', 'Ça va, merci.', 1], ['Ar azekka.', 'À demain.'], ['Iḍ ameggaz.', 'Bonne nuit.']] },
      { b: 'Amek i k-qqaren ?', f: "Comment tu t'appelles ?" },
      { me: [['Isem-iw Yidir.', "Je m'appelle Yidir.", 1], ['Ur ẓriɣ ara.', 'Je ne sais pas.'], ['Yeɣla aṭas !', "C'est trop cher !"]] },
      { b: 'Ansi i d-tekkiḍ ?', f: "D'où viens-tu ?" },
      { me: [['Nekk seg Tizi Wezzu.', 'Je suis de Tizi Ouzou.', 1], ['Bɣiɣ ad ččeɣ.', 'Je veux manger.'], ['Ulac aman.', "Il n'y a pas d'eau."]] },
      { b: 'Ansuf yis-k !', f: 'Bienvenue !' },
      { me: [['Tanemmirt aṭas !', 'Merci beaucoup !', 1], ['Acḥal ?', 'Combien ?'], ['Ur fhimeɣ ara.', 'Je ne comprends pas.']] }
    ] },
    { id: 'd2', title: 'À table chez yemma', sub: 'Repas en famille', lines: [
      { b: 'Acu tebɣiḍ ?', f: "Qu'est-ce que tu veux ?" },
      { me: [['Bɣiɣ ad ččeɣ.', 'Je veux manger.', 1], ['Ad nemlil azekka.', 'On se voit demain.'], ['Ur sɛiɣ ara idrimen.', "Je n'ai pas d'argent."]] },
      { b: 'Qqim ! Ečč, ečč !', f: 'Assieds-toi ! Mange, mange !' },
      { me: [['Tanemmirt, a yemma.', 'Merci, maman.', 1], ['Ffeɣ !', 'Sors !'], ['Acimi ?', 'Pourquoi ?']] },
      { b: 'Tebɣiḍ aman ?', f: "Tu veux de l'eau ?" },
      { me: [['Ih, ma ulac aɣilif.', "Oui, s'il te plaît.", 1], ['Ala, ur fhimeɣ ara.', 'Non, je ne comprends pas.'], ['Acḥal i yeswa ?', 'Combien ça coûte ?']] },
      { b: 'Yelha seksu ?', f: 'Le couscous est bon ?' },
      { me: [['Ih, yelha aṭas !', 'Oui, il est très bon !', 1], ['Yeɣla aṭas !', "C'est trop cher !"], ['Ar tufat.', 'À la prochaine.']] },
      { b: 'Ečč cwiṭ nniḍen !', f: 'Mange encore un peu !' },
      { me: [['Tanemmirt, ṛwiɣ.', "Merci, j'ai assez mangé.", 1], ['Azul !', 'Bonjour !'], ['Anda yella baba ?', 'Où est mon père ?']] }
    ] },
    { id: 'd3', title: 'Je ne comprends pas', sub: 'Faire répéter', lines: [
      { b: 'Acu txeddmeḍ ass-a ?', f: "Qu'est-ce que tu fais aujourd'hui ?" },
      { me: [['Ur fhimeɣ ara. Ɛawed, ma ulac aɣilif.', "Je ne comprends pas. Répète, s'il te plaît.", 1], ['Tanemmirt aṭas.', 'Merci beaucoup.'], ['Iḍ ameggaz.', 'Bonne nuit.']] },
      { b: 'Acu… txeddmeḍ… ass-a ?', f: "Qu'est-ce que… tu fais… aujourd'hui ?" },
      { me: [['Ad ruḥeɣ ɣer taddart.', 'Je vais au village.', 1], ['Ur sɛiɣ ara idrimen.', "Je n'ai pas d'argent."], ['Yella usemmiḍ.', 'Il fait froid.']] },
      { b: 'Ad nemlil azekka ?', f: 'On se voit demain ?' },
      { me: [['Ih, ar azekka !', 'Oui, à demain !', 1], ['Ala, yelha.', "Non, c'est bien."], ['Semmeḥ-iyi.', 'Pardon.']] }
    ] },
    { id: 'd4', title: 'Au marché de Tizi', sub: 'Acheter des figues', lines: [
      { b: 'Azul ! Acu tebɣiḍ ?', f: 'Bonjour ! Que veux-tu ?' },
      { me: [['Bɣiɣ tazart.', 'Je veux des figues sèches.', 1], ['Ur ẓriɣ ara.', 'Je ne sais pas.'], ['Ṭṭes !', 'Dors !']] },
      { b: 'Ih, tella. Tazart n tmurt !', f: 'Oui, il y en a. Des figues du pays !' },
      { me: [['Acḥal i teswa ?', 'Combien elles coûtent ?', 1], ['Anda yella uxxam-ik ?', 'Où est ta maison ?'], ['Iḍ ameggaz.', 'Bonne nuit.']] },
      { b: 'Rebɛa.', f: 'Quatre (cents dinars).' },
      { me: [['Yeɣla aṭas !', "C'est trop cher !", 1], ['Yeḥma lḥal.', 'Il fait chaud.'], ['Ansuf yis-k.', 'Bienvenue.']] },
      { b: 'Ulac aɣilif, tlata.', f: "Pas de souci, trois (cents)." },
      { me: [['Yelha, tanemmirt !', "C'est bien, merci !", 1], ['Ala, ur yelhi ara.', "Non, ce n'est pas bien."], ['Ad ruḥeɣ.', "Je m'en vais."]] }
    ] }
  ],
  grammar: [
    { t: 'Les pronoms', rows: [['nekk', 'je, moi'], ['kečč', 'tu (homme)'], ['kemm', 'tu (femme)'], ['netta', 'il'], ['nettat', 'elle'], ['nekkni', 'nous'], ['kenwi', 'vous (hommes)'], ['kennemti', 'vous (femmes)'], ['nutni', 'ils'], ['nutenti', 'elles']] },
    { t: 'Mon, ton, son', rows: [['axxam-iw', 'ma maison'], ['axxam-ik', 'ta maison (à un homme)'], ['axxam-im', 'ta maison (à une femme)'], ['axxam-is', 'sa maison'], ['axxam-nneɣ', 'notre maison'], ['axxam-nwen', 'votre maison (h.)'], ['axxam-nsen', 'leur maison (h.)']] },
    { t: 'Négation : ur … ara', rows: [['fehmeɣ → ur fhimeɣ ara', 'je comprends → je ne comprends pas'], ['yexdem → ur yexdim ara', "il a travaillé → il n'a pas travaillé"], ['yelha → ur yelhi ara', "c'est bien → ce n'est pas bien"]] },
    { t: 'Masculin et féminin', rows: [['aqcic → taqcict', 'garçon → fille'], ['amellal → tamellalt', 'blanc → blanche'], ['aqbayli → taqbaylit', 'un Kabyle → une Kabyle / la langue']] }
  ],
  conj: {
    persons: ['nekk', 'kečč', 'kemm', 'netta', 'nettat', 'nekkni', 'kenwi', 'kennemti', 'nutni', 'nutenti'],
    tenses: { acc: 'Accompli (passé)', ina: 'Inaccompli (habitude, en cours)', fut: 'Futur' },
    verbs: {
      'ruḥ – aller': { acc: 'ruḥeɣ truḥeḍ truḥeḍ yeruḥ teruḥ nruḥ truḥem truḥemt ruḥen ruḥent', fut: 'ad·ruḥeɣ ad·truḥeḍ ad·truḥeḍ ad·yeruḥ ad·teruḥ ad·nruḥ ad·truḥem ad·truḥemt ad·ruḥen ad·ruḥent' },
      'xdem – faire, travailler': { acc: 'xedmeɣ txedmeḍ txedmeḍ yexdem texdem nexdem txedmem txedmemt xedmen xedment', ina: 'xeddmeɣ txeddmeḍ txeddmeḍ ixeddem txeddem nxeddem txeddmem txeddmemt xeddmen xeddment', fut: 'ad·xedmeɣ ad·txedmeḍ ad·txedmeḍ ad·yexdem ad·texdem ad·nexdem ad·txedmem ad·txedmemt ad·xedmen ad·xedment' },
      'ečč – manger': { acc: 'ččiɣ teččiḍ teččiḍ yečča tečča nečča teččam teččamt ččan ččant', fut: 'ad·ččeɣ ad·teččeḍ ad·teččeḍ ad·yečč ad·tečč ad·nečč ad·teččem ad·teččemt ad·ččen ad·ččent' },
      'sew – boire': { acc: 'swiɣ teswiḍ teswiḍ yeswa teswa neswa teswam teswamt swan swant', fut: 'ad·sweɣ ad·tesweḍ ad·tesweḍ ad·yesu ad·tesu ad·nesu ad·teswem ad·teswemt ad·swen ad·swent' },
      'bɣu – vouloir': { acc: 'bɣiɣ tebɣiḍ tebɣiḍ yebɣa tebɣa nebɣa tebɣam tebɣamt bɣan bɣant' },
      'ini – dire': { acc: 'niɣ tenniḍ tenniḍ yenna tenna nenna tennam tennamt nnan nnant', fut: 'ad·iniɣ ad·tiniḍ ad·tiniḍ ad·yini ad·tini ad·nini ad·tinim ad·tinimt ad·inin ad·inint' },
      'as – venir': { acc: 'usiɣ-d tusiḍ-d tusiḍ-d yusa-d tusa-d nusa-d tusam-d tusamt-d usan-d usant-d', fut: 'ad·d-aseɣ ad·d-taseḍ ad·d-taseḍ ad·d-yas ad·d-tas ad·d-nas ad·d-tasem ad·d-tasemt ad·d-asen ad·d-asent' }
    }
  },
  sounds: [
    ['t', 'th', 'le « th » anglais de « think » : tanemmirt → thanemmirth'], ['tt', 'ts', '« ts » de « tsar » : ttu → tsou'],
    ['d', 'dh', 'le « th » anglais de « this » : abrid → avridh'], ['b', 'v doux', 'lèvres presque fermées : taqbaylit → thaqvaylith'],
    ['k', 'k soufflé', 'proche du « ch » allemand de « ich »'], ['g', 'g très doux', 'presque un « y » : argaz'],
    ['zz', 'dz', 'Tizi Wezzu → thizi wedzou'], ['gh (ɣ)', 'r grasseyé', 'le « r » français de « Paris »'],
    ['kh (x)', 'kh', 'la jota espagnole, « Bach » en allemand'], ['3 (ɛ)', 'ɛ', 'le « ع » arabe, serré au fond de la gorge'],
    ['h (ḥ)', 'h soufflé', 'un « h » fort, comme pour embuer une vitre'], ['q', 'q', 'un « k » tout au fond de la gorge'],
    ['u', 'ou', '« ou » de « loup »'], ['e', 'e bref', 'très court, presque muet']
  ],
  soundsNote: `<p>À Tizi Ouzou, plusieurs consonnes s'adoucissent : c'est pour ça que les mots ne sonnent pas comme on les lit. Après <b>n</b> ou <b>l</b>, t et d restent durs (tamellalt → thamellalt). Les mots venus de l'arabe (lqahwa, latay…) ne s'adoucissent pas.</p><p><b>Majuscules</b> dans l'aide (D, T, Z, S, R) : consonne « lourde », la langue recule et la voix devient plus grave.</p>`
};
