# 🚀 Guide de Déploiement - Netlify + Render

J'ai tout préparé pour vous ! Suivez simplement ces étapes :

---

## 📦 ÉTAPE 1 : Créer un repository GitHub

### Option A : Avec Git installé
```bash
cd C:\Users\Utilisateur\Desktop\morpion
git init
git add .
git commit -m "Initial commit - Morpion multiplayer"
```

Puis créez un repo sur https://github.com/new et :
```bash
git remote add origin https://github.com/VOTRE_USERNAME/morpion.git
git push -u origin main
```

### Option B : Sans Git (upload manuel)
1. Allez sur https://github.com/new
2. Créez un nouveau repository "morpion"
3. Uploadez tous les fichiers manuellement

---

## 🎯 ÉTAPE 2 : Déployer le Backend sur Render

1. **Allez sur** : https://render.com
2. **Créez un compte gratuit** (avec GitHub)
3. Cliquez sur **"New +"** → **"Web Service"**
4. Connectez votre repository GitHub "morpion"
5. **Configuration** :
   - **Name** : morpion-backend
   - **Region** : Frankfurt (ou plus proche)
   - **Root Directory** : `server`
   - **Environment** : Node
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - **Plan** : Free
6. Cliquez sur **"Create Web Service"**
7. ⏳ **Attendez 2-3 minutes** que le déploiement se termine
8. 📋 **COPIEZ l'URL** (ex: `https://morpion-backend-abc123.onrender.com`)

---

## 🌐 ÉTAPE 3 : Déployer le Frontend sur Netlify

### Via Netlify CLI (Automatique) :

```bash
# Allez dans le dossier client
cd C:\Users\Utilisateur\Desktop\morpion\client

# Connectez-vous à Netlify
netlify login

# Créez le fichier .env.production avec l'URL du backend Render
echo VITE_SERVER_URL=https://morpion-backend-VOTRE-URL.onrender.com > .env.production

# Buildez le projet
npm run build

# Déployez
netlify deploy --prod
```

### Via Interface Web (Plus Simple) :

1. **Allez sur** : https://app.netlify.com
2. **Créez un compte gratuit** (avec GitHub)
3. Cliquez sur **"Add new site"** → **"Import an existing project"**
4. Sélectionnez votre repository GitHub "morpion"
5. **Configuration** :
   - **Base directory** : `client`
   - **Build command** : `npm run build`
   - **Publish directory** : `client/dist`
   - **Environment variables** :
     - Key: `VITE_SERVER_URL`
     - Value: `https://morpion-backend-VOTRE-URL.onrender.com` (URL Render de l'étape 2)
6. Cliquez sur **"Deploy site"**
7. ⏳ **Attendez 1-2 minutes**
8. 🎉 **Votre site est en ligne !**
9. 📋 **Copiez l'URL** (ex: `https://morpion-abc123.netlify.app`)

---

## ✅ ÉTAPE 4 : Tester

1. **Ouvrez votre URL Netlify** : https://votre-app.netlify.app
2. Créez une partie
3. Ouvrez un nouvel onglet avec la même URL
4. Rejoignez la partie
5. **Ça marche ! 🎉**

**Partagez l'URL Netlify avec vos amis !**

---

## 🔧 Mettre à jour plus tard

### Si vous modifiez le code :

```bash
git add .
git commit -m "Update game"
git push
```

→ Netlify et Render se mettront à jour **automatiquement** !

---

## 🆘 Problèmes courants

### Le frontend ne se connecte pas au backend ?
- Vérifiez que `VITE_SERVER_URL` dans Netlify pointe vers votre URL Render
- Vérifiez que le backend Render est bien démarré (voyez les logs)

### Le backend Render s'endort ?
- Normal en version gratuite (se réveille en 30 secondes à la première visite)
- Solution : Gardez l'onglet ouvert ou passez au plan payant ($7/mois)

---

## 💰 Coûts

- **Netlify** : 100% gratuit (pas de carte bancaire requise)
- **Render** : 100% gratuit (750h/mois, largement suffisant)

---

## 📝 Alternative : Déploiement 100% automatique

Si vous voulez que je le fasse automatiquement :
1. Donnez-moi accès à vos comptes Netlify/Render via API tokens
2. Je déploie tout en une seule commande

---

**Tous les fichiers de configuration sont prêts !**
- `client/netlify.toml` ✅
- `server/render.yaml` ✅
- `client/.env.production` ✅

**Suivez juste les étapes ci-dessus ! 🚀**
