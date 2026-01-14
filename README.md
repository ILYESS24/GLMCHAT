# GLM Chat Interface 🎨

Une interface de chat IA moderne et élégante avec fond artistique "Starry Night" de Van Gogh et design glassmorphism.

## ✨ Fonctionnalités

- 🎨 **Design Glassmorphism** : Interface transparente avec effet de flou sur fond Van Gogh
- 🤖 **Intégration OpenRouter** : Sélection automatique du meilleur modèle IA selon la demande
- ⚡ **Streaming en temps réel** : Réponses de l'IA qui apparaissent progressivement
- 🌊 **Animations fluides** : Transitions douces entre les phases landing et chat
- 📱 **Responsive** : Fonctionne parfaitement sur desktop et mobile
- 🎯 **Minimaliste** : Interface épurée sans bordures distrayantes

## 🚀 Déploiement

### En ligne

L'application est déployée sur Cloudflare Pages :
- **URL principale** : [https://c8dc9836.production-1nh.pages.dev](https://c8dc9836.production-1nh.pages.dev)

### Local

```bash
# Installation des dépendances
npm install

# Développement
npm run dev

# Build pour production
npm run build

# Déploiement sur Cloudflare Pages
npx wrangler pages deploy out --project-name=production
```

## 🛠️ Technologies

- **Frontend** : Next.js 14 (App Router) + React
- **Styling** : Tailwind CSS
- **IA** : OpenRouter API (Claude 3.5 Sonnet, GPT-4 Turbo, Mixtral)
- **Déploiement** : Cloudflare Pages
- **Build** : Static Export

## 🎯 Sélection automatique des modèles

L'application sélectionne automatiquement le meilleur modèle selon le type de requête :

- **Code/Programmation** → Claude 3.5 Sonnet
- **Créatif/Écriture** → GPT-4 Turbo
- **Math/Analyse** → Claude 3.5 Sonnet
- **Présentations** → GPT-4 Turbo
- **Requêtes rapides** → Mixtral 8x7B

## 📝 Configuration

Créez un fichier `.env.local` :

```env
# OpenRouter API Key
OPENROUTER_API_KEY=sk-or-v1-...
```

## 🎨 Design

- **Fond** : "Starry Night" de Van Gogh
- **Style** : Glassmorphism avec `backdrop-blur-xl` et `bg-white/5`
- **Couleurs** : Palette de blancs semi-transparents
- **Typographie** : Playfair Display (titres) + Inter (corps)

## 📦 Structure

```
interface/
├── app/
│   ├── page.tsx          # Page principale (landing + chat)
│   ├── layout.tsx        # Layout racine
│   ├── globals.css       # Styles globaux
│   └── api/              # API routes (non utilisées en static export)
├── components/           # Composants React
├── functions/            # Cloudflare Functions
├── public/              # Assets statiques
├── next.config.js       # Configuration Next.js
├── tailwind.config.js   # Configuration Tailwind
├── tsconfig.json        # Configuration TypeScript
└── wrangler.toml        # Configuration Cloudflare

```

## 🌐 Déploiement sur Cloudflare

1. Build statique : `npm run build`
2. Deploy : `npx wrangler pages deploy out --project-name=production`

## 📄 Licence

MIT

## 👨‍💻 Auteur

ILYESS24

---

Made with ❤️ and Van Gogh's "Starry Night"
