# 🏗️ Architecture OpenWebUI Clone - Production Ready

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js 14)                     │
├─────────────────────────────────────────────────────────────────┤
│  Landing Page    │  Auth Pages   │  Dashboard   │  Admin Panel  │
│  (Art Background)│  (Login/Reg)  │  (Chat/Bill) │  (Metrics)    │
└────────────────────────────┬────────────────────────────────────┘
                             │ REST API + SSE Streaming
┌────────────────────────────▼────────────────────────────────────┐
│                      API LAYER (Next.js API Routes)             │
├─────────────────────────────────────────────────────────────────┤
│  /api/auth    │  /api/chat   │  /api/billing  │  /api/admin    │
│  (JWT/OAuth)  │  (Streaming) │  (Stripe)      │  (Metrics)     │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      SERVICES LAYER                              │
├─────────────────────────────────────────────────────────────────┤
│  AuthService  │ ChatService  │ BillingService │ UsageService   │
│  UserService  │ ModelService │ WebhookService │ AnalyticsServ  │
└────────────────────────────┬────────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      DATA LAYER                                  │
├─────────────────────────────────────────────────────────────────┤
│     PostgreSQL (Users, Chats, Billing)                          │
│     Redis (Sessions, Rate Limiting, Cache)                      │
│     Stripe (Payments, Subscriptions)                            │
└─────────────────────────────────────────────────────────────────┘
```

## Structure des Dossiers

```
interface/
├── app/                          # Next.js App Router
│   ├── (landing)/               # Landing page publique
│   │   └── page.tsx             # Hero avec fond artistique
│   ├── (auth)/                  # Pages authentification
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/             # Zone authentifiée
│   │   ├── chat/page.tsx        # Interface chat principale
│   │   ├── models/page.tsx      # Gestion modèles
│   │   ├── billing/page.tsx     # Abonnements & factures
│   │   ├── settings/page.tsx    # Paramètres utilisateur
│   │   └── layout.tsx           # Layout avec sidebar
│   ├── (admin)/                 # Zone admin
│   │   ├── dashboard/page.tsx   # Métriques globales
│   │   ├── users/page.tsx       # Gestion utilisateurs
│   │   └── layout.tsx
│   ├── api/                     # API Routes
│   │   ├── auth/
│   │   │   ├── login/route.ts
│   │   │   ├── register/route.ts
│   │   │   ├── refresh/route.ts
│   │   │   └── oauth/[provider]/route.ts
│   │   ├── chat/
│   │   │   ├── route.ts         # SSE Streaming
│   │   │   └── history/route.ts
│   │   ├── models/
│   │   │   └── route.ts
│   │   ├── billing/
│   │   │   ├── checkout/route.ts
│   │   │   ├── portal/route.ts
│   │   │   └── webhook/route.ts
│   │   └── admin/
│   │       ├── metrics/route.ts
│   │       └── users/route.ts
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── landing/                 # Composants landing
│   │   ├── HeroSection.tsx      # Fond Sixtine + CTA
│   │   ├── Features.tsx
│   │   ├── Pricing.tsx
│   │   └── Footer.tsx
│   ├── chat/                    # Composants chat
│   │   ├── ChatContainer.tsx
│   │   ├── MessageList.tsx
│   │   ├── MessageBubble.tsx
│   │   ├── ChatInput.tsx
│   │   ├── ModelSelector.tsx
│   │   └── StreamingMessage.tsx
│   ├── layout/                  # Layout components
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── ThemeToggle.tsx
│   ├── billing/                 # Composants paiement
│   │   ├── PlanCard.tsx
│   │   ├── UsageBar.tsx
│   │   └── InvoiceList.tsx
│   └── ui/                      # Primitives UI
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── Toast.tsx
├── lib/
│   ├── api/                     # Clients API
│   │   ├── auth.ts
│   │   ├── chat.ts
│   │   ├── billing.ts
│   │   └── models.ts
│   ├── services/                # Business logic
│   │   ├── auth.service.ts
│   │   ├── chat.service.ts
│   │   ├── billing.service.ts
│   │   └── usage.service.ts
│   ├── providers/               # AI Providers
│   │   ├── openai.ts
│   │   ├── anthropic.ts
│   │   └── glm.ts
│   ├── stripe.ts                # Stripe config
│   ├── auth.ts                  # Auth helpers
│   └── db.ts                    # Database client
├── stores/                      # State management
│   ├── authStore.ts
│   ├── chatStore.ts
│   ├── themeStore.ts
│   └── billingStore.ts
├── types/                       # TypeScript types
│   ├── auth.ts
│   ├── chat.ts
│   ├── billing.ts
│   └── models.ts
├── middleware.ts                # Auth middleware
├── docker-compose.yml
├── Dockerfile
└── .env.example
```

## Stack Technique

| Couche | Technologie | Justification |
|--------|-------------|---------------|
| Frontend | Next.js 14 (App Router) | SSR, API Routes, Performance |
| Styling | Tailwind CSS + shadcn/ui | Rapidité, Consistance |
| State | Zustand | Léger, TypeScript natif |
| Auth | JWT + Cookies HttpOnly | Sécurité, Simplicité |
| Database | PostgreSQL + Prisma | Robuste, Typage fort |
| Cache | Redis (Upstash) | Sessions, Rate limiting |
| Payments | Stripe | Standard industrie |
| AI | OpenAI, Anthropic, GLM | Multi-provider |
| Deploy | Docker + Render/Fly | Production ready |

## Plans & Pricing

| Plan | Prix | Limites |
|------|------|---------|
| Free | 0€ | 50 messages/jour, GPT-3.5 only |
| Pro | 19€/mois | 1000 messages/jour, tous modèles |
| Enterprise | Custom | Illimité, API dédiée, Support |

## Sécurité

- [x] JWT avec rotation automatique
- [x] CSRF Protection (SameSite cookies)
- [x] Rate Limiting (Redis)
- [x] Input Validation (Zod)
- [x] SQL Injection Prevention (Prisma)
- [x] XSS Prevention (React escape)
- [x] Secrets via ENV uniquement
- [x] Audit Logs (auth, billing, errors)
