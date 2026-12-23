# Racines

Appli personnelle, gratuite et sans publicité, pour apprendre le kabyle, l'arabe du Souf, l'arabe littéraire et le Coran.

## Sources et licences

- Texte du Coran et police : King Fahd Complex for the Printing of the Holy Qur'an (KFGQPC, lecture de Ḥafs). Texte comparé verset par verset à Tanzil (tanzil.net).
- Analyse mot à mot : Quranic Arabic Corpus. Annotations du tajwid : quran-tajweed (CC BY 4.0).
- Récitation : Mahmoud Khalil Al-Ḥuṣarî (everyayah.com) ; mots isolés : quran.com.
- Reconnaissance de la récitation : modèle Tilawi (yousifgamalo/quran-asr-onnx, CC BY-NC 4.0, usage non commercial), requantifié ; transformers.js et ONNX Runtime Web.
- Voix kabyles : Tatoeba (CC BY / CC BY-NC, crédits dans l'appli), Mozilla Common Voice (CC0) ; voix de synthèse : Meta MMS (CC BY-NC 4.0).

## Design « Tapis clair » (V19)
- `rug.js` tisse les tapis à partir de la progression ; `tapis.css` porte les couleurs, les formes et les lettres ; `maj.js` gère la mise à jour au lancement.
- Texte : Figtree (SIL Open Font License 1.1). Titres : Almendra (SIL OFL 1.1).
- L'ancien design (V18) est gardé dans `ancien/` et sur la branche `ancien-design`.

Traduction française (`mushaf/fr`, champ f) : Muhammad Hamidullah, QuranEnc.com (french_hameedullah v1.0.0). Phonétique (champ t) : générée pour Racines à partir du texte vocalisé.

Plan des pages du moushaf (`mushaf/pages.json`) : dérivé de @quran.ws/text (CC BY 4.0), d'après les fichiers du Complexe du Roi Fahd (KFGQPC).
