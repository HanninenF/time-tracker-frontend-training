# Arkitektur

## Mål

Time Tracker ska vara en mobilanpassad webbapplikation med en app-lik upplevelse. Den ska
kunna utvecklas stegvis från lokal funktionalitet till eventuell synkning mellan enheter.

## Persistensstrategi

Persistens byggs i nivåer:

1. **Lokal state** för UI och pågående interaktioner.
2. **`localStorage`** för små preferenser, till exempel valt tema, filter och andra enkla
   inställningar.
3. **IndexedDB** för tidsregistreringar, historik och offline-data.
4. **Backend och API** när användarkonton, säkerhetskopiering eller synkning mellan flera
   enheter behövs.

Appen ska börja lokalt och enkelt. Backend ska inte introduceras innan frontendens flöden
och datamodell är tillräckligt tydliga.

## Local-first med IndexedDB och SQLite

När backend införs kombineras IndexedDB och SQLite i stället för att ersätta IndexedDB:

```text
Mobil webbapp
    └── IndexedDB
        lokal data + offline-data + sync queue
              ↕ API
Backend
    └── SQLite
        permanent serverlagring
```

Flödet blir då:

1. Spara ändringen direkt i IndexedDB.
2. Lägg ändringen i en kö om den inte kan synkas direkt.
3. Synka kön mot API:t när nätverket är tillgängligt.
4. Spara den synkade datan permanent i SQLite.
5. Hämta serverdata igen om en ny enhet används eller lokal browserdata har rensats.

Det skyddar synkad data om användaren rensar browserdata och gör data tillgänglig på flera
enheter. Data som ännu inte hunnit synkas kan däremot fortfarande gå förlorad om IndexedDB
rensas eller om appen körs i privat läge. Synkning kräver också användaridentitet,
konflikthantering och en tydlig strategi för vilken version av en ändring som gäller.

SQLite ska normalt ligga på backend och nås via ett API. SQLite i WebAssembly kan användas
för lokal lagring, men använder fortfarande browserns lagringsutrymme och ersätter inte
backend-synkning.

## Timerdata

En pågående timer ska spara tidpunkter, inte uppdatera och spara antal sekunder varje sekund.

```ts
{
  startedAt: '2026-08-02T19:30:00.000Z',
  stoppedAt: null,
}
```

Förfluten tid räknas ut från `startedAt`. Därför fortsätter timern att fungera även om
browsern stängs, mobilen låses eller appen tillfälligt lämnar förgrunden.

## Framtida lager

```text
Angular UI
    ↓
State/store
    ↓
Local persistence
    ↓
Senare: API och synkning
```

En PWA kan senare ge installation, cache och offline-laddning. PWA-teknik ersätter dock
inte själva persistensen; data behöver fortfarande sparas i `localStorage`, IndexedDB eller
en backend.

## Arkitekturbeslut

- Börja med lokal funktionalitet och undvik backend i tidiga övningar.
- Använd `localStorage` för små inställningar.
- Använd IndexedDB när tidsregistreringar och historik ska överleva omladdningar och kunna
  fungera offline.
- Lägg till API och synkning först när flera enheter eller användarkonton är ett faktiskt
  krav.
