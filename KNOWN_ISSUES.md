# Known Issues

## Env proměnná se nenačítá
- **Problém**: Pokud je `ANTHROPIC_API_KEY` definovaná v systémovém prostředí jako prázdný string, Next.js ani dotenv ji nepřepíší hodnotou z `.env.local`.
- **Řešení**: V `route.ts` se používá `dotenv.config({ override: true })`. Pokud problém přetrvává, odstraňte prázdnou proměnnou ze systémového prostředí.

## Rate limiting
- **Problém**: Free tier Anthropic API má limit 5 req/min. Při odesílání 8 promptů najednou dojde k chybě 429.
- **Řešení**: Requesty se posílají sekvenčně s 13s pauzou. Analýza trvá ~1,5 minuty.

## Extrakce domén — falešné shody
- **Problém**: Regex extraktor mohl zachytit části českých slov jako domény (např. "ze.cz" z textu "...ze stránky mesec.cz").
- **Řešení**: Přidána kontrola hranice slova před doménou + minimální délka domény 6 znaků a názvu 3 znaky.
