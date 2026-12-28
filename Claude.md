# Cahier des charges --- Portfolio de Simon DUCHANAUD

## 1. Mission

Concevoir et développer un portfolio personnel moderne, élégant,
accessible et responsive pour **Simon DUCHANAUD**, étudiant en
cybersécurité.

Le site doit présenter le profil, les compétences, les certifications et
surtout les projets de manière professionnelle et compréhensible par
deux publics :

-   les recruteurs RH, qui doivent pouvoir comprendre rapidement le
    profil, les objectifs et la valeur des réalisations ;
-   les recruteurs et professionnels techniques, qui doivent pouvoir
    approfondir les projets, les outils utilisés et les choix
    techniques.

Le résultat ne doit pas ressembler à un template générique de
développeur, ni à un site caricatural de « hacker ». Éviter les codes
visuels trop clichés de la cybersécurité : pluie de code Matrix, crânes,
cadenas omniprésents, terminaux décoratifs, fonds saturés de lignes de
code et effets agressifs.

**Priorité absolue :** le site doit être entièrement statique, gratuit à
héberger et compatible avec GitHub Pages. Aucun backend, aucune base de
données distante obligatoire, aucun service payant, aucune API
nécessitant une clé payante.

Le développement doit être réalisé **étape par étape**, avec une
validation à chaque grande phase. Ne pas essayer de tout construire en
une seule passe.

------------------------------------------------------------------------

## 2. Identité et positionnement

-   **Nom affiché :** Simon DUCHANAUD
-   **Monogramme :** SD
-   **Intitulé :** Étudiant en cybersécurité
-   **Positionnement :** profil junior, curieux, motivé et polyvalent ;
    capable d'aborder des sujets techniques tout en les expliquant
    clairement.
-   **Objectif professionnel :** recherche d'une alternance en
    cybersécurité pour la rentrée de septembre 2027.
-   **Rythme d'alternance :** 2 semaines en entreprise / 1 semaine à
    l'école.

Le ton éditorial doit être humain, professionnel, clair et accessible.
Ne pas surjouer l'expertise ni utiliser des formulations
grandiloquentes. Ne pas présenter le profil comme un expert confirmé.

Le site doit faire comprendre que la cybersécurité est un domaine
technique, mais que son auteur sait vulgariser, communiquer et rendre
ses réalisations compréhensibles.

### Photographie

Prévoir un emplacement pour une photographie professionnelle sur la page
d'accueil. La photo sera fournie ultérieurement. Ne pas inventer ni
générer une photographie réaliste de la personne.

Prévoir un visuel de remplacement élégant si aucune photo n'est
disponible : composition abstraite, forme graphique ou illustration
sobre. Ne jamais afficher une image cassée.

### Logo

Prévoir un monogramme « SD ». Un monogramme graphique fusionnant les
deux lettres peut être utilisé s'il améliore réellement l'identité
visuelle. À défaut, privilégier une typographie simple et soignée. Ne
pas créer un symbole complexe ou un logo cyber cliché.

------------------------------------------------------------------------

## 3. Direction artistique

### Références et intention

La direction visuelle doit combiner :

1.  Une page d'accueil éditoriale, asymétrique et très design, inspirée
    des portfolios personnels modernes à écran partagé.
2.  Une galerie de projets sombre, organisée en cartes combinant image
    et texte.
3.  Une présentation globale sobre, avec une forte attention portée à la
    typographie, aux espacements, aux alignements et à la hiérarchie
    visuelle.

Le site doit être suffisamment distinctif pour être mémorable, mais
rester élégant, lisible et rassurant pour un recruteur non technique.

### Palette

Utiliser une palette cohérente autour de :

-   Magenta : `#D4145A` --- couleur d'accent principale.
-   Noir profond : `#111116` --- surfaces sombres.
-   Fond sombre secondaire : `#191B2A`.
-   Blanc cassé : `#F0F0EE` --- surfaces claires.
-   Gris : `#92929A` --- textes secondaires et éléments neutres.

