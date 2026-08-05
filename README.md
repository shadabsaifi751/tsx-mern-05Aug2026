# 🌌 Galactic Archives — Star Wars Character Explorer

> **MERN + TypeScript Developer Evaluation Assignment**  
> A high-performance, futuristic React + TypeScript web application for exploring the Star Wars universe with live SWAPI integration, species-based reactive aesthetics, Picsum image randomization, modal dossiers with planetary telemetry, combined multi-filtering, pagination, and Mock JWT Authentication with Silent Refresh.

---

## 🚀 Live Demo & Deployment
- **Vercel Deployment**: Ready out of the box with `vercel.json` SPA routing rules.
- **Netlify Deployment**: Configured with `netlify.toml` redirects.

---

## 🌟 Feature Checklist & Assignment Requirements

| Requirement | Implementation Status | Description |
| :--- | :---: | :--- |
| **Public API Integration** | ✅ **Complete** | Real-time connection to SWAPI v2 dataset (`/people`, `/planets`, `/species`, `/films`) with fallback redundancy and in-memory LRU caching. |
| **Pagination** | ✅ **Complete** | Full pagination controls with configurable page size (12, 24, 48), smart ellipsis, first/last quick jumps, and range counters. |
| **Picsum Random Photos** | ✅ **Complete** | Each character card loads a random Picsum visual. Includes an **interactive live refresh button** directly on cards to shuffle new photos on demand. |
| **Species Color Coding** | ✅ **Complete** | Cards dynamically adapt borders, ambient glows, and badge accents based on the character's species (Human, Droid, Wookiee, Yoda's Species, Hutt, Twi'lek, Gungan, etc.) with algorithmic fallback for rare aliens. |
| **Card Hover Animations** | ✅ **Complete** | 3D holographic tilt, elevation lift, and glowing neon aura on hover. |
| **Character Modal Dossier** | ✅ **Complete** | Holographic modal displaying: <br>• **Name** in the header<br>• **Height** displayed in **meters** (e.g. `1.72 m`)<br>• **Mass** in **kg** (e.g. `77 kg`)<br>• **Date Added** strictly in **dd-MM-yyyy** format (e.g. `09-12-2014`)<br>• **Number of Films** with saga episode titles<br>• **Birth Year**<br>• **Homeworld Data**: dynamic fetch displaying **Name, Terrain, Climate, and Residents**. |
| **Loader & Error States** | ✅ **Complete** | Pulsing lightsaber hyperspace loader, shimmer skeleton placeholders, and a full error screen with retry capabilities. Includes a **Simulate Offline toggle** in the navbar for testing error states. |
| **Search & Multi-Filter** | ✅ **Complete** | Combines real-time character name search with multi-select dropdown filters for **Homeworld**, **Film**, **Species**, and **Gender**. |
| **JWT Auth & Silent Refresh** | ✅ **Complete (Bonus)** | Mock JWT implementation with signed payload, decoded claims viewer, expiration countdown, and automatic background **silent refresh** when TTL &le; 10s. |
| **Automated Tests** | ✅ **Complete (Bonus)** | 18 integration and unit tests using **Vitest** and **React Testing Library** verifying modal data, search/filters, pagination, and auth. |

---

## 🛠️ Architecture & Tech Stack

