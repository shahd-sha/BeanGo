# Guide de Dépannage - Ajout de Produit

## Erreur: "Erreur lors de l'ajout du produit. Vérifiez que l'API est démarrée."

Cette erreur peut avoir plusieurs causes. Voici comment les résoudre :

### 1. Vérifier que le Backend est Démarré

```powershell
# Dans le dossier backend
cd backend
npm run start:dev
```

Le backend devrait démarrer sur `http://localhost:5000`

### 2. Vérifier l'Authentification

**Le problème le plus probable** : Vous n'êtes pas connecté en tant qu'administrateur.

**Solution** :
1. Allez sur `/login`
2. Connectez-vous avec un compte administrateur
3. Retournez sur `/admin/products`
4. Réessayez d'ajouter un produit

### 3. Vérifier les Permissions Admin

L'endpoint POST `/products` nécessite :
- Un token JWT valide
- Le rôle `admin`

Si vous n'avez pas de compte admin, créez-en un :

```sql
-- Dans votre base de données PostgreSQL
UPDATE users SET role = 'admin' WHERE email = 'votre-email@example.com';
```

### 4. Vérifier les Catégories Valides

Les slugs de catégorie valides sont :
- `coffee`
- `freshy`
- `smoothie`
- `muffins`
- `sheesecake`
- `donuts`
- `iceCream`

### 5. Vérifier la Connexion Backend

Testez si le backend répond :

```powershell
# Tester l'endpoint GET (public)
curl http://localhost:5000/products

# Si ça ne fonctionne pas, le backend n'est pas démarré
```

### 6. Vérifier les Logs de la Console

Ouvrez les **DevTools** du navigateur (F12) et regardez :

1. **Console** : Pour voir les erreurs JavaScript
2. **Network** : Pour voir la requête HTTP et sa réponse

Les codes d'erreur possibles :

| Code | Signification | Solution |
|------|---------------|----------|
| 401 | Non authentifié | Reconnectez-vous |
| 403 | Accès refusé | Vous devez être admin |
| 404 | Catégorie invalide | Vérifiez le slug de catégorie |
| 400 | Données invalides | Vérifiez tous les champs |
| 500 | Erreur serveur | Vérifiez les logs backend |

### 7. Messages d'Erreur Détaillés

L'application affiche maintenant des messages plus précis :

- ✅ **"Erreur d'authentification. Veuillez vous reconnecter."** → Token expiré ou invalide
- ✅ **"Accès refusé. Vous devez être administrateur."** → Compte non-admin
- ✅ **"Catégorie invalide. Vérifiez le slug de la catégorie."** → Slug inexistant
- ✅ **"Données invalides. Vérifiez tous les champs."** → Validation échouée

### 8. Exemple de Produit Valide

```json
{
  "name": "Vanilla Latte",
  "description": "Smooth vanilla flavored coffee with steamed milk",
  "image": "/assets/cart/vanilla-latte.png",
  "prix": 9.5,
  "category": "coffee"
}
```

### 9. Vérifier les Variables d'Environnement

Le frontend doit pointer vers le bon backend :

**Fichier** : `frontend/src/environments/environment.ts`

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000',  // ← Vérifiez cette URL
};
```

### 10. Redémarrer le Frontend

Si vous avez fait des modifications :

```powershell
# Dans le dossier frontend
cd frontend
npm run start
```

---

## Checklist Rapide

- [ ] Backend démarré (`npm run start:dev` dans `/backend`)
- [ ] Frontend démarré (`npm run start` dans `/frontend`)
- [ ] Connecté en tant qu'admin
- [ ] Token JWT valide (pas expiré)
- [ ] Tous les champs du formulaire remplis
- [ ] Catégorie valide sélectionnée
- [ ] Prix supérieur à 0
- [ ] Console du navigateur ouverte pour voir les erreurs

---

## Commandes Utiles

```powershell
# Vérifier si le backend tourne
netstat -ano | Select-String ":5000"

# Tester l'API
curl http://localhost:5000/products

# Voir les logs en temps réel (backend)
cd backend
npm run start:dev
```

---

## Besoin d'Aide ?

Si le problème persiste :
1. Ouvrez la console du navigateur (F12)
2. Allez dans l'onglet "Network"
3. Réessayez d'ajouter un produit
4. Cliquez sur la requête POST `/products`
5. Regardez la réponse dans "Response" ou "Preview"
6. Copiez le message d'erreur exact