Le magenta doit être utilisé avec mesure : liens, états actifs, petits
détails, boutons principaux et éléments graphiques. Éviter les aplats
magenta trop importants.

### Typographie

Choisir une combinaison moderne et lisible, par exemple :

-   Titres : Space Grotesk ou une alternative similaire.
-   Corps de texte : Inter ou une alternative similaire.

Limiter le nombre de familles typographiques. Soigner les tailles, les
graisses, les interlignages et la longueur des lignes.

### Thèmes clair et sombre

Prévoir un sélecteur de thème clair/sombre accessible depuis la
navigation. Les deux thèmes doivent être conçus et testés comme de
véritables thèmes, et non comme une simple inversion des couleurs.

Respecter la préférence système au premier chargement si aucun choix n'a
encore été fait. Le choix de thème peut être conservé localement dans le
navigateur (`localStorage`), sans cookie ni service externe.

### À éviter

-   Esthétique « hacker » caricaturale.
-   Terminal décoratif ou faux code en arrière-plan.
-   Animations permanentes sans utilité.
-   Dégradés et effets lumineux excessifs.
-   Cartes surchargées.
-   Texte trop petit ou contrastes insuffisants.
-   Barres de progression de compétences exprimées en pourcentages
    arbitraires.
-   Icônes décoratives sans fonction.

------------------------------------------------------------------------

## 4. Architecture générale du site

Le site doit être un **one-page** avec navigation par ancres et
défilement fluide. Les projets pourront ouvrir des modales détaillées,
sans navigation vers un backend ou une application séparée.

Ordre recommandé des sections :

1.  Navigation / en-tête
2.  Hero / présentation principale
3.  Certifications mises en avant
4.  About
5.  Projects
6.  Skills
7.  Formation et parcours
8.  Contact
9.  Pied de page

L'ordre exact peut être ajusté si cela améliore le parcours utilisateur,
mais les projets doivent rester la section centrale et la plus
développée du site.

### Navigation

Prévoir une navigation claire avec les entrées suivantes :

-   Home
-   Projects
-   About
-   Skills
-   Contact

Sur ordinateur, la navigation peut être fixe ou sticky, avec un
comportement discret. Sur mobile, prévoir un menu compact et accessible.

Ajouter un bouton de téléchargement du CV dans la zone supérieure de la
page, idéalement à gauche ou à proximité du monogramme, conformément à
la référence de composition. Le fichier PDF sera fourni ultérieurement.
Prévoir un chemin de fichier facilement modifiable et un état de
remplacement si le CV n'est pas encore présent.

Le changement de langue et le changement de thème doivent être
accessibles sans encombrer la navigation.

------------------------------------------------------------------------

## 5. Hero --- page d'accueil

Créer une section d'accueil forte, élégante et asymétrique, inspirée de
la référence de portfolio à écran partagé :

-   composition en deux zones ;
-   une zone claire avec le texte principal ;
-   une zone sombre avec le portrait ou le visuel de remplacement ;
-   séparation diagonale ou géométrique maîtrisée ;
-   typographie imposante ;
-   beaucoup d'espace négatif ;
-   adaptation soignée sur mobile.

Contenu à prévoir :

-   « Bonjour, je suis » / équivalent traduit ;
-   « Simon DUCHANAUD » ;
-   « Étudiant en cybersécurité » ;
-   une courte accroche humaine et accessible ;
-   liens LinkedIn et GitHub sous forme d'icônes clairement
    identifiables ;
-   bouton de téléchargement du CV ;
-   indication de disponibilité pour une alternance.

### Recherche d'alternance

Afficher de manière visible mais discrète un encart ou badge :

-   Recherche d'alternance en cybersécurité
-   Septembre 2027
-   Rythme : 2 semaines en entreprise / 1 semaine à l'école

