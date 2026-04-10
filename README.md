# Citation Gap Finder

Nástroj pro analýzu AI viditelnosti (LLM visibility). Zjistěte, jaké zdroje AI modely vnímají jako autority pro vaše klíčové slovo.

## Spuštění

```bash
# 1. Nainstalujte závislosti
npm install

# 2. Nastavte API klíč
cp .env.example .env
# Vyplňte ANTHROPIC_API_KEY v .env

# 3. Spusťte dev server
npm run dev
```

Otevřete [http://localhost:3000](http://localhost:3000).

## Jak to funguje

1. Zadáte klíčové slovo nebo otázku
2. Aplikace odešle 8 variant dotazu do Claude API
3. Z odpovědí se extrahují zmíněné domény
4. Výsledek: tabulka domén seřazená podle frekvence a priority

Analýza trvá ~1,5 minuty (rate limit API).

## Docker

```bash
docker compose up --build
```

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Anthropic SDK
- Font: Montserrat

## Důležité upozornění

Výstupy nejsou skutečné citace ani důkaz autority. Jde o pravděpodobnostní výstup LLM — percepci autority z pohledu AI modelu.
