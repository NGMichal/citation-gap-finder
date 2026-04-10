# Citation Gap Finder

## Co to dělá
Next.js nástroj pro analýzu AI viditelnosti (LLM visibility).
Uživatel zadá keyword → nástroj analyzuje, jaké zdroje AI modely
nejčastěji zmiňují → vrátí seznam domén, které jsou vnímány jako autority.

## Důležité upozornění
Výstupy nejsou skutečné citace ani důkaz autority ve vyhledávačích.
Jde o:
- pravděpodobnostní výstup LLM
- percepci autority z pohledu AI modelu

## Pro koho
- SEO specialisté
- linkbuildeři
- malé a střední firmy
- content marketéři

## Tech stack
- Next.js 16 (App Router, Turbopack)
- TypeScript
- Tailwind CSS 4
- Anthropic SDK (@anthropic-ai/sdk)
- Font: Montserrat (next/font/google)
- Docker (standalone output)

## Struktura projektu
```
src/
├── app/
│   ├── layout.tsx              — root layout, Montserrat font, cs locale
│   ├── page.tsx                — hlavní stránka, centrovaný obsah
│   ├── globals.css             — tmavě modré téma (#0a1628)
│   └── api/analyze/route.ts    — POST endpoint, orchestrace analýzy
├── components/
│   ├── SearchForm.tsx          — světle modrý input + tlačítko
│   ├── ResultsTable.tsx        — tabulka výsledků (tmavé téma)
│   ├── PriorityBadge.tsx       — Vysoká/Střední/Nízká badge
│   ├── LoadingState.tsx        — spinner s českou hláškou
│   └── ChainBackground.tsx     — interaktivní SVG síť uzlů (wallpaper)
├── lib/
│   ├── prompts.ts              — 8 variant promptu (v češtině)
│   ├── claude.ts               — volání Claude API (sekvenční, 13s pauza)
│   ├── extractor.ts            — extrakce domén z odpovědí (regex)
│   └── scoring.ts              — frequency score + priorita
└── types/index.ts              — TypeScript typy
```

## Funkce (MVP)
- Uživatel zadá keyword nebo otázku
- Aplikace odešle 8 dotazů do Claude API (variace promptů, česky)
- Claude generuje odpovědi obsahující zmínky o zdrojích
- Aplikace:
  - extrahuje domény (s filtrací falešných shod)
  - deduplikuje je
  - spočítá frekvenci výskytu
- Výstup:
  - seznam domén
  - frequency score
  - kontext zmínky (v češtině)
  - priorita (Vysoká/Střední/Nízká)

## Prompt strategie
- 8 variant dotazu v češtině
- Kombinují se různé formulace:
  - "nejautoritativnější zdroje o X"
  - "nejspolehlivější weby pro X"
  - "kde najít informace o X"
- Cíl: minimalizovat bias jednoho promptu

## Scoring
Priorita domény je určena:
- frekvencí zmínky napříč odpověďmi (váha 70 %)
- pozicí ve výstupu (early mention = vyšší váha, 30 %)

## UI / Design
- Tmavě modré pozadí (#0a1628)
- Světle modrý hledací box
- Interaktivní SVG pozadí: síť uzlů a spojení pokrývající celou plochu
  - ~15 % spojení je rozbitých (gap uprostřed)
  - Uzly reagují na pohyb myši (parallax + glow efekt)
- Font: Montserrat (300–700)
- Vše centrováno na střed obrazovky
- Český jazyk v celém UI

## Rate limiting
- Anthropic API limit: 5 req/min (free tier)
- Requesty se posílají sekvenčně s 13s pauzou
- Celková analýza trvá ~1,5 minuty pro 8 promptů

## Env proměnné
- `ANTHROPIC_API_KEY` — klíč pro Claude API
- Pozor: pokud je proměnná definovaná v systémovém prostředí jako prázdná,
  dotenv ji nepřepíše. Řešeno přes `override: true` v route.ts.

## Pravidla
- Docker deploy na Dokploy
- Žádné hardcoded klíče — vše v .env / .env.local
- Český jazyk v UI
- Po každé změně aktualizuj dokumentaci
- Známé bugy zapiš do KNOWN_ISSUES.md

## Mimo scope (MVP)
- Žádné skutečné crawlování webů
- Žádné napojení na Ahrefs/Moz (až v další verzi)
- Žádná databáze ani historie analýz
- Žádná autentizace uživatelů