Traduire cet élément dans les trois langues.

### Réseaux sociaux

Prévoir des liens configurables vers :

-   LinkedIn
-   GitHub

Les URL seront fournies ultérieurement. Utiliser des placeholders
clairement identifiés dans la configuration, sans inventer d'URL.

### Certifications sous le hero

Prévoir une rangée de logos de certifications sous la présentation et à
proximité des liens sociaux, dans l'esprit de la référence. Les logos
seront fournis ultérieurement.

-   Afficher uniquement les certifications réellement renseignées.
-   Ne pas créer de fausses certifications ni de logos fictifs.
-   Prévoir un affichage responsive.
-   Les logos doivent être cliquables si une URL de vérification ou une
    page officielle est renseignée.
-   Prévoir une infobulle ou une modale légère avec le nom, l'organisme
    et la date si ces informations existent.

------------------------------------------------------------------------

## 6. Section About

Créer une section « À propos » qui présente le parcours et la
personnalité de manière accessible.

Prévoir des champs de contenu pour :

-   présentation personnelle ;
-   parcours scolaire et formations ;
-   centres d'intérêt professionnels ;
-   motivations ;
-   approche de la cybersécurité ;
-   qualités humaines et méthode de travail ;
-   objectif professionnel.

Le contenu détaillé sera fourni ultérieurement. En attendant, utiliser
des textes de démonstration explicitement identifiés comme placeholders.
Ne pas inventer d'établissement, d'expérience, de diplôme, de
certification ou de compétence.

La rédaction doit privilégier des phrases courtes, naturelles et
compréhensibles par un public non technique.

------------------------------------------------------------------------

## 7. Section Projects --- section principale

C'est la partie la plus importante du portfolio.

### Catégories

Prévoir les catégories suivantes :

1.  Réseau & Infrastructure
2.  SOC & Blue Team
3.  Pentest & Red Team
4.  Intelligence artificielle
5.  Systèmes & Linux
6.  Développement & Automatisation
7.  Cloud & DevSecOps
8.  Gouvernance & GRC

Les catégories doivent être centralisées dans les données afin de
pouvoir être modifiées facilement. Les modules de cours et les
éventuelles catégories supplémentaires seront fournis ultérieurement.

### Grille de projets

Prévoir une grille responsive de cartes. Sur ordinateur, utiliser
idéalement trois colonnes lorsque la largeur le permet, deux colonnes
sur tablette et une colonne sur mobile.

Chaque carte doit comporter :

-   au moins une image illustrative ;
-   le titre du projet ;
-   une description courte et vulgarisée ;
-   la catégorie ;
-   la provenance du projet ;
-   quelques logiciels, outils ou technologies associés ;
-   une action « Voir le projet » ou équivalent.

La carte doit mélanger image et texte, dans un style proche de la
référence fournie : image en haut, informations en dessous, fond sombre
ou surface contrastée, coins légèrement arrondis et détails magenta.

Les images doivent avoir un ratio cohérent, être recadrées proprement et
ne pas déformer leur contenu. Prévoir un visuel de remplacement local si
une image manque.

### Origine du projet

Chaque projet doit obligatoirement avoir une provenance parmi :

-   `Pro` --- projet professionnel ;
-   `Perso` --- projet personnel ;
-   `École` --- projet réalisé dans le cadre scolaire.

Cette information doit être visible sur la carte sous forme de badge
sobre. Ne pas confondre provenance et catégorie.

### Filtres

Prévoir :

-   un filtre « Tous » ;
-   un filtre par catégorie ;
-   une sélection multiple permettant d'afficher plusieurs catégories
    simultanément ;
-   un moyen clair de retirer un filtre ;
-   un bouton de réinitialisation des filtres.

Les filtres doivent fonctionner ensemble avec la recherche textuelle. Le
comportement doit être prévisible : les projets affichés doivent
correspondre à la recherche et aux catégories sélectionnées.

### Barre de recherche

