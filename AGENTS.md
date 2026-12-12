# Projektinstruktioner

När du ändrar `src/styles/index.css`, följ [Versionsmärkning av startsidans CSS](docs/STRUCTURE.md#versionsmärkning-av-startsidans-css) och uppdatera länken i `index.html` i samma commit.

## Versionshantering av AI-sidan

- Uppdatera sidversionen sist i varje ändring av `ai.html` med `node scripts/site-version.cjs --update` och committa `ai.html`. Versionen visas i sidfoten som år-månad-dag timme:minut UTC. Om den senaste versionen sattes under samma minut, vänta till nästa minut.
- Kör `node scripts/site-version.cjs --check` och `node --test scripts/test-site-version.cjs`. GitHub Actions kontrollerar att en ändrad `ai.html` har en strikt nyare version än målgrenen vid PR och än föregående version vid push till `main`.
