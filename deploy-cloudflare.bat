@echo off
REM Script de déploiement Cloudflare pour GLM Interface (Windows)

echo 🚀 Déploiement de GLM Interface sur Cloudflare Pages

REM Vérifier si wrangler est installé
wrangler --version >nul 2>&1
if errorlevel 1 (
    echo 📦 Installation de Wrangler...
    npm install -g wrangler
)

REM Se connecter à Cloudflare si pas déjà fait
echo 🔐 Connexion à Cloudflare...
wrangler auth login

REM Vérifier la configuration
if not exist ".env.local" (
    echo ⚠️  .env.local non trouvé. Copie du fichier exemple...
    copy env.example .env.local
    echo ✏️  Veuillez éditer .env.local avec vos vraies valeurs GLM
    echo    GLM_BASE_URL=https://api.z.ai/v1 (recommandé)
    echo    GLM_API_KEY=votre_clé_api
    echo.
    pause
)

REM Build
echo 🔨 Build de l'application...
npm run build

if errorlevel 1 (
    echo ❌ Erreur lors du build
    pause
    exit /b 1
)

REM Déploiement
echo 📤 Déploiement sur Cloudflare Pages...
npm run cf:deploy

if errorlevel 0 (
    echo ✅ Déploiement réussi !
    echo 🌐 Votre app est disponible sur : https://glm-interface.pages.dev
    echo.
    echo ⚙️  N'oubliez pas de configurer les variables d'environnement dans Cloudflare :
    echo    - GLM_API_KEY
    echo    - GLM_BASE_URL
    echo.
    echo 📖 Voir CLOUDFLARE_DEPLOY.md pour plus d'infos
) else (
    echo ❌ Erreur lors du déploiement
    pause
    exit /b 1
)

pause