La recherche doit analyser simultanément :

-   titre du projet ;
-   description ;
-   catégorie ;
-   logiciels et outils ;
-   technologies ;
-   mots-clés.

Prévoir un champ de recherche accessible, avec un placeholder traduit,
un bouton d'effacement et un état vide clair lorsqu'aucun résultat ne
correspond.

### Modales de détail

Au clic sur une carte, ouvrir une modale accessible et scrollable. Elle
doit afficher au minimum :

-   titre du projet ;
-   image principale ;
-   provenance : Pro / Perso / École ;
-   catégorie ;
-   courte présentation non technique ;
-   objectifs du projet ;
-   liste des logiciels et outils utilisés ;
-   lien vers le dépôt GitHub si disponible ;
-   éventuels liens complémentaires si disponibles.

Ne pas ajouter de longues explications techniques par défaut. La
présentation doit rester accessible à une personne qui ne travaille pas
dans l'informatique.

La modale doit :

-   être fermable avec un bouton visible ;
-   être fermable avec la touche Échap ;
-   permettre le défilement de son contenu sans faire défiler la page
    arrière ;
-   être utilisable au clavier ;
-   gérer correctement le focus ;
-   être adaptée aux petits écrans ;
-   ne pas provoquer de débordement horizontal.

### Gestion simple des projets

L'ajout d'un projet doit être simple et ne doit pas nécessiter de
modifier les composants visuels.

Créer un fichier de données centralisé, par exemple
`src/data/projects.js`, avec une structure claire. Chaque projet doit
contenir au minimum :

-   identifiant stable ;
-   slug ;
-   catégorie ;
-   provenance ;
-   titre traduit ;
-   description courte traduite ;
-   présentation traduite ;
-   objectifs traduits ;
-   liste d'outils ;
-   image ;
-   texte alternatif de l'image ;
-   URL GitHub facultative ;
-   liens complémentaires facultatifs ;
-   mots-clés.

Prévoir une validation des données ou des valeurs par défaut afin qu'un
projet incomplet ne casse pas l'affichage.

Ne pas inventer de vrais projets. Les exemples éventuellement
nécessaires au développement doivent être clairement signalés comme
données fictives de démonstration et faciles à remplacer ou supprimer.

------------------------------------------------------------------------

## 8. Section Skills

Créer une section de compétences avec un **diagramme radar unique**
présentant les grandes thématiques :

-   Réseau & Infrastructure
-   SOC & Blue Team
-   Pentest & Red Team
-   Intelligence artificielle
-   Systèmes & Linux
-   Cloud & DevSecOps

Le diagramme doit être élégant, lisible, responsive et cohérent avec
l'identité graphique.

### Règles importantes

-   Les niveaux doivent être configurables dans un fichier de données.
-   Ne jamais inventer ou préremplir des niveaux de maîtrise présentés
    comme réels.
-   Tant que les niveaux ne sont pas fournis, afficher un état neutre ou
    des valeurs de démonstration clairement identifiées comme telles
    dans l'environnement de développement.
-   Ne pas utiliser de pourcentages arbitraires pour donner une
    impression artificielle d'expertise.
-   Ajouter une légende ou des explications afin que le diagramme reste
    compréhensible.
-   Le diagramme ne doit pas être le seul moyen d'accéder aux
    compétences : fournir également une liste textuelle accessible.

La bibliothèque de visualisation doit être gratuite, légère et
compatible avec un hébergement statique. Si une bibliothèque dédiée est
disproportionnée, privilégier un SVG ou une solution simple.

------------------------------------------------------------------------

## 9. Section Certifications

Créer une section dédiée aux certifications et formations
complémentaires, en complément des logos présentés sous le hero.

Prévoir pour chaque certification :

-   nom ;
-   organisme émetteur ;
-   logo ;
-   date d'obtention facultative ;
-   date d'expiration facultative ;
-   URL de vérification facultative ;
-   description courte facultative.

