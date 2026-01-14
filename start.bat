@echo off
REM Script de démarrage pour l'interface GLM-4.7 (Windows)

echo 🚀 Démarrage de l'interface GLM-4.7...

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js n'est pas installé. Veuillez installer Node.js 18+
    pause
    exit /b 1
)

REM Vérifier si npm est installé
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm n'est pas installé. Veuillez installer npm
    pause
    exit /b 1
)

REM Installer les dépendances si node_modules n'existe pas
if not exist "node_modules" (
    echo 📦 Installation des dépendances...
    npm install
)

REM Vérifier si .env.local existe
if not exist ".env.local" (
    echo ⚠️  Fichier .env.local non trouvé. Copie du fichier exemple...
    copy env.example .env.local
    echo ✏️  Veuillez modifier .env.local avec vos paramètres GLM
)

REM Démarrer le serveur de développement
echo 🌐 Démarrage du serveur Next.js...
npm run dev
