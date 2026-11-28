# Projektstruktur och designbeslut

## Arkitektur

Projektet är medvetet byggt utan bundler eller ramverk. Motivet:
- Inga byggsteg — öppna `index.html` direkt (med lokal server för ES Modules)
- Inga dependencies att underhålla (utöver `serve` för lokal körning)
- Enkel att förstå och modifiera

### Versionsmärkning av startsidans CSS

När `src/styles/index.css` ändras ska länken till stilmallen i `index.html` uppdateras i samma commit. Då hämtar webbläsaren den nya stilmallen även om den har sparat den gamla i sin cache.

Kör följande från repots rot efter den sista CSS-ändringen och använd resultatet som värde på `v` i `src/styles/index.css?v=…`. Värdet är de första tolv tecknen i filens SHA-256.

```sh
sha256sum src/styles/index.css | cut -c1-12
```

### ES Modules

JS är uppdelad i moduler (`shell.js`, `ideologies.js`, `strategies.js`, `economics.js`,
`ideology-tags.js`) och laddas via `<script type="module">`.
Detta kräver att sidan serveras via HTTP — `file://` fungerar inte p.g.a. CORS.

### Gemensam shell

Nav och footer renderas centralt av `src/components/shell.js`. Varje sida anropar
`mountShell('<sida>.html')` i sin script-tag, vilket också markerar aktiv navlänk.

### Datadrivet innehåll

- `src/lib/ideologies.js` — gemensam data för biblioteket och kartorna.
- `src/components/ideology-detail.js` — gemensam fördjupning för biblioteket och kartorna.
- `src/components/ideology-uncertainty.js` — radier för kartornas tolkningsområden.
- `src/lib/ideology-tags.js` — delad taggning av ideologier (tema-kategorier och
  tagMap) som används av både `bibliotek.html` och `ideologikarta.html`. Håll den i
  synk med `ideologies.js` — tas en ideologi bort därifrån ska den tas bort härifrån
  också.
- `src/lib/strategies.js` — strategier för strategisidan: mål, mobilisering,
  makttaktik, effektkedjor i tre led, vägval (demokratisk/auktoritär bana) och
  varningssignaler.
- `src/lib/economics.js` — ekonomiska filosofier för ekonomisidan: grundpelare,
  statssyn, fördelning, positionering och intern kritik.
- `src/lib/principles.json` — treaxligt ramverk (Ekonomi, Frihet, Kultur), -10 till +10.
- `src/lib/problems.json` — bevarad datakälla för tidigare problemkort; används inte på den nya startsidan.

