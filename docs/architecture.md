# Architecture BeanGo

## Entités

- `users` : client ou administrateur, mot de passe hashé (bcrypt), rôle.
- `categories` : rayon du menu (`coffee`, `freshy`, `smoothie`, `muffins`, `sheesecake`, `donuts`, `iceCream`).
- `products` : article du catalogue, prix, image servie par le frontend, catégorie.
- `orders` et `order_items` : commande passée depuis le panier, statut cuisine.

Produits et commandes exposent un CRUD complet. Les catégories aussi. L’authentification est JWT.

## Flux

1. Au démarrage, TypeORM crée les tables et le seed insère l’admin, le catalogue et quelques commandes de démonstration si la base est vide.
2. Le catalogue Angular appelle `GET /products?collection=`.
3. Le panier reste dans un service Signal. « Compose Now » envoie `POST /orders`.
4. `/admin/orders` est protégé par `adminGuard` et lit `GET /orders`. Le changement de statut appelle `PATCH /orders/:id`.

## Pourquoi PostgreSQL

Le cours impose une API REST documentée avec Swagger et consommée par `HttpClient`. Firebase (Auth + Firestore) ne fournit pas cette API. Les données du catalogue ont été reprises dans `backend/src/seed/catalog.data.ts`.
