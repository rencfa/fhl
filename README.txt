FHL Consultants - Guide d'intégration du site statique
=====================================================

1. Arborescence des URLs propres (chaque page dispose de son dossier avec index.html) :
   - /                          -> index.html
   - /a-propos/                 -> a-propos/index.html
   - /coaching-et-formation/    -> coaching-et-formation/index.html
   - /references/               -> references/index.html
   - /psychanalyse-active/      -> psychanalyse-active/index.html
   - /slam-analyse/             -> slam-analyse/index.html
   - /cycle-des-reves/          -> cycle-des-reves/index.html
   - /medias/                   -> medias/index.html
   - /medias/presse/            -> medias/presse/index.html
   - /medias/videos/            -> medias/videos/index.html
   - /livres/                   -> livres/index.html
   - /blog/                     -> blog/index.html
   - /contact/                  -> contact/index.html

2. Dossiers médias à alimenter avant mise en production :
   - /assets/img/covers/ :
     * FHL-APropos.jpg (recommandé : redimensionner à 2000px de large max, < 250 Ko)
     * FHL-Coaching.jpg
     * FHL-References.jpg
     * FHL-PsychanalyseActive.jpg
     * FHL-SlamAnalyse.jpg
     * FHL-Reves.jpg
     * FHL-Medias.jpg
     * FHL-Presse.jpg
     * FHL-Videos.jpg
     * FHL-Livres.jpg
     * FHL-Blog.jpg
   - /assets/img/portraits/ :
     * reflechie-veste-674x960.jpeg
   - /assets/img/livres/ :
     * La-Femme-qui-ne-se-souvenait-plus-de-ses-reves.jpeg
     * La-Femme-qui-ne-se-souvenait-plus-de-ses-reves-198x300.jpeg
     * Pour-un-coaching-sans-outil.jpg
     * 9782416005213_internet_w290.jpeg
     * PratiquesApprocheNarrative-194x300.jpeg
     * 51TbdJxBWfL._SX326_BO1204203200_.jpg
     * ElanChangeVies-198x300.jpg
     * Enquete-sur-les-liberateurs-d-energie.jpg
     * FemmeManagerSpecimenAvenir-199x300.jpg
     * OmbresSolaires-214x300.jpg
     * CapHornElle-212x300.jpg
     * Vanilla-212x300.jpg
     * RapportConfidentiel-214x300.jpg
   - /assets/img/references/ :
     * logo-01.png à logo-12.png (format 300x300)
   - /assets/pdf/presse/ :
     * article-001.pdf à article-108.pdf (ou renommer selon vos slugs PDF)

3. Formulaire de contact (/contact/index.html) :
   - Brancher l'attribut action="..." de la balise <form> vers votre endpoint (Formspree, Netlify Forms, Brevo ou script PHP serveur).
