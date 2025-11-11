# 🚀 INSTRUCTIONS DE DÉPLOIEMENT FINALES

## ✅ CE QUI EST FAIT :

1. ✅ Repository GitHub créé : https://github.com/elias-35/morpion-multijoueur
2. ✅ Code poussé sur GitHub
3. ⏳ Maintenant : Déploiement sur Railway + Netlify

---

## 🚂 ÉTAPE 1 : Déployer le Backend sur Railway (2 minutes)

Une page Railway s'est ouverte. Suivez ces étapes :

### 1.1 Connecter GitHub

1. Cliquez sur **"Deploy from GitHub repo"**
2. Si demandé, autorisez Railway à accéder à votre GitHub
3. Sélectionnez le repo : **"morpion-multijoueur"**

### 1.2 Configurer le déploiement

1. Railway détecte automatiquement Node.js
2. **Root Directory** : Tapez `server`
3. **Start Command** : Laissez vide (détection auto)
4. Cliquez sur **"Deploy"**

### 1.3 Récupérer l'URL

1. Attendez 1-2 minutes que le déploiement se termine
2. Railway affichera une URL publique (ex: `morpion-backend-production.up.railway.app`)
3. Cliquez sur **"Settings"** → **"Networking"** → **"Generate Domain"**
4. **COPIEZ l'URL complète** (ex: `https://morpion-backend-production.up.railway.app`)

---

## 🌐 ÉTAPE 2 : Déployer le Frontend sur Netlify (2 minutes)

### 2.1 Mettre à jour l'URL du backend

**IMPORTANT** : Avant de déployer, je dois mettre à jour le frontend avec l'URL Railway.

**Donnez-moi l'URL Railway** que vous venez de copier (exemple: `https://morpion-backend-production.up.railway.app`)

### 2.2 Déployer sur Netlify

1. Allez sur : https://app.netlify.com/start
2. Cliquez sur **"Import from Git"**
3. Sélectionnez **"GitHub"**
4. Trouvez et sélectionnez **"morpion-multijoueur"**
5. Configuration :
   - **Base directory** : `client`
   - **Build command** : `npm run build`
   - **Publish directory** : `client/dist`
6. **Environment variables** (IMPORTANT !) :
   - Cliquez sur **"Add environment variables"**
   - **Key** : `VITE_SERVER_URL`
   - **Value** : L'URL Railway que vous avez copiée
7. Cliquez sur **"Deploy site"**

### 2.3 Récupérer l'URL Netlify

1. Attendez 2-3 minutes
2. Netlify affichera votre URL (ex: `https://adorable-cupcake-123456.netlify.app`)
3. **C'EST CETTE URL QUE VOUS PARTAGEZ AVEC VOTRE AMI !**

---

## 🎮 ÉTAPE 3 : Tester

1. Ouvrez l'URL Netlify
2. Créez une partie
3. Ouvrez un nouvel onglet avec la même URL
4. Rejoignez la partie
5. **ÇA MARCHE !** 🎉

---

## 📝 RÉCAPITULATIF :

1. **Backend (Railway)** : Héberge le serveur de jeu
2. **Frontend (Netlify)** : Héberge l'interface web
3. **GitHub** : Code source

**URL à partager** : L'URL Netlify

---

## ⚠️ IMPORTANT :

- Les deux services sont **100% gratuits**
- Le backend Railway peut s'endormir après 30min d'inactivité (gratuit)
- Il se réveille automatiquement en ~30 secondes

---

**Commencez par Railway, puis donnez-moi l'URL Railway pour que je mette à jour le frontend !**
