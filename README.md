# BeanGo — boutique en ligne

Sujet : e-commerce simplifié pour le café BeanGo (catalogue, panier, comptes, commandes cuisine).

L’application Angular consomme une API REST NestJS. Les données (produits, catégories, utilisateurs, commandes) sont dans PostgreSQL. Le catalogue qui était dans Firebase est chargé au premier démarrage par le service de seed.

## Prérequis

- Docker Desktop
- Un compte GitHub, une fois le dépôt publié sous `nom-prenom-projet-angular`

## Lancement

```bash
docker compose up --build
```

Les variables ont des valeurs de démonstration. Pour les changer, copier `.env.example` vers `.env` puis relancer la même commande. Aucun secret réel ne doit être commité.

## Accès

| Service | URL |
| --- | --- |
| Application | http://localhost:4200 |
| Swagger UI | http://localhost:5000/swagger |
| API | http://localhost:5000 |

Compte administrateur créé au démarrage : `beango@gmail.com` / `beango` (à changer dans `.env` avant une mise en ligne).

## Capture Swagger

La capture de http://localhost:5000/swagger est à déposer dans `docs/swagger-ui.png`, puis à afficher ici :

![Swagger UI BeanGo](docs/swagger-ui.png)

## Structure

```
├── README.md
├── docker-compose.yml
├── .env.example
├── frontend/        Angular 21, Dockerfile multi-étapes (Node puis Nginx)
├── backend/         API NestJS, Dockerfile
├── docs/            notes d’architecture et ancien prototype Firebase
├── rapport/
└── presentation/
```

## Principes Angular couverts

- Composants réutilisables : `ProductCard` reçoit le produit avec `input()` et émet l’ajout au panier avec `output()`.
- Contrôle de flux `@if` / `@for`, pipe `tnd`.
- Services injectés pour le catalogue, l’authentification, le panier (Signals) et les commandes.
- Routes, paramètre `product/:id`, guard admin.
- Formulaires réactifs et validateur `tunisianPhoneValidator`.
- `HttpClient` pour le CRUD (produits, catégories, commandes, comptes).
- Intercepteur : jeton Bearer et déconnexion sur 401.
- Tests : `ProductService` et `ProductCard` (`npm test` dans `frontend/`).

## Développement local sans Docker

PostgreSQL doit écouter sur `localhost:5432` avec l’utilisateur `beango` / base `beango`.

```bash
cd backend && npm install && npm start
cd frontend && npm install && npm start
```
