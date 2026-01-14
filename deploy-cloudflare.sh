#!/bin/bash

# Script de déploiement Cloudflare pour GLM Interface

echo "🚀 Déploiement de GLM Interface sur Cloudflare Pages"

# Vérifier si wrangler est installé
if ! command -v wrangler &> /dev/null; then
    echo "📦 Installation de Wrangler..."
    npm install -g wrangler
fi

# Se connecter à Cloudflare si pas déjà fait
echo "🔐 Connexion à Cloudflare..."
wrangler auth login

# Vérifier la configuration
if [ ! -f ".env.local" ]; then
    echo "⚠️  .env.local non trouvé. Copie du fichier exemple..."
    cp env.example .env.local
    echo "✏️  Veuillez éditer .env.local avec vos vraies valeurs GLM"
    echo "   GLM_BASE_URL=https://api.z.ai/v1 (recommandé)"
    echo "   GLM_API_KEY=votre_clé_api"
    read -p "Appuyez sur Entrée quand configuré..."
fi

# Build
echo "🔨 Build de l'application..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Erreur lors du build"
    exit 1
fi

# Déploiement
echo "📤 Déploiement sur Cloudflare Pages..."
npm run cf:deploy

if [ $? -eq 0 ]; then
    echo "✅ Déploiement réussi !"
    echo "🌐 Votre app est disponible sur : https://glm-interface.pages.dev"
    echo ""
    echo "⚙️  N'oubliez pas de configurer les variables d'environnement dans Cloudflare :"
    echo "   - GLM_API_KEY"
    echo "   - GLM_BASE_URL"
    echo ""
    echo "📖 Voir CLOUDFLARE_DEPLOY.md pour plus d'infos"
else
    echo "❌ Erreur lors du déploiement"
    exit 1
fi
