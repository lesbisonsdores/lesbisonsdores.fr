# Les Bisons Dorés

Site de la micro-crèche à Tours. GitHub Pages publie le contenu du dossier `site/`.

## Première publication

1. Dans les paramètres du dépôt, choisir **Settings → Pages → Source → GitHub Actions**.
2. Placer les fichiers statiques prêts à publier dans `site/`, avec la page d’accueil dans `site/index.html`. Pour un projet nécessitant une compilation, utiliser le résultat de la compilation ou adapter le workflow avant de publier.
3. Utiliser des chemins relatifs comme `./images/logo.svg` pour que les liens fonctionnent sous `/lesbisonsdores.fr/` et sur le futur domaine.
4. Exécuter `python3 scripts/check_site.py` depuis la racine du dépôt. Ouvrir une pull request vers `main`, puis fusionner après vérification.

Tant que le dossier ne contient que `.gitkeep`, les tests s’exécutent et la publication reste en attente. Les pull requests vérifient les fichiers sans les publier. Sur `main`, le dernier commit est publié après validation. Pour relancer la publication, choisir **Actions → Check and publish site → Run workflow → main**.

La première publication sera disponible sur [GitHub Pages](https://lesbisonsdores.github.io/lesbisonsdores.fr/).

## Vérifications locales

- Lancer les tests avec `python3 -m unittest discover -s tests`
- Pour consulter le site en local, lancer `python3 -m http.server 8000 --bind 127.0.0.1 --directory site`, puis ouvrir <http://127.0.0.1:8000/>.

Le contrôle vérifie la présence de la page d’accueil et les liens et ressources locales des pages HTML. Vérifier également l’affichage et les formulaires dans un navigateur avant diffusion. Ne jamais déposer de dossiers d’inscription, de données personnelles, de clés ou de mots de passe dans le dépôt.
