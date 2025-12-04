# Manu.com - Plateforme de Livraison de Nourriture Africaine

![Manu.com](https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&h=400&fit=crop)

Une plateforme moderne de livraison de nourriture spécialisée dans les plats traditionnels africains, notamment du Congo Brazzaville. Cette application offre une expérience utilisateur fluide avec un design responsive et des fonctionnalités avancées de gestion de commandes.

## 🎯 Fonctionnalités Principales

L'application propose un ensemble complet de fonctionnalités pour faciliter la commande et la livraison de plats :

**Gestion des Plats**
- Catalogue complet avec images haute qualité et descriptions détaillées
- Recherche en temps réel pour trouver rapidement vos plats préférés
- Filtrage par catégories (Bissap, Tangawis, Variétés, Coca-cola)
- Affichage des informations nutritionnelles (calories, protéines, glucides)
- Système de notation avec avis clients

**Expérience Utilisateur**
- Interface responsive optimisée pour mobile et desktop
- Navigation intuitive avec menu bottom pour mobile
- Section "Recents" mettant en avant les plats populaires
- Pages de détails avec informations complètes
- Système de favoris pour retrouver facilement vos plats préférés

**Gestion des Commandes**
- Panier dynamique avec modification des quantités
- Calcul automatique du total
- Historique complet des commandes
- Suivi du statut de livraison (en attente, confirmée, en préparation, en livraison, livrée)
- Gestion du solde utilisateur en XAF (Franc CFA)

**Authentification et Profil**
- Connexion sécurisée via OAuth 2.0
- Profil utilisateur personnalisé
- Gestion du solde et des transactions
- Historique des commandes accessibles

## 🛠️ Technologies Utilisées

Le projet utilise une stack technique moderne et performante :

| Catégorie | Technologies |
|-----------|-------------|
| **Frontend** | React 19, TypeScript, TailwindCSS 4, Wouter |
| **Backend** | Node.js, Express 4, tRPC 11 |
| **Base de données** | MySQL avec Drizzle ORM |
| **Authentification** | OAuth 2.0 (Manus Auth) |
| **UI Components** | shadcn/ui, Radix UI |
| **État & Queries** | TanStack Query (React Query) |
| **Validation** | Zod |
| **Tests** | Vitest |

## 📦 Installation

Pour installer et exécuter le projet localement, suivez ces étapes :

### Prérequis

Assurez-vous d'avoir installé sur votre machine :
- Node.js (version 22 ou supérieure)
- pnpm (gestionnaire de paquets)
- MySQL (pour la base de données)

### Étapes d'installation

```bash
# Cloner le dépôt
git clone https://github.com/Loutaladio/manu-food-delivery.git
cd manu-food-delivery

# Installer les dépendances
pnpm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos propres valeurs

# Créer et migrer la base de données
pnpm db:push

# Peupler la base de données avec des données de test
node seed.mjs

# Lancer le serveur de développement
pnpm dev
```

L'application sera accessible à l'adresse `http://localhost:3000`.

## 🗄️ Structure du Projet

Le projet suit une architecture claire et organisée :

```
manu-food-delivery/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Composants réutilisables
│   │   │   ├── ui/       # Composants UI de base (shadcn)
│   │   │   ├── Header.tsx
│   │   │   ├── BottomNav.tsx
│   │   │   ├── DishCard.tsx
│   │   │   └── Footer.tsx
│   │   ├── pages/        # Pages de l'application
│   │   │   ├── Home.tsx
│   │   │   ├── DishDetails.tsx
│   │   │   ├── Cart.tsx
│   │   │   ├── Favorites.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── Orders.tsx
│   │   │   └── Developer.tsx
│   │   ├── lib/          # Utilitaires et configuration
│   │   ├── App.tsx       # Routage principal
│   │   └── main.tsx      # Point d'entrée
│   └── index.html        # Template HTML avec SEO
├── server/               # Backend Node.js
│   ├── routers.ts       # Définition des routes tRPC
│   ├── db.ts            # Fonctions de requêtes DB
│   └── *.test.ts        # Tests unitaires
├── drizzle/             # Schéma et migrations DB
│   └── schema.ts        # Définition des tables
├── shared/              # Code partagé
└── package.json         # Dépendances et scripts
```

## 🎨 Design et Interface

L'application adopte un design moderne avec une palette de couleurs chaudes inspirée de l'image de référence. Le thème principal utilise des tons orange/coral qui évoquent la chaleur et la convivialité de la cuisine africaine.

**Principes de design appliqués :**
- Design mobile-first avec navigation bottom pour smartphones
- Typographie claire avec la police Inter
- Espacement cohérent et hiérarchie visuelle
- Animations subtiles pour améliorer l'expérience
- Images haute qualité pour mettre en valeur les plats
- Accessibilité avec support clavier et lecteurs d'écran

## 🔐 Authentification

L'application utilise le système d'authentification OAuth 2.0 de Manus, offrant une connexion sécurisée sans gestion manuelle des mots de passe. Les sessions sont maintenues via des cookies HTTP-only pour une sécurité maximale.

## 📊 Base de Données

Le schéma de base de données comprend plusieurs tables interconnectées :

| Table | Description |
|-------|-------------|
| `users` | Informations des utilisateurs |
| `categories` | Catégories de plats |
| `dishes` | Catalogue des plats disponibles |
| `cartItems` | Articles dans le panier |
| `orders` | Commandes passées |
| `orderItems` | Détails des articles commandés |
| `favorites` | Plats favoris des utilisateurs |
| `userBalance` | Solde des utilisateurs en XAF |

## 🧪 Tests

Le projet inclut des tests unitaires pour valider les fonctionnalités backend :

```bash
# Exécuter tous les tests
pnpm test

# Exécuter les tests en mode watch
pnpm test --watch
```

Les tests couvrent notamment :
- Les procédures tRPC (dishes, categories, cart, orders)
- L'authentification et la déconnexion
- Les requêtes de base de données

## 🚀 Déploiement

Pour déployer l'application en production :

```bash
# Build du projet
pnpm build

# Lancer en production
pnpm start
```

L'application peut être déployée sur des plateformes comme Vercel, Netlify, ou tout serveur Node.js.

## 👨‍💻 À Propos du Développeur

Cette application a été développée par **Loutaladio Danick Arcel**, développeur Full-Stack passionné par le web, la cybersécurité et l'innovation numérique en Afrique. Actuellement étudiant en génie informatique, il se spécialise dans la création d'applications web modernes et performantes.

### Compétences techniques
- Frontend : React, TypeScript, TailwindCSS
- Backend : Node.js, Express, tRPC
- Base de données : MySQL, PostgreSQL, Drizzle ORM
- Outils : Git, GitHub, Docker

### Contact
- GitHub : [@Loutaladio](https://github.com/Loutaladio)
- Email : contact@loutaladio.dev

Pour en savoir plus sur le développeur, visitez la page [À propos du développeur](/developer) dans l'application.

## 📝 Licence

Ce projet est sous licence MIT. Vous êtes libre de l'utiliser, le modifier et le distribuer selon les termes de cette licence.

## 🙏 Remerciements

Merci à tous ceux qui ont contribué directement ou indirectement à ce projet. Un remerciement spécial à la communauté open-source pour les outils et bibliothèques utilisés.

---

**Développé avec ❤️ par Loutaladio Danick Arcel**
