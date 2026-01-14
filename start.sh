#!/bin/bash

# Script de démarrage pour l'interface GLM-4.7

echo "🚀 Démarrage de l'interface GLM-4.7..."

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez installer Node.js 18+"
    exit 1
fi

# Vérifier si npm est installé
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé. Veuillez installer npm"
    exit 1
fi

# Installer les dépendances si node_modules n'existe pas
if [ ! -d "node_modules" ]; then
    echo "📦 Installation des dépendances..."
    npm install
fi

# Vérifier si .env.local existe
if [ ! -f ".env.local" ]; then
    echo "⚠️  Fichier .env.local non trouvé. Copie du fichier exemple..."
    cp env.example .env.local
    echo "✏️  Veuillez modifier .env.local avec vos paramètres GLM"
fi

# Démarrer le serveur de développement
echo "🌐 Démarrage du serveur Next.js..."
npm run dev
