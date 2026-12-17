# Movie Collection

En React-övning där du ska vidareutveckla din filmsamling genom att hämta filmdata från ett externt API istället för en lokal JSON-fil.

## Syfte

Att träna på hur följande fungerar tillsammans i React:

- `useState` – hantera vald film.
- `useEffect` –  genomföra API-anrop och reagera på förändringar i state.
- `fetch()` – hämta data från ett API.
- `async/await` – hantera asynkrona anrop.
- `try/catch` – hantera eventuella fel.
- Villkorlig rendering – visa filminformation eller felmeddelanden.

## Kom igång

1. Klona projektet.
2. Öppna projektet i VS Code.
3. Installera dependencies med `npm install`.
4. Starta projektet med `npm run dev`.

## API

| Metod | Endpoint | Beskrivning |
|-------|----------|-------------|
| GET   | `/movies` | Hämtar alla filmer. |
| POST  | `/movie` | Hämtar en specifik film baserat på dess ID. |

**Base URL:** https://moviepickerapi.vercel.app

Lycka till!