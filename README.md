# Morpion Multijoueur en Temps Réel

Application web de morpion (tic-tac-toe) permettant à deux joueurs de s'affronter en temps réel.

## Fonctionnalités

- Création de partie avec code unique (6 caractères alphanumériques)
- Rejoindre une partie existante avec le code
- Synchronisation en temps réel entre les joueurs
- Détection automatique de victoire/égalité
- Interface responsive (mobile et desktop)
- Possibilité de rejouer après une partie

## Stack Technologique

### Frontend
- React 19 avec Vite
- TailwindCSS pour le styling
- Socket.io-client pour la communication temps réel

### Backend
- Node.js avec Express
- Socket.io pour le WebSocket
- Stockage en mémoire (sans base de données)

## Installation et Lancement

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation

1. **Installer les dépendances du serveur** :
```bash
cd server
npm install
```

2. **Installer les dépendances du client** :
```bash
cd client
npm install
```

> **Note**: Si vous rencontrez des erreurs avec `npm install` dans le dossier client (notamment avec patch-package), essayez de :
> - Fermer tous les terminaux et éditeurs qui pourraient verrouiller des fichiers
> - Supprimer le dossier `node_modules` et `package-lock.json` puis réessayer
> - Utiliser `yarn` à la place de npm : `yarn install`

### Lancement

1. **Démarrer le serveur** (dans un terminal) :
```bash
cd server
npm start
```
Le serveur démarre sur http://localhost:3000

2. **Démarrer le client** (dans un autre terminal) :
```bash
cd client
npm run dev
```
Le client démarre sur http://localhost:5173

3. **Ouvrir l'application** :
Ouvrez votre navigateur et allez sur http://localhost:5173

## Comment jouer

1. **Créer une partie** :
   - Cliquez sur "Créer une partie"
   - Un code unique de 6 caractères est généré
   - Partagez ce code avec votre ami

2. **Rejoindre une partie** :
   - Cliquez sur "Rejoindre une partie"
   - Entrez le code de 6 caractères
   - La partie démarre automatiquement quand les deux joueurs sont connectés

3. **Jouer** :
   - Le joueur X commence toujours
   - Cliquez sur une case vide pour jouer
   - Le premier à aligner 3 symboles gagne
   - Vous pouvez rejouer ou quitter à la fin d'une partie

## Architecture

### Communication en temps réel

Le jeu utilise Socket.io pour la communication bidirectionnelle :

- `create-game` : Créer une nouvelle partie
- `join-game` : Rejoindre une partie existante
- `make-move` : Jouer un coup
- `restart-game` : Recommencer une partie
- `game-created` : Confirmation de création
- `game-joined` : Confirmation de connexion
- `game-start` : Démarrage de la partie
- `move-made` : Coup joué
- `game-over` : Fin de partie
- `player-disconnected` : Déconnexion d'un joueur

### Sécurité

- Validation des coups côté serveur
- Vérification du tour du joueur
- Codes de partie uniques
- Nettoyage automatique des parties en cas de déconnexion

## Structure du projet

```
morpion/
├── server/
│   ├── server.js          # Serveur Express + Socket.io
│   └── package.json
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HomePage.jsx      # Page d'accueil
│   │   │   ├── WaitingRoom.jsx   # Salle d'attente
│   │   │   └── GameBoard.jsx     # Plateau de jeu
│   │   ├── App.jsx               # Composant principal
│   │   └── index.css             # Styles TailwindCSS
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Développement

### Mode développement serveur
```bash
cd server
npm run dev  # Redémarre automatiquement le serveur
```

### Mode développement client
```bash
cd client
npm run dev  # Hot reload activé
```

## Améliorations possibles

- Ajouter un système de scores
- Historique des parties
- Chat entre joueurs
- Personnalisation des symboles/couleurs
- Mode contre l'ordinateur
- Authentification des joueurs
- Persistance des données (avec base de données)

## Licence

MIT
