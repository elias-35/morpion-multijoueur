# 🌐 Guide de Partage - Morpion Multijoueur

## 📍 Votre adresse IP locale
**192.168.1.20**

## 🏠 Jouer sur le même réseau WiFi (LAN)

### Pour VOUS :
- Accédez à : `http://localhost:5174`
- OU : `http://192.168.1.20:5174`

### Pour votre AMI (même WiFi) :
**Partagez cette URL :**
```
http://192.168.1.20:5174
```

**Conditions :**
- Votre ami doit être connecté au **même réseau WiFi** que vous
- Votre ordinateur doit rester allumé
- Les serveurs doivent rester actifs

## 🌍 Jouer via Internet (n'importe où dans le monde)

Si votre ami n'est **PAS sur le même WiFi**, vous avez plusieurs options :

### Option 1 : Ngrok (Gratuit, Recommandé)

1. Installez ngrok : `npm install -g ngrok`
2. Créez un compte gratuit sur https://ngrok.com
3. Authentifiez-vous : `ngrok authtoken VOTRE_TOKEN`
4. Lancez le tunnel :
```bash
ngrok http 5174
```
5. Ngrok vous donnera une URL publique (ex: https://abc123.ngrok.io)
6. Partagez cette URL avec votre ami

### Option 2 : Cloudflare Tunnel (Gratuit)

1. Installez cloudflared
2. Lancez : `cloudflared tunnel --url http://localhost:5174`
3. Partagez l'URL générée

### Option 3 : Déploiement en ligne (Gratuit)

Déployez gratuitement sur :
- **Frontend** : Vercel, Netlify
- **Backend** : Railway, Render, Fly.io

## 🔥 Configuration du Pare-feu (si ça ne marche pas)

Si votre ami ne peut pas se connecter sur le même WiFi :

### Windows :
1. Panneau de configuration → Pare-feu Windows
2. Paramètres avancés
3. Règles de trafic entrant → Nouvelle règle
4. Type : Port
5. Port : 5174 et 3000
6. Autoriser la connexion

### macOS :
1. Préférences Système → Sécurité → Pare-feu
2. Options du pare-feu
3. Autoriser Node.js

## 📱 Test de connexion

Votre ami peut tester si l'URL fonctionne en ouvrant simplement le lien dans son navigateur.

Si ça ne marche pas :
- Vérifiez que vous êtes sur le même WiFi
- Désactivez temporairement le pare-feu pour tester
- Vérifiez que les serveurs sont toujours actifs

## 🛑 Arrêter les serveurs

Pour arrêter les serveurs :
- Fermez les terminaux
- Ou appuyez sur `Ctrl+C` dans chaque terminal
