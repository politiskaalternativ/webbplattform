# Politiska Alternativ

En politiskt obunden kunskapsplattform för självständigt politiskt tänkande och konstruktiva politiska samtal.

**Från politiska positioner till politiska samtal.**

När vi ser fler dimensioner i politiken får vi större förståelse för varandras perspektiv.

**https://politiskaalternativ.se/**

## Innehåll

- [Vad är det här?](#vad-är-det-här)
- [Metodologiska principer](#metodologiska-principer)
- [AI-analysen](#ai-analysen)
- [Agent Skill](#agent-skill)
- [Sidorna](#sidorna)
- [Varför politisk neutralitet](#varför-politisk-neutralitet)
- [Data och källor](#data-och-källor)
- [Teknik](#teknik)
- [Fortsatt utveckling](#fortsatt-utveckling)
- [Licens](#licens)

## Vad är det här?

Politiska Alternativ vill skapa förutsättningar för samtal där idéer bedöms utifrån sitt innehåll snarare än sin politiska tillhörighet. Plattformen erbjuder kunskap och analysverktyg för att förstå politiska perspektiv, pröva egna antaganden och utveckla självständigt politiskt omdöme.

### Bortom politiska skiljelinjer

Den traditionella höger–vänsterskalan har ett historiskt och analytiskt värde, men kan inte ensam beskriva dagens komplexa politiska landskap. Människor som skiljer sig åt i vissa frågor kan samtidigt dela grundläggande värderingar och synsätt i andra.

Fler dimensioner synliggör både samsyn och skillnader. Genom att synliggöra denna komplexitet kan vi motverka låsta politiska positioner och skapa bättre förutsättningar för samtal, reflektion och gemensamt resonerande. Meningsskiljaktigheter behöver inte utgöra ett hinder för förståelse.

Ideologier och politiska kartor används därför som analytiska verktyg, inte som facit för människors politiska identitet.

### Från intention till konsekvens

Politiska åtgärder kan verka direkt eller genom förändrade incitament, beteenden och institutionella förutsättningar. En jämförelse som enbart fokuserar på första ordningens effekter riskerar att ge direktverkande åtgärder ett kommunikativt försteg och förbise både indirekt nytta och oavsiktliga följder.

Alternativ ska därför analyseras med jämförbart djup, utifrån sina förändringsmekanismer, förutsättningar, kostnader, målkonflikter och möjliga konsekvenser i flera led. Längre effektkedjor är inte i sig bättre; varje kausalt led behöver prövas mot belägg och osäkerhet. Effektordning är inte heller detsamma som tidshorisont.

### Kunskap som grund för samtal

Biblioteket, de ekonomiska filosofierna, de politiska strategierna och kartorna ger olika ingångar till politisk förståelse. AI-verktygen stödjer fördjupning och analys. Syftet är inte att användaren ska välja en politisk identitet eller ändra åsikt, utan att utveckla förmågan att förstå, jämföra och pröva resonemang.

Sajten är statisk, utan inloggning, konton eller inbyggd AI. Användaren kan ta med sig en färdig instruktion till en extern AI-tjänst (Claude, ChatGPT eller liknande) eller en portabel skill till sin AI-kodningsagent.

## Metodologiska principer

Plattformen bygger på sex metodprinciper.

| Princip | Innebörd |
|---|---|
| Transparens | Synliggör värderingar, antaganden och utgångspunkter. |
| Konsekvens | Pröva om principer och slutsatser är logiskt förenliga. |
| Jämförbarhet | Analysera alternativ enligt jämförbara kriterier, tidsperspektiv och analysdjup. |
| Systemtänkande | Undersök mekanismer, återkopplingar och direkta och indirekta effekter. |
| Intellektuell öppenhet | Pröva egna antaganden och förstå alternativa perspektiv på deras egna villkor. |
| Framsyn | Utforska möjliga framtider och hur lösningar fungerar under förändrade förutsättningar. |

Skilj mellan värderingar, empiriska påståenden och prognoser. Redovisa osäkerhet och relevanta belägg. Politisk neutralitet innebär inte att alla faktapåståenden är lika väl underbyggda.

## AI-analysen

Sex valfria analyslägen kompletterar ideologiutforskaren: sakfrågeanalys, perspektivprövning, antagandeprövning, samsyn och skillnader, konstruktiva samtal och framsyn. De kan användas separat eller kombineras utan obligatorisk ordning. Gemensam metod och lägesinstruktioner finns i [analyslagen.md](docs/ai/analyslagen.md). Scenarier är inte prognoser; politiska slutsatser lämnas till användaren.

Ett befintligt specialiserat verktyg finns på sidan [AI-analys](https://politiskaalternativ.se/verktyg.html). Du
kopierar en färdig, förskriven instruktion och klistrar in den som ditt första meddelande
i valfri AI-tjänst. Instruktionen talar sedan om för AI:n hur den ska svara varje gång du
anger en ideologi (t.ex. "liberalism" eller "konservatism").

Instruktionen ber AI:n leverera analysen i sex fasta delar:

1. **Sammanfattning** — en kort, neutral beskrivning av ideologins kärnvärden.
2. **Politisk position** — placering på tre axlar (Ekonomi: stat↔marknad, Frihet:
   libertariansk↔auktoritär, Kultur: progressiv↔konservativ) på en skala −10 till +10.
3. **Styrkor och svagheter** — direkta konsekvenser, deras följdeffekter och
   konsekvenser som kan uppstå i nästa led. Tidshorisonten bedöms separat.
4. **Kritik från fyra håll** — invändningar från vänster, höger, frihetligt och auktoritärt
   perspektiv, presenterade sakligt på sina egna villkor.
5. **Historiska och aktuella exempel** — upp till fyra exempel att fördjupa sig i,
   med land/rörelse, tidsperiod och koppling till ideologin.
6. **Utforska vidare** — förslag på 3–5 relaterade ideologier att fortsätta med.

Genomgående gäller principerna i instruktionen: politisk neutralitet, effektkedjor
snarare än ytliga påståenden, tydlig skillnad mellan fakta och tolkning, och epistemisk
ärlighet om vad som är osäkert. Hela instruktionstexten finns i
[`docs/ai/verktyg-personlig-ideologisk-ai-instruktion.md`](docs/ai/verktyg-personlig-ideologisk-ai-instruktion.md).

## Agent Skill

Utöver den kopierbara AI-instruktionen ovan finns en portabel
[Agent Skill](https://agentskills.io/specification) — en öppen standard för att ge
AI-kodningsagenter (Claude Code, Codex, OpenCode m.fl.) nya färdigheter. Skillen
`politisk-analys` låter en sådan agent granska artiklar, ledarsidor, kultursidor,
politiska förslag, tal, partiprogram och inlägg på X/Twitter eller Bluesky med samma
metod som resten av sajten: ideologisk vinkling, politiska strategier, effektkedjor i
tre led och en ekonomisk jämförelse. Användaren klistrar oftast in en länk till det som
ska granskas, annars texten direkt.

Skillen duplicerar ingen data — den hämtar `ideologies.js`, `strategies.js` och
`principles.json` live från detta repo vid varje analys, vilket minskar risken för att den hamnar i
otakt med sajtens innehåll. Källan finns i
[`skills/politisk-analys/`](skills/politisk-analys/), och en kopierbar
startprompt finns längst ned på [AI-analys-sidan](https://politiskaalternativ.se/verktyg.html).

## Sidorna

| Sida | Beskrivning |
|------|-------------|
| [Start](https://politiskaalternativ.se/) | Introduktion till flerdimensionellt politiskt tänkande, konstruktiva samtal, förändringsmekanismer och sex metodologiska principer. Jämförelsen visar en skala per dimension och avsnittet Fördjupning leder till ideologibiblioteket. |
| [Bibliotek](https://politiskaalternativ.se/bibliotek.html) | Referensbibliotek med 12 klassiska ideologier i jämförbar struktur (kärnprinciper, tänkare, inre spänningar), filtrerbart på teman som frihet, jämlikhet, ordning och hållbarhet. |
| [Strategier](https://politiskaalternativ.se/strategier.html) | 9 politiska strategier (populism, polarisering, klasspolitik, nationalism, identitetspolitik, teknokrati, triangulering, ledarpersonalisering, klientelism) i jämförbar struktur — mål, mobilisering, makttaktik och effektkedjor — med ett vägvalsdiagram som visar hur samma strategi kan leda till demokratisk förnyelse eller demokratisk tillbakagång beroende på hur den praktiseras. |
| [Religion](https://politiskaalternativ.se/religion.html) | Religion, makt och demokrati: politiska påverkansformer, institutionella dimensioner, demokratiska processer, effektkedjor och öppna reflektionsfrågor. |
| [Ekonomi](https://politiskaalternativ.se/ekonomi.html) | Visualisering och jämförelse av grundläggande ekonomiska filosofier, från planekonomi till fri marknad. |
| [Kartor](https://politiskaalternativ.se/ideologikarta.html) | Fyra modeller för politiska likheter och skillnader. Klick på en ideologis tolkningsområde, mittpunkt eller namn öppnar samma fördjupning som i biblioteket. |
| [AI och samhället](https://politiskaalternativ.se/ai.html) | AI, ägande, kontroll, pluralism och ömsesidig granskning av modeller, med öppna reflektionsfrågor. |
| [AI-analys](https://politiskaalternativ.se/verktyg.html) | Sex kompletterande analyslägen samt steg-för-steg-process för att kopiera in och använda den personliga ideologiska AI-instruktionen (se ovan), samt en kopierbar startprompt för Agent Skill-varianten som riktar sig mot AI-kodningsagenter. |

## Varför politisk neutralitet

Plattformen är politiskt obunden och ska inte bedriva opinionsbildning eller gynna någon ideologi. Perspektiv ska beskrivas på sina egna villkor och granskas med jämförbara krav på logik, belägg och konsekvensanalys.

Neutraliteten omfattar även presentationsmetoden: politiska etiketter får inte ersätta sakliga resonemang, och korta effektkedjor får inte automatiskt framstå som mer övertygande än indirekta förändringsmekanismer. Samtidigt ska osäkerheter i längre effektkedjor synliggöras.

Strategisidan visar hur institutionella villkor och vägval kan påverka demokratisk utveckling. Politiska kartor används för att förstå olika konfliktlinjer och deras begränsningar, inte för att låsa människor vid positioner.

Framgång handlar om fördjupad förståelse och bättre förutsättningar för samtal, inte om att användaren byter politisk uppfattning eller uppnår politisk enighet.

## Data och källor

| Fil | Innehåll |
|-----|----------|
| `src/lib/ideologies.js` | Gemensam datakälla för biblioteket och kartorna med 12 ideologier, kärnprinciper, tänkare och spänningar. |
| `src/lib/ideology-tags.js` | Delad taggning av ideologier (tema-kategorier och tagMap) som används av både bibliotek.html och ideologikarta.html. |
| `src/lib/strategies.js` | Datakälla för strategisidan — 9 strategier med mål, mobilisering, makttaktik, effektkedjor i tre led och vägval mellan demokratisk och auktoritär tillämpning. |
| `src/lib/economics.js` | Datakälla för ekonomisidan — 9 ekonomiska filosofier med grundpelare, statssyn, fördelning, positionering och intern kritik. |
| `src/lib/principles.json` | Det treaxliga ramverket (Ekonomi, Frihet, Kultur) på en skala från −10 till +10. |
| `src/lib/problems.json` | Historisk datakälla för problemkorten på den tidigare startsidan. |
| `docs/ai/verktyg-personlig-ideologisk-ai-instruktion.md` | Grundinstruktionen som används i AI-analysverktyget. |
| `skills/politisk-analys/` | Portabel Agent Skill för att granska artiklar, förslag, tal och sociala medier-inlägg (länk eller inklistrad text); hämtar ideologies.js/strategies.js/principles.json live istället för att duplicera dem. |

Automatiserad läsning för indexering och sammanfattning (t.ex. av AI-crawlers) är
tillåten så länge innehållet återges sakligt och med källhänvisning — se
[`llms.txt`](llms.txt) för fullständig policy.

## Teknik

Sajten är byggd som **vanilla HTML/CSS/JS utan ramverk eller byggsteg** — inget att
installera för att läsa koden, inga beroenden att hålla uppdaterade. JavaScript är
uppdelat i ES-moduler som laddas direkt av webbläsaren, nav och footer renderas
gemensamt av `src/components/shell.js`, och sajten publiceras statiskt via GitHub Pages.
Estetiken är editorial/filosofisk: gammelpapper-palett, seriftypografi (Cormorant
Garamond) för brödtext och monospace (DM Mono) för detaljer.

Vill du köra sajten lokalt eller bidra med kod? Se [`docs/STRUCTURE.md`](docs/STRUCTURE.md)
för arkitekturbeslut och en guide till att lägga till ideologier, strategier eller sidor.

## Fortsatt utveckling

- Förtydliga på sikt kartornas begränsningar och vidareutvärdera AI-analysens sex kompletterande analyslägen.
- Skapa och exportera personliga AI-instruktioner
- Flerspråkstöd (engelska)

Se [`docs/roadmap.md`](docs/roadmap.md) för aktuell status och planering.

## Licens

MIT — se [`LICENSE`](LICENSE).