N'afficher que les informations réellement fournies. Ne jamais créer de
certification fictive dans le contenu final.

Les certifications doivent être faciles à ajouter dans un fichier de
données indépendant.

------------------------------------------------------------------------

## 10. Section Formation et parcours

Prévoir une section présentant les études, formations et expériences
pertinentes sous forme de timeline ou de blocs éditoriaux sobres.

Les informations seront fournies ultérieurement. Ne pas inventer
d'école, de diplôme, de date, d'entreprise ou d'expérience.

Prévoir la possibilité d'ajouter les modules de cours ultérieurement,
sans devoir modifier la structure générale.

------------------------------------------------------------------------

## 11. Section Contact

Créer une section de contact simple, accueillante et professionnelle.

Prévoir :

-   une adresse e-mail configurable ;
-   un lien `mailto:` ;
-   LinkedIn ;
-   GitHub ;
-   un rappel de la recherche d'alternance si cela reste pertinent.

Aucun formulaire backend n'est nécessaire. Ne pas intégrer de service
tiers payant.

Ne pas inventer d'adresse e-mail ni de lien social.

------------------------------------------------------------------------

## 12. Internationalisation --- FR / EN / ES

Le site doit être entièrement disponible en :

-   français ;
-   anglais ;
-   espagnol.

Prévoir un sélecteur de langue visible dans la navigation, avec les
codes ou libellés FR / EN / ES.

### Exigences

-   Traduire toute l'interface : navigation, boutons, filtres,
    recherche, états vides, modales, titres de sections, accessibilité,
    pied de page et messages.
-   Traduire également les contenus des projets : titres, descriptions,
    présentations et objectifs.
-   Traduire les textes de présentation, la recherche d'alternance, les
    certifications et les contenus About lorsque ces contenus seront
    ajoutés.
-   Ne pas utiliser de traduction automatique à l'exécution.
-   Centraliser les traductions dans des fichiers dédiés.
-   Prévoir un fallback robuste si une traduction manque, idéalement
    vers le français.
-   Conserver la langue choisie lors de la navigation et, si possible,
    lors d'une visite ultérieure grâce au stockage local.
-   Mettre à jour l'attribut `lang` du document selon la langue active.

Exemple d'organisation :

``` text
src/
├── translations/
│   ├── fr.json
│   ├── en.json
│   └── es.json
```

Les contenus de projets peuvent être organisés dans des fichiers de
données séparés avec des champs `fr`, `en` et `es`, ou dans une
architecture équivalente, à condition qu'elle reste facile à maintenir.

------------------------------------------------------------------------

## 13. Animations et interactions

Le niveau d'animation souhaité est **modéré**.

Utiliser GSAP et ScrollTrigger si cela apporte une réelle valeur. Les
animations doivent accompagner la lecture et renforcer la hiérarchie,
jamais gêner la navigation.

Animations souhaitées :

-   apparition progressive des sections au scroll ;
-   léger mouvement ou fondu des titres ;
-   apparition décalée des cartes de projets ;
-   zoom très léger des images au survol ;
-   transitions fluides entre filtres ;
-   transitions sobres entre thèmes ;
-   navigation fluide vers les ancres.

### Contraintes

-   Pas d'animation permanente inutile.
-   Pas de parallaxe excessive.
-   Pas de scroll-jacking.
-   Pas de curseur personnalisé qui gêne l'utilisation.
-   Respecter `prefers-reduced-motion`.
-   Désactiver ou simplifier les animations sur les appareils peu
    puissants si nécessaire.
-   Les animations doivent rester fluides sur mobile.
-   Le site doit rester pleinement utilisable si les animations ne se
    lancent pas.

------------------------------------------------------------------------

## 14. Responsive design

Le site doit être conçu mobile-first et testé sur :

-   grands écrans desktop ;
-   ordinateurs portables ;
-   tablettes ;
-   smartphones.

