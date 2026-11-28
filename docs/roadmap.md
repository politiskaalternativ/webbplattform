# Roadmap

## Klart

Grundplattformen är byggd och publicerad på https://politiskaalternativ.se/:

- Åtta sidor: start, bibliotek, strategier, religion, ekonomi, ideologikarta, AI och samhället, AI-analys.
- Reflektionssida om AI, makt, pluralism och ömsesidig granskning.
- Religionssida om personlig övertygelse, politiskt inflytande, offentlig makt och demokratiska processer, med effektkedjor och öppna reflektionsfrågor.
- Ideologibibliotek med 12 ideologier i jämförbar struktur (`src/lib/ideologies.js`).
- Strategisida med 9 politiska strategier (populism, polarisering, klasspolitik,
  nationalism, identitetspolitik, teknokrati, triangulering, ledarpersonalisering,
  klientelism) i jämförbar struktur — mål, mobilisering, makttaktik och effektkedjor
  i tre led (`src/lib/strategies.js`), med ett vägvalsdiagram som visar hur samma
  strategi kan röra sig mot en demokratisk eller auktoritär bana beroende på hur den
  praktiseras, samt konkreta varningssignaler.
- Startsidejämförelse med fyra fiktiva personer på en respektive fem dimensioner, en linje per dimension, samt direkta och indirekta effektkedjor och sex metodprinciper.
- Treaxligt referensramverk (Ekonomi, Frihet, Kultur) för ideologisk analys.
- Fyra ideologiska kartor (Politisk kompass, Nolan, GAL–TAN och kulturell karta) med klickbara tolkningsområden som öppnar ideologibibliotekets fördjupning.
- Färdig AI-instruktion för personlig ideologianalys
  (`docs/ai/verktyg-personlig-ideologisk-ai-instruktion.md`).
- SEO/crawl-stöd: `robots.txt`, `sitemap.xml`, `llms.txt`.

## Nästa steg

- Koppling mellan ideologibiblioteket och strategisidan (vilka strategier
  förknippas ofta med vilka ideologier).
- Skapa och exportera personliga AI-instruktioner
- Flerspråksstöd (engelska).
- Förtydliga hur de olika positioneringssystemen ska tolkas och komplettera AI-analysen med perspektivprövning, antagandeprövning och framsyn.

Se [`README.md`](../README.md) för en fullständig beskrivning av vad som redan finns.
