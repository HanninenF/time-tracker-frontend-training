# AGENTS.md

## Projektets syfte

Det här repot är ett träningsprojekt för frontendutveckling. Målet är att stegvis bygga en
Time Tracker-frontend med Angular, HTML och CSS, samtidigt som användaren lär sig hur
struktur, layout, komponenter, formulär, state och tillgänglighet hänger ihop.

Originalappen finns i repot `time-tracker`. Den här versionen ska utvecklas separat och
användas som övningsyta.

## Arbetssätt

- Utgå från att användaren vill lära sig och skriva koden själv.
- Förklara uppgiften och ge små, avgränsade steg.
- Börja med en ledtråd om användaren ber om hjälp; ge mer konkret hjälp först när det behövs.
- Skriv inte hela lösningen åt användaren om det inte uttryckligen efterfrågas.
- Bevara en fungerande och enkel kodbas efter varje övning.
- Kör relevanta tester eller `npm run build` efter ändringar.
- Använd feature branches för större övningar och funktioner.

## Kvalitetskontroller

- Granska squiggly lines och rapporterade regler från SonarQube for IDE innan en ändring
  anses klar.
- När SonarQube for IDE rapporterar en regel ska regel-id:t och rekommendationen läsas,
  exempelvis `typescript:S5914`, och problemet åtgärdas eller motiveras tydligt.
- SonarQube for IDE utan Connected Mode är en lokal kontroll och ersätter inte en
  SonarQube-analys i CI.
- Använd [SonarQube Connected Mode](https://docs.sonarsource.com/sonarqube-server/2025.2/user-guide/connected-mode)
  när projektet senare kopplas till en server eller ett SonarQube Cloud-projekt för att
  synkronisera Quality Profile och regler.
- Kör projektets lokala kvalitetskontroller före avslut när de är relevanta:
  `npm run lint`, `npm run stylelint`, `npm run format:check`, `npm test` och `npm run build`.

## Teknisk riktning

- Projektet använder Angular med standalone components och TypeScript.
- Frontendens struktur och presentation prioriteras före backend och affärslogik.
- Bygg appen mobile-first: utgå från en mobilappslik upplevelse och utöka sedan för större
  skärmar.
- Välj komponenter, storlekar, klickytor och placeringar med touch och enhandsanvändning i
  åtanke.
- Använd semantisk HTML, responsiv SCSS och tydliga tillgänglighetsattribut.
- Håll komponenter små och fokuserade när nya delar introduceras.
- Undvik att lägga till bibliotek om uppgiften kan lösas med befintlig Angular-, HTML- eller CSS-funktionalitet.

## Projektets tänkta funktioner

Appen ska så småningom kunna:

- starta och stoppa en tidtagare
- registrera arbetstid manuellt
- visa sammanfattningar för dag och vecka
- visa, filtrera, redigera och ta bort arbetspass
- hantera loading-, empty- och error states

Funktionerna ska läggas till stegvis genom övningar. Börja inte med full datalagring eller
backendintegration om användaren arbetar med en övning i layout eller komponentstruktur.

## Git

- `main` är stabil basbranch.
- Branchnamn följer formatet `<type>/<scope>-<kort-beskrivning>`.
- Tillåtna typer är `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `style` och `perf`.
- Använd kebab-case i scope och beskrivning, till exempel `feat/app-shell` eller
  `fix/timer-reset`.
- Träningsövningar namnges efter vad övningen bygger, inte efter ett generiskt nummer.
- Föreslå branchens scope och beskrivning efter att övningens mål är bestämt.
- Commit och push endast när användaren ber om det eller bekräftar det.
- Förstör inte användarens befintliga ändringar.

## Dokumentation

Planen och projektförklaringen finns i `docs/README.md`. Uppdatera dokumentationen när
projektets arbetssätt eller övningsprogression ändras.