Points de vigilance :

-   La composition asymétrique du hero doit être adaptée au mobile sans
    écraser le texte ni le portrait.
-   La navigation doit devenir un menu mobile accessible.
-   Les cartes projets doivent passer à une colonne sur petit écran.
-   Les filtres doivent rester utilisables sans débordement.
-   Les modales doivent occuper correctement l'écran et rester
    scrollables.
-   Le diagramme radar doit rester lisible.
-   Les boutons et zones cliquables doivent être suffisamment grands.
-   Aucun élément ne doit provoquer de scroll horizontal.

Ne pas simplement réduire la version desktop : adapter réellement la
composition et la hiérarchie au mobile.

------------------------------------------------------------------------

## 15. Accessibilité et qualité

Respecter les bonnes pratiques d'accessibilité :

-   structure HTML sémantique ;
-   hiérarchie correcte des titres ;
-   contrastes suffisants dans les deux thèmes ;
-   textes alternatifs pertinents pour les images ;
-   navigation clavier ;
-   focus visible ;
-   labels explicites ;
-   boutons et liens avec des intitulés compréhensibles ;
-   modales accessibles ;
-   prise en compte de `prefers-reduced-motion`.

Éviter les éléments interactifs construits uniquement avec des `div`.

------------------------------------------------------------------------

## 16. Stack technique et contraintes d'hébergement

Stack recommandée :

-   React ;
-   Vite ;
-   JavaScript ou TypeScript, en privilégiant une base cohérente et
    maintenable ;
-   CSS modulaire ou Tailwind CSS ;
-   GSAP et ScrollTrigger pour les animations ;
-   Lucide React pour les icônes.

Choisir des versions stables et compatibles entre elles au moment du
développement. Ne pas ajouter de dépendances simplement pour suivre une
tendance.

### GitHub Pages --- contrainte prioritaire

Le site doit pouvoir être compilé en fichiers statiques et déployé sur
GitHub Pages.

Exigences :

-   configurer correctement `base` dans Vite pour le chemin du dépôt ;
-   utiliser une stratégie de routage compatible avec GitHub Pages ;
-   éviter les routes serveur ;
-   vérifier le chargement des images, polices, icônes et ressources
    après déploiement ;
-   prévoir un workflow GitHub Actions pour compiler et publier le site
    ;
-   documenter les étapes de configuration du dépôt ;
-   ne dépendre d'aucun backend ;
-   ne pas nécessiter de secrets ou clés API pour fonctionner ;
-   vérifier que les chemins relatifs fonctionnent sur GitHub Pages et
    pas uniquement en local.

Préférer une application one-page sans routeur si cela permet de
simplifier et fiabiliser le déploiement.

### Gratuité

Toutes les dépendances et fonctionnalités nécessaires doivent être
disponibles gratuitement. Ne pas intégrer de service payant ou de
fonctionnalité dont l'usage normal dépend d'un abonnement.

------------------------------------------------------------------------

## 17. Organisation du code

Organiser le projet de façon modulaire, claire et facile à maintenir.

Structure indicative :

