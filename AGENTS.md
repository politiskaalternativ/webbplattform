# Projektinstruktioner

När du ändrar `src/styles/index.css`, följ [Versionsmärkning av startsidans CSS](docs/STRUCTURE.md#versionsmärkning-av-startsidans-css) och uppdatera länken i `index.html` i samma commit.

## Webbplatsens version

- Uppdatera webbplatsens gemensamma version i varje PR och vid varje direkt ändring till `main`, även vid ändringar av dokumentation och stödfiler. Kör `node scripts/site-version.cjs --update` sist och committa `src/components/shell.js`. Sidfoten visar versionen som år-månad-dag timme:minut UTC. Om senaste versionen sattes under samma minut, vänta till nästa minut.
- Kör `node scripts/site-version.cjs --check` och `node --test scripts/test-site-version.cjs`. GitHub Actions kontrollerar att versionen är strikt nyare än målgrenens version vid PR och föregående version vid push till `main`.
