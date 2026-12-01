# Agenda sync 2026-12-01

Platform: 145 sessions, 571 speaker listings. Embed sessions matched: 144.

Files to update: `_partials/agenda-day-1.html` (9 edits), `_partials/agenda-day-2.html` (5 edits), `_partials/agenda-day-3.html` (9 edits), `_partials/agenda-day-4.html` (4 edits), `js/speakers-data.js` (16 edits), `js/speakers-photos.js` (11 edits), `data/speaker-bios-1.json` (3 edits), `data/speaker-bios-2.json` (5 edits), `data/speaker-bios-3.json` (3 edits), `data/speaker-bios-4.json` (2 edits), `_partials/agenda-filters.html` (1 edits)

## Filters (1)
- “Search by Room” chips now: Gran Bávaro, Bar Higuey (Panel Debate), Carpa 1 (Fishbowl Discussion), Carpa 2 (Fishbowl Discussion), Carpa 3 (Fishbowl Discussion), Carpa 4 (Fishbowl Discussion), Punta Cana 1 (Panel Debate), Punta Cana 2 (Panel Debate), Santo Domingo (Panel Debate), Mallorca 1 (Bávaro Palace Hotel), Mallorca 2 (Bávaro Palace Hotel), Mallorca 3 (Bávaro Palace Hotel), Menorca (Bávaro Palace Hotel), ro Hotel Beach, ro Hotel Palace

## New sessions (1)
- Day 1: Opening Night: Dominican Cocktail (8:30 PM)

## Removed sessions (2)
- Day 1: Anti-Corruption Show Stopper: Activists on the Frontline Music Haga Que Pasa (Colombia) (7:30 PM)
- Day 1: Opening Night (8:30 PM)

## Descriptions (1)
- Day 2: Who Benefits from Opaque Debt?: Secrecy and Corruption in Sovereign Lending (5.1)

## Session line-ups changed (8)
- Powering Impact: Collective Action Against Corruption (10.5)
- Anti-Corruption as Conflict Prevention: Lessons Learned from Conflict-affected Settings (4.3)
- Harnessing Artificial Intelligence to Combat Corruption in Government (4.5)
- Who Benefits from Opaque Debt?: Secrecy and Corruption in Sovereign Lending (5.1)
- Cracking Open Capture: Turning Political Windows into Lasting Change (7.1)
- 10 years after the Panama Papers: Defending Ownership Transparency and Following the Money Across Borders (8.3)
- Political Corruption: The Delicate Role that Prosecutors and Judges must play (10.1)
- Autocracy in the Making: Is It Possible to Stop State Capture Before It’s Too Late? (10.8)

## Speakers added (7)
- Dr. Laura Oana Stefan
- Jonathan Gador
- Joszef Peter Martin
- Mary Awelana Addah
- Maurice Nyambe
- Sara Bandali
- Thom Townsend

## Speakers removed (16)
- Afshin Nazir
- Alyona Vandysheva
- Anita Jella
- Arghemar Perez-Sanguinetti
- Charles Ondieki
- Emily Wegener
- Franklin De Vrieze
- Jonas Henriques
- Jonathan Bourguignon
- Katherine Wilkins
- Kimairis Toogood
- Laura Stefan
- Lourdes Maldonado
- Maria Aguado
- Phillippe Jaeglé
- Prof. Lewis Chilufya

## Job titles (1)
- Muriel Poisson: UNESCO International Institute for Educational Planning (IIEP)

## Photos added (8)
- Dr. Laura Oana Stefan
- Jonathan Gador
- Joszef Peter Martin
- José Luis Vargas Valdez
- Katherine Ellena
- Mary Awelana Addah
- Muriel Poisson
- Sara Bandali

## Photos removed (3)
- Afshin Nazir
- Alyona Vandysheva
- Prof. Lewis Chilufya

## Bios added (5)
- Dr. Laura Oana Stefan
- Jonathan Gador
- José Luis Vargas Valdez
- Muriel Poisson
- Thom Townsend

## Bios removed (9)
- Afshin Nazir
- Arghemar Perez-Sanguinetti
- Charles Ondieki
- Emily Wegener
- Jonas Henriques
- Jonathan Bourguignon
- Katherine Wilkins
- Laura Stefan
- Prof. Lewis Chilufya

## Applied and verified
All 11 files patched on Lanlan; every deployed_sha256 matched expected_sha256.json. Verification re-run: "No differences".

## Needs a person
Two new rooms on the platform are tagged "Location: Teatro Hotel Beach" and "Location: Teatro Hotel Palace" (no "Room " prefix like the other rooms). Because of that:
- the "Search by Room" filter got two chips with cut-off labels ("ro Hotel Beach", "ro Hotel Palace") that don't match any session;
- the Teatro sessions show the location as an ordinary tag instead of the room badge next to the time.
Fix: rename the two tags on the platform to "Room Location: Teatro Hotel Beach/Palace" (the next sync then corrects the embed), or have sync/sync.py accept the "Location:" prefix.
