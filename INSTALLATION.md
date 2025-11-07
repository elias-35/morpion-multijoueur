# Guide d'Installation - Morpion Multijoueur

## Problème connu : Erreur npm install sur Windows

Si vous rencontrez une erreur avec `npm install` dans le dossier `client` (erreur EBUSY ou patch-package), suivez ces étapes :

### Solution 1 : Redémarrage propre

1. **Fermez tous les éditeurs de code** (VS Code, WebStorm, etc.)
2. **Fermez tous les terminaux** ouverts
3. **Redémarrez votre ordinateur** (pour libérer tous les handles de fichiers)
4. **Ouvrez un nouveau terminal** et réessayez :

```bash
cd client
npm install
```

### Solution 2 : Utiliser Yarn (Alternative recommandée)

Si npm continue de causer des problèmes, utilisez Yarn :

```bash
# Installer Yarn globalement (si pas déjà installé)
npm install -g yarn

# Dans le dossier client
cd client
yarn install
```

### Solution 3 : Suppression manuelle

1. Ouvrez l'Explorateur de fichiers Windows
2. Naviguez vers `C:\Users\Utilisateur\Desktop\morpion\client`
3. Supprimez manuellement le dossier `node_modules` (si existant)
4. Supprimez `package-lock.json` (si existant)
5. Redémarrez votre ordinateur
6. Réessayez l'installation

### Solution 4 : Installation forcée

```bash
cd client
npm install --force --no-optional
```

## Installation Complète

### Étape 1 : Installer les dépendances

**Serveur** (déjà fait ✅) :
```bash
cd server
npm install
```

**Client** :
```bash
cd client
npm install
# OU
yarn install
```

### Étape 2 : Lancer l'application

**Terminal 1 - Serveur** :
```bash
cd server
npm start
```
✅ Serveur lancé sur http://localhost:3000

**Terminal 2 - Client** :
```bash
cd client
npm run dev
# OU
yarn dev
```
✅ Application lancée sur http://localhost:5173

### Étape 3 : Tester l'application

1. Ouvrez http://localhost:5173 dans votre navigateur
2. Cliquez sur "Créer une partie"
3. Ouvrez un nouvel onglet (ou un autre navigateur) sur http://localhost:5173
4. Cliquez sur "Rejoindre une partie" et entrez le code
5. Jouez !

## Dépendances requises

Le projet nécessite ces packages npm :

### Client
- react@^19.1.1
- react-dom@^19.1.1
- socket.io-client@^4.6.1
- tailwindcss@^3.3.2
- autoprefixer@^10.4.14
- postcss@^8.4.24
- vite@^7.1.7

### Serveur
- express@^4.18.2
- socket.io@^4.6.1
- cors@^2.8.5

## Besoin d'aide ?

Si vous rencontrez toujours des problèmes :
1. Vérifiez que Node.js version 16+ est installé : `node --version`
2. Vérifiez que npm est à jour : `npm --version`
3. Essayez d'utiliser un gestionnaire de paquets alternatif (Yarn ou pnpm)
4. Désactivez temporairement votre antivirus pendant l'installation

## Commandes utiles

```bash
# Vérifier les versions
node --version
npm --version

# Nettoyer le cache npm
npm cache clean --force

# Installer Yarn
npm install -g yarn

# Mettre à jour npm
npm install -g npm@latest
```