Not: `principles.json`, `ideologikarta.html`s kompasskoordinater, `economics.js`s
positioneringsaxlar och `problems.json`s axisPos är fyra medvetet oberoende system för
att placera ideologier numeriskt — de delar inga värden och ska inte förväxlas med
varandra. Se [issue #81](https://github.com/politiskaalternativ/webbplattform/issues/81)
för bakgrund.

### Agent Skills

`skills/<namn>/` — portabla AI-agent-skills enligt den öppna specen
[Agent Skills](https://agentskills.io/specification), en `SKILL.md` per mapp plus
valfria `references/`-filer. Varje skill hämtar sin metodikrelaterade data live från
`src/lib/` via `raw.githubusercontent.com` istället för att duplicera den, så att den
aldrig kan hamna i otakt med sajtens innehåll. Se `skills/politisk-analys/` för ett
exempel, och `verktyg.html` för hur en kopierbar startprompt till skillen visas för
användaren. Namnbyten (som `politisk-medieanalys` → `politisk-analys`) lämnar en kort
redirect-stub kvar på den gamla platsen istället för att raderas, eftersom gamla
länkar annars bryts.

## Designbeslut

### Typografi
- **Cormorant Garamond** — Display/brödtext. Serifftypsnitt med stark editorial karaktär.
- **DM Mono** — Labels, taggar, knappar. Skapar kontrast mot serifferna.

Gemensamma typografiska variabler i `src/styles/global.css`: `--text-hero`, `--text-section`, `--text-lead`, `--text-body`, `--text-card-title`, `--text-card-body`, `--text-label`, `--text-reflection` och `--text-cta-body`. Använd dessa för motsvarande redaktionella element på nya sidor. Ingresser har normalt maxbredd 62ch. Startsidan får behålla sin särskilda hero; diagram, kodblock och täta funktionella komponenter kan ha egna skalor. Kontrollera mobil och desktop vid ändringar.

### Färgpalett
| Token | Värde | Användning |
|-------|-------|------------|
| `--ink` | `#1a1814` | Primär text, mörka bakgrunder |
| `--paper` | `#f5f0e8` | Primär bakgrund |
| `--accent` | `#8b3a2a` | Primär accent, CTA |
| `--gold` | `#c9973a` | Sekundär accent (mörka bakgrunder) |
| `--muted` | `#7a7060` | Sekundär text |
| `--tone-positive-*` | grön ton | Styrkor / demokratisk bana i effektkedjor och vägvalsdiagram |
| `--tone-negative-*` | röd ton | Risker / auktoritär bana i effektkedjor och vägvalsdiagram |

### Animationer
- Fade-up vid sidladdning (staggered)
- Hover-transitions på kort och knappar
- Slide-in för detaljpanel i biblioteket och strategisidan

## Sidstruktur

### index.html
Hero → Jämförelse av fyra fiktiva personer (en linje per dimension) → Bortom politiska skiljelinjer → Effektkedjor → Sex metodprinciper → Kunskapsområden → AI-reflektion → Fördjupning (till bibliotek.html)

### bibliotek.html
Page hero + filter → Ideologigrid → Detaljpanel (slide-in) → Jämför-CTA

### strategier.html
Page hero + filter → Strategigrid → Detaljpanel (slide-in): mål, mobilisering,
makttaktik, effektkedjor i tre led, vägvalsdiagram (demokratisk/auktoritär bana
+ avgörande villkor), varningssignaler, historiska exempel, relaterade strategier
→ Nästa steg-CTA (till religion.html)

### religion.html
Page hero med öppen huvudfråga → Tre dimensioner → Politiska påverkansformer → Institutionella vägval → Demokratiska processer med sex öppna analysfrågor → Effektkedjor → Avslutande reflektion → Nästa steg-CTA (till ekonomi.html). Redaktionella metodanteckningar finns i HTML-källan.

### ekonomi.html
Page hero + filter → Spektrumbar → Filosofigrid → Detaljpanel (slide-in, dp-*-konvention):
grundpelare, statens roll, fördelning, positionering (axelvisualisering), intern
kritik & spänningar, kanoniska tänkare → Jämförelsetabell → Nästa steg-CTA (till
ideologikarta.html)

### ideologikarta.html
Politisk kompass, Nolan-diagram, GAL–TAN och kulturell karta med temafilter.
En ideologis yta, mittpunkt och namn öppnar en gemensam detaljpanel med biblioteket.

### ai.html
Page hero → Tillgång, ägande och inflytande → Centralt kontrollerade och öppna distribuerade modeller → Pluralism → Ömsesidig granskning → Effektkedjor → Reflektion → Nästa steg-CTA (till verktyg.html). Kartorna länkar vidare till ai.html.

### verktyg.html
Page hero → Process (steg med kopierbar AI-instruktion) → AI-tjänster →
Agent Skill (kopierbar startprompt för AI-kodningsagenter) → FAQ (mörk)

## Utökningsguide

### Lägga till en ideologi
Redigera `src/lib/ideologies.js` och lägg till ett objekt enligt befintligt schema.
Lägg även till ID:t i `tagMap` i `src/lib/ideology-tags.js` (delas av bibliotek.html
och ideologikarta.html). Om ideologin ska visas på en karta, lägg till en
representativ position under kartans `positions` i `ideologikarta.html` och
tillhörande radier i `src/components/ideology-uncertainty.js`.

### Lägga till en strategi
Redigera `src/lib/strategies.js` och lägg till ett objekt enligt befintligt schema
(mål, mobilisering, makttaktik, effektkedjor, vägval, varningssignaler, exempel,
relaterade, color). Lägg till strategins ID och teman i `tagMap` i `strategier.html` så att den visas i rätt filter.

### Lägga till en ekonomisk filosofi
Redigera `src/lib/economics.js` och lägg till ett objekt enligt befintligt schema
(pillars, stateSyn, fordelning, kritik, tänkare, tensions, axes, tableRow).

### Lägga till en sida
1. Skapa `ny-sida.html` i roten
2. Skapa `src/styles/ny-sida.css`
3. Lägg till sidan i `pages`-arrayen i `src/components/shell.js`
4. Importera `mountShell('ny-sida.html')` i sidans script-tag
5. Uppdatera `sitemap.xml` och `llms.txt`
6. Om sidan har en detaljpanel (slide-in), återanvänd `dp-*`-klasskonventionen
   (`dp-header`, `dp-accent-bar`, `dp-header-body`, `dp-body`, `dp-section`, `dp-list`,
   `dp-thinkers`, `dp-tension`, `dp-action`) så att detaljpanelen ser likadan ut på
   alla sidor.
