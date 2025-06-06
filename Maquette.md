## Structure pages

- Page accueil

  - Top films par popularité TMDB
  - Tri par note TMDB / nb notes TMDB
  - Recherche dans les titres
  - Tri par pertinence (recommendation)
  - Recherche dans les desc

- Page par film

  - Details
  - like/dislike (ou un systeme de notation)

- Login / Register

- Admin

  - Mettre a jour (les non mis a jour voient leur popularite mise a 0)

- Page perso
  - films likes
  - gestion compte (changer email, username, password)

# Fetures and bugs

Features possibles:

- trakt.tv: possibilite de voir ses films vus, quand

Bugs/ToDo:

- recherche que parmi les films affiches
- informer et bloquer la maj du banckend losrqu'il tourne
- passer en env API key
- style
- pertinence

# DB

## Table Movies

| adult | backdrop_path | genre_ids | id  | original_language | original_title | overview | popularity | poster_path | release_date | title | vote_average | vote_count | keyword_ids | director |
| ----- | ------------- | --------- | --- | ----------------- | -------------- | -------- | ---------- | ----------- | ------------ | ----- | ------------ | ---------- | ----------- | -------- |
| bool  | string        | array:int | int | str               | str            | str      | float      | str         | date         | str   | float        | float      | json_object | string   |

## Table Users

| id  | username | email | hash |
| --- | -------- | ----- | ---- |
| int | str      | str   | str  |

## Tables notes

| user_id | movie_id | grade |
| ------- | -------- | ----- |
| int     | int      | int   |

## Table recommendations

| user_id | movie_id | score |
| ------- | -------- | ----- |
| int     | int      | float |

# Liste de priorité pour la recommandation

- calcul de la matrice de similarité de tout les films entre eux #
- on prend les films notés par l'uilisateur (les dix mieux notés) et on retire les films les plus similaires (environ 30 par film)
- on pondère par la note donnée par l'utilisateur (on multiplie score de similarité par note de référence )

pour la similarité entre 2 films:

- realisateur #
- mot clé #
- genre
- langue d'origine
