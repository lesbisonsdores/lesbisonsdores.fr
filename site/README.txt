LES BISONS DORÉS — SITE INTERNET
Export autonome de la version 21, réalisé le 21 décembre 2026.

1. CONTENU DE L'ARCHIVE
index.html             Page d'accueil et toutes les sections du site.
style.css              Mise en page, couleurs, polices et adaptation aux écrans mobiles.
assets/                Images, logos, polices, licences et scripts.
favicon.*              Icône du site aux formats SVG et ICO.
favicon-96x96.png      Icône PNG du site.
apple-touch-icon.png   Icône pour l’écran d’accueil sur iPhone et iPad.
robots.txt             Indications pour les moteurs de recherche.
sitemap.xml            Adresse de la page publique à indexer.
typographies.html      Page de comparaison des polices (facultative).
type-preview.css       Styles de la page de comparaison des polices.
README.txt             Ce guide.

Le JavaScript des fichiers HTML gère le menu mobile et la navigation.
Le script assets/theme.js suit le thème de l’appareil par défaut. Le soleil et
la lune permettent de choisir le thème clair ou sombre. Le navigateur mémorise
ce choix si le stockage local est disponible. « Auto » efface cette préférence.
Le script assets/copyright.js affiche l’année en cours à l’heure de Paris.
Le site est statique : aucune installation, aucun serveur d'application, aucun
framework ni base de données ne sont nécessaires. Les polices sont locales.
Le formulaire de pré-inscription Meeko a été intégré après l’export de la version 21.

2. CONSULTER LE SITE SUR SON ORDINATEUR
Décompresser l'archive dans un dossier, puis ouvrir index.html dans un navigateur.
Ne pas déplacer les images ou les polices hors du dossier assets.

3. INSTALLER CHEZ UN HÉBERGEUR
Choisir un service d'hébergement de site statique ou un hébergement web classique.
Décompresser le ZIP. Envoyer le contenu du dossier site/ dans le répertoire
web public (appelé par exemple public_html ou www selon l'hébergeur).
La page typographies.html et type-preview.css peuvent également être transférés
si l'on souhaite conserver le comparateur de polices. Sinon, garder ces deux
fichiers dans la copie de sauvegarde.
index.html doit être à la racine du dossier web public.
L'hébergeur doit servir les fichiers HTML, CSS, WebP, JPEG, PNG et TTF.
Configurer ensuite le nom de domaine et HTTPS auprès de l'hébergeur.
Vérifier après mise en ligne les affichages sur ordinateur et téléphone.

4. FONCTIONNEMENT DES LIENS
Les liens « Pré-inscription », « Pré-inscrire mon enfant » et « Demander une
pré-inscription » ouvrent la même fenêtre. Le formulaire Meeko se charge à la
première ouverture. La croix ferme la fenêtre sans recharger le formulaire.
Le lien dans la barre du haut permet aussi d’ouvrir Meeko dans un nouvel onglet.
Sans JavaScript, les trois liens mènent directement à Meeko.
Les liens mailto: et tel: utilisent les applications de messagerie/téléphone
du visiteur. Le lien d'itinéraire ouvre Google Maps hors du site.
Les réseaux sociaux restent indiqués comme bientôt disponibles.
Ces services externes ne sont sollicités que par leurs liens.

5. MODIFIER LE SITE
Ouvrir index.html dans un éditeur de texte UTF-8 pour modifier le contenu.
La description et les informations de la crèche figurent aussi dans le <head>.
Mettre à jour la date d’ouverture à cet endroit dès qu’elle sera confirmée.
L’aperçu des liens partagés utilise assets/les-bisons-dores-tours.jpg (1200 × 630).
Modifier style.css pour ajuster les couleurs ou les dimensions.
Conserver les fichiers de licence OFL.txt avec les polices redistribuées.
Conserver une sauvegarde avant toute modification.
L'export n'a entraîné aucune modification du site hébergé dans ChatGPT.
