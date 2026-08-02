# Time Tracker — frontendträning

Det här projektet är ett praktiskt träningsprojekt för att lära sig bygga frontend med
Angular, HTML och CSS.

Vi utgår från idén om en enkel **Time Tracker** där användaren kan:

- starta och stoppa en tidtagare
- registrera arbetstid manuellt
- se dagens och veckans sammanfattning
- bläddra bland tidigare arbetspass
- filtrera och redigera historik

## Vad är träningsprojektet?

Det här är en separat övningsversion av appen. Den ska byggas steg för steg från ett
enkelt UI-skal till en komplett frontend. Poängen är inte att kopiera färdig kod, utan att
förstå hur delarna hänger ihop och själv skriva så mycket som möjligt.

## Mobile-first och app-lik upplevelse

Time Tracker ska i första hand vara en mobilanpassad webbapplikation. När vi väljer
komponenter, layout, storlekar och interaktioner ska vi tänka ungefär som när vi bygger en
mobilapp, även om lösningen körs i webbläsaren.

Det innebär att vi prioriterar:

- tydlig och enkel information på små skärmar
- touchvänliga knappar, fält och klickytor
- en layout som fungerar bekvämt med en hand
- korta flöden och få steg för vanliga handlingar
- komponenter som känns som delar av en app, inte som ett traditionellt skrivbordsformulär
- responsiv utökning för större skärmar utan att desktop-layouten styr mobilupplevelsen

Mobile-first betyder inte att desktop ignoreras. Vi börjar med den minsta skärmen och
bygger sedan ut layouten när det finns mer utrymme.

Vi börjar med gränssnittet och lägger på funktionalitet successivt. Därför är det helt okej
att knappar och formulär först bara är visuella. Beteendet kommer i senare övningar.

## Vad du får träna på

- semantisk HTML och komponentstruktur
- SCSS, layout, responsiv design, mobile-first och design tokens
- Angular standalone components
- inputs, outputs och komponentkommunikation
- formulär och användarinteraktion
- state, loading states, empty states och error states
- tillgänglighet och tangentbordsnavigation
- tester och kvalitetssäkring

## Arbetssätt

Varje övning ska ha ett tydligt mål och avgränsade filer. Du skriver lösningen själv och
kan be om hjälp i tre nivåer:

1. en ledtråd
2. en mer konkret riktning
3. en komplett lösning att jämföra med

Efter varje större steg kör vi projektet och kontrollerar resultatet i webbläsaren.

## Första målet

Skapa ett appskal med:

- header och appnamn
- huvudområde för tidtagaren
- område för manuell registrering
- område för sammanfattning
- område för historik

Fokusera först på struktur och layout. Ändra inte affärslogik eller backend innan skalet
känns stabilt.

## Relation till originalappen

Originalprojektet finns kvar separat i `time-tracker`. Den här mappen är träningsytan och
ska kunna utvecklas i egen takt utan att originalappen påverkas.

## Relaterad dokumentation

- [Arkitektur och persistens](./architecture.md)