```
tsx-mern-05Aug2026/
├── src/
│   ├── types/
│   │   ├── swapi.ts              # Strongly typed SWAPI domain models
│   │   └── auth.ts               # JWT, user credentials, and session types
│   ├── services/
│   │   ├── swapiService.ts       # SWAPI API client with caching & fallback
│   │   └── authService.ts        # Mock JWT authorization & refresh service
│   ├── utils/
│   │   ├── formatters.ts         # Height (m), mass (kg), date (dd-MM-yyyy), population formatters
│   │   ├── speciesColors.ts      # Species color palette & hash algorithm
│   │   └── jwt.ts                # Client-side JWT generator, parser, & validator
│   ├── context/
│   │   ├── AuthContext.tsx       # Auth state, timer hook, and silent refresh daemon
│   │   └── StarWarsContext.tsx   # Character state, search, filter, and pagination engine
│   ├── components/
│   │   ├── auth/
│   │   │   ├── AuthModal.tsx         # Quick demo presets & login form
│   │   │   └── TokenStatusBadge.tsx  # JWT TTL live counter & claims inspector
│   │   ├── character/
│   │   │   ├── CharacterCard.tsx     # Species-coded card with Picsum refresh
│   │   │   ├── CharacterGrid.tsx     # Responsive grid with empty states
│   │   │   ├── CharacterModal.tsx    # Dossier modal with required metrics
│   │   │   ├── HomeworldCard.tsx     # Fetched planetary telemetry
│   │   │   └── SpeciesBadge.tsx      # Glowing species indicator
│   │   └── common/
│   │       ├── ErrorState.tsx        # HoloNet error boundary with retry
│   │       ├── HyperspaceLoader.tsx  # Lightsaber spinner
│   │       ├── Navbar.tsx            # Header with offline simulation toggle
│   │       ├── Pagination.tsx        # Smart pagination controls
│   │       ├── SearchAndFilter.tsx   # Combined search & multi-filters
│   │       ├── SkeletonCard.tsx      # Shimmer skeleton loader
│   │       └── StarfieldBackground.tsx # 3D animated canvas starfield
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css                 # Glassmorphism, animations, & typography
├── tests/
│   ├── CharacterModal.test.tsx   # Modal attributes integration test
│   ├── SearchAndFilter.test.tsx  # Search & multi-filter test
│   ├── Pagination.test.tsx       # Pagination test
│   ├── AuthService.test.ts       # JWT & silent refresh test
│   └── Formatters.test.ts        # Unit tests for formatters
├── vercel.json                   # Vercel deployment config
├── netlify.toml                  # Netlify deployment config
└── vite.config.ts
```

---

## ⚡ Getting Started Locally

### Prerequisites
- Node.js `v18.0.0` or higher
- npm `v9.0.0` or higher

### 1. Installation
```bash
# Clone the repository
git clone https://github.com/your-username/tsx-mern-05Aug2026.git

# Navigate into directory
cd tsx-mern-05Aug2026

# Install dependencies
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:5173`.

### 3. Run Automated Tests
```bash
npm run test
```

### 4. Build for Production
```bash
npm run build
```
Production assets will be generated in the `/dist` directory.

---

## 🔐 Demo Accounts for JWT Evaluation

Click on **"JWT Login"** in the top navigation bar to test one-click demo profiles:

| Account | Username | Password | Role | Description |
| :--- | :--- | :--- | :--- | :--- |
| **Luke Skywalker** | `luke.skywalker` | `force123` | Jedi Master | Full access with high clearance |
| **Darth Vader** | `darth.vader` | `darkside123` | Sith Lord | Imperial Commander access |
| **Princess Leia** | `leia.organa` | `rebel123` | Rebel Leader | Alliance Intelligence access |
| **Galactic Admin** | `admin` | `admin123` | High Council | Administrator privileges |

*Tokens are configured with a 60-second time-to-live (TTL). When the TTL reaches &le; 10 seconds, the application automatically performs a silent background refresh without reloading or interrupting the UI.*

---

## 📡 Evaluating Error States

To demonstrate the error handling requirement without taking down your internet:
1. Click the **"HoloNet Online"** toggle in the top-right navbar.
2. It immediately activates **Offline Mode (Simulated 503)**.
3. The UI seamlessly transitions into the transmission error screen with diagnostics and a direct **"Re-establish HoloNet Uplink"** retry action.

---

## 📄 License
MIT License © 2026. Star Wars and all related characters and trademarks are the property of Lucasfilm Ltd. and Disney.
