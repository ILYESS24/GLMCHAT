# Déploiement sur Cloudflare Pages

## 🚨 Problème Important

L'interface fait des appels à GLM qui tourne **localement** (`localhost:8000`). Sur Cloudflare, ça ne marchera pas !

## ✅ Solutions pour l'API GLM

### Option 1 : API Z.ai (Recommandé)
Utilisez l'API cloud de Zhipu AI :

```env
# Dans .env.local
GLM_BASE_URL=https://api.z.ai/v1
GLM_API_KEY=votre_clé_api_zai
```

**Avantages :**
- ✅ Fonctionne immédiatement sur Cloudflare
- ✅ Haute disponibilité
- ✅ Pas besoin de gérer l'infrastructure

### Option 2 : Votre propre serveur GLM
Déployez GLM sur un VPS/cloud avec IP publique :

```env
# Exemple avec un VPS
GLM_BASE_URL=https://votre-domaine.com:8000/v1
GLM_API_KEY=EMPTY
```

**Services recommandés :**
- **Vultr** / **DigitalOcean** / **Linode** (VPS)
- **AWS EC2** / **Google Cloud** (GPU instances)
- **Modal** / **Replicate** (GPU as a service)

### Option 3 : Utiliser des APIs alternatives
Modifier l'interface pour utiliser d'autres APIs (OpenAI, Anthropic, etc.)

## 🚀 Déploiement Cloudflare

### 1. Préparation
```bash
cd GLM-4.5-main/interface

# Installer Wrangler (déjà fait)
npm install -g wrangler

# Se connecter à Cloudflare
npx wrangler auth login
```

### 2. Configuration des variables d'environnement
```bash
# Créer .env.local avec votre configuration GLM
cp env.example .env.local
# Éditer .env.local avec vos vraies valeurs
```

### 3. Build et déploiement
```bash
# Build pour Cloudflare Pages
npm run build

# Déployer
npm run cf:deploy
```

### 4. Variables d'environnement sur Cloudflare
Dans le dashboard Cloudflare :
1. Aller dans **Pages** → **glm-interface**
2. **Settings** → **Environment variables**
3. Ajouter :
   - `GLM_API_KEY` = votre clé API
   - `GLM_BASE_URL` = URL de votre API GLM

## 🔧 Scripts disponibles

```bash
# Développement local avec Wrangler
npm run cf:dev

# Build + preview local
npm run cf:preview

# Déploiement
npm run cf:deploy
```

## 🐛 Dépannage

### Erreur "API not accessible"
- Vérifiez que GLM_BASE_URL pointe vers une IP publique
- Assurez-vous que le port 8000 est ouvert sur votre serveur
- Testez l'API : `curl https://votre-domaine.com:8000/v1/models`

### Erreur "Build failed"
- Vérifiez que `output: 'export'` est dans next.config.js
- Assurez-vous que toutes les dépendances sont installées

### Erreur "Environment variables"
- Les variables d'env doivent être configurées dans Cloudflare Dashboard
- Redéployez après avoir ajouté les variables

## 💡 Architecture recommandée

```
🌐 Cloudflare Pages (Interface)
    ↓
🖥️ VPS avec GPU (GLM-4.7)
    ↓
🤖 API GLM (localhost:8000 sur le VPS)
```

**Coûts approximatifs :**
- Cloudflare Pages : **Gratuit**
- VPS GPU (RTX 4090) : **~50€/mois**
- Trafic API : **Selon utilisation**

## 🔒 Sécurité

- **Jamais** committer les clés API dans le code
- Utiliser **Cloudflare Access** pour sécuriser l'admin
- Configurer **CORS** sur votre serveur GLM
- Utiliser **HTTPS** obligatoire

---

**Prêt à déployer ?** Suivez les étapes ci-dessus ! 🚀