``` text
portfolio/
├── public/
│   ├── assets/
│   │   ├── profile/
│   │   ├── projects/
│   │   ├── certifications/
│   │   └── cv/
│   └── ...
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Hero/
│   │   ├── Certifications/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── ProjectCard/
│   │   ├── ProjectModal/
│   │   ├── Skills/
│   │   ├── Timeline/
│   │   ├── Contact/
│   │   └── Footer/
│   ├── data/
│   │   ├── projects.js
│   │   ├── certifications.js
│   │   ├── skills.js
│   │   └── experience.js
│   ├── translations/
│   │   ├── fr.json
│   │   ├── en.json
│   │   └── es.json
│   ├── hooks/
│   ├── styles/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

Cette structure est indicative : l'adapter si une organisation plus
simple ou plus cohérente est préférable. Éviter la sur-ingénierie.

### Configuration centralisée

Prévoir un fichier de configuration facilement modifiable pour :

-   nom ;
-   intitulé professionnel ;
-   accroche ;
-   e-mail ;
-   LinkedIn ;
-   GitHub ;
-   CV ;
-   langue par défaut ;
-   disponibilité ;
-   rythme d'alternance ;
-   date de rentrée recherchée.

L'ajout de projets, de certifications, de compétences et d'expériences
doit se faire dans les fichiers de données correspondants, sans modifier
les composants de présentation.

------------------------------------------------------------------------

## 18. Méthode de travail obligatoire pour Claude Code

Le développement doit être réalisé en plusieurs phases. Ne pas générer
tout le site d'un seul coup.

### Phase 1 --- Analyse et fondations

1.  Examiner le dépôt et son contenu existant.
2.  Identifier les contraintes éventuelles.
3.  Proposer l'architecture et la stack.
4.  Initialiser React et Vite si nécessaire.
5.  Configurer le build pour GitHub Pages.
6.  Créer les fichiers de configuration et les données de démonstration.
7.  Vérifier que le projet démarre et compile.

**Point de validation :** présenter l'architecture et vérifier le
fonctionnement de base avant de poursuivre.

### Phase 2 --- Identité visuelle et Hero

1.  Définir les tokens de couleurs, typographies, espacements et rayons.
2.  Construire la navigation.
3.  Construire le hero asymétrique.
4.  Prévoir le portrait et son fallback.
5.  Ajouter les liens sociaux et le bouton CV.
6.  Ajouter l'indication de recherche d'alternance.
7.  Ajouter les logos de certifications lorsqu'ils seront disponibles.
8.  Construire les thèmes clair et sombre.

**Point de validation :** vérifier attentivement le rendu desktop et
mobile. Corriger la composition avant de continuer.

### Phase 3 --- Projets

1.  Créer les données structurées.
2.  Construire les cartes image + texte.
3.  Ajouter les badges Pro / Perso / École.
4.  Ajouter les catégories.
5.  Implémenter les filtres à sélection multiple.
6.  Ajouter la recherche multi-champs.
7.  Créer les modales scrollables et accessibles.
8.  Vérifier les états vides et les combinaisons de filtres.

**Point de validation :** tester la recherche, les filtres et les
modales avec plusieurs projets fictifs clairement identifiés.

### Phase 4 --- About, certifications et compétences

1.  Construire la section About.
2.  Construire la section Certifications.
3.  Construire le diagramme radar.
4.  Ajouter la section Formation et parcours.
5.  Prévoir des états neutres tant que les données personnelles ne sont
    pas fournies.

**Point de validation :** vérifier la cohérence visuelle et l'absence de
données inventées.

### Phase 5 --- Internationalisation

1.  Ajouter le sélecteur FR / EN / ES.
2.  Traduire toute l'interface.
3.  Organiser les traductions des projets.
4.  Gérer les fallbacks.
5.  Conserver la langue choisie.
6.  Vérifier chaque section et chaque état dans les trois langues.

**Point de validation :** aucune chaîne visible ne doit rester
accidentellement dans une autre langue.

### Phase 6 --- Animations et finition

1.  Ajouter les animations GSAP/ScrollTrigger utiles.
2.  Respecter `prefers-reduced-motion`.
3.  Tester le thème clair et sombre.
4.  Tester les tailles d'écran.
5.  Vérifier l'accessibilité.
6.  Optimiser les images et les performances.
7.  Corriger les erreurs visuelles et fonctionnelles.

**Point de validation :** effectuer une revue complète avant le
déploiement.

### Phase 7 --- Déploiement

1.  Vérifier la commande de build.
2.  Configurer GitHub Actions.
3.  Vérifier le chemin de base GitHub Pages.
4.  Tester les ressources et liens après compilation.
5.  Documenter le déploiement dans le README.
6.  Fournir les instructions exactes pour publier le site.

**Point de validation :** le build doit réussir et le site doit être
déployable sur GitHub Pages sans service externe payant.

------------------------------------------------------------------------

## 19. Critères d'acceptation

Le travail est considéré comme terminé lorsque :

-   [ ] Le site présente une identité visuelle soignée et cohérente avec
    les références.
-   [ ] Le rendu ne ressemble pas à un template générique ou à un site
    de hacker caricatural.
-   [ ] Le hero est asymétrique, lisible et responsive.
-   [ ] Le CV est téléchargeable dès que le PDF est fourni.
-   [ ] LinkedIn et GitHub sont accessibles depuis le hero.
-   [ ] Les certifications peuvent être ajoutées et apparaissent sous le
    hero.
-   [ ] Les projets sont présentés sous forme de cartes avec image et
    texte.
-   [ ] Chaque projet possède une provenance Pro / Perso / École.
-   [ ] Les catégories peuvent être combinées.
-   [ ] La recherche couvre le titre, la description, les catégories,
    les outils et les mots-clés.
-   [ ] Les modales sont scrollables, accessibles et utilisables sur
    mobile.
-   [ ] Les projets peuvent être ajoutés par simple modification des
    données.
-   [ ] Le diagramme radar est alimenté par des données configurables et
    ne présente pas de niveaux inventés.
-   [ ] Les certifications et expériences sont alimentées par des
    données configurables.
-   [ ] Les trois langues FR / EN / ES couvrent l'ensemble du site.
-   [ ] Les thèmes clair et sombre sont fonctionnels.
-   [ ] Les animations sont discrètes et respectent les préférences de
    réduction du mouvement.
-   [ ] Le site est responsive et ne présente aucun débordement
    horizontal.
-   [ ] Les liens et le contact fonctionnent.
-   [ ] Le projet compile sans erreur.
-   [ ] Le déploiement GitHub Pages est documenté et fonctionnel.
-   [ ] Aucune fonctionnalité essentielle ne nécessite un backend, une
    API payante ou un abonnement.

------------------------------------------------------------------------

## 20. Règles de contenu et de fiabilité

Ces règles sont impératives :

1.  Ne jamais inventer de diplôme, d'établissement, d'expérience, de
    certification, de projet ou de compétence.
2.  Ne jamais inventer de niveau de maîtrise.
3.  Ne jamais inventer d'adresse e-mail, d'URL LinkedIn ou GitHub.
4.  Utiliser des placeholders explicites pour les informations
    manquantes.
5.  Ne pas présenter des projets fictifs comme des réalisations réelles.
6.  Ne pas afficher de faux compteurs, de statistiques de performance ou
    de chiffres non vérifiés.
7.  Rédiger les textes avec un vocabulaire accessible et expliquer les
    termes techniques lorsqu'ils sont nécessaires.
8.  Garder les cartes concises ; réserver les informations
    complémentaires aux modales.
9.  Ne pas utiliser de contenu personnel sensible.
10. Ne pas sacrifier l'accessibilité, les performances ou la
    compatibilité GitHub Pages au profit d'un effet visuel.

------------------------------------------------------------------------

## 21. Première action attendue

Commencer par la **Phase 1 uniquement**.

Avant de modifier le dépôt :

1.  Examiner les fichiers existants et comprendre l'état du projet.
2.  Résumer brièvement ce qui existe déjà.
3.  Présenter l'architecture proposée et les choix techniques.
4.  Signaler les éventuels risques ou contraintes liés à GitHub Pages.
5.  Proposer les étapes concrètes de la Phase 1.

Ne pas commencer les phases suivantes sans validation explicite de la
phase en cours.

Le résultat final doit être un portfolio personnel haut de gamme, humain
et professionnel, qui valorise les projets de cybersécurité tout en
restant accueillant et compréhensible pour des personnes qui ne
travaillent pas dans le domaine.
