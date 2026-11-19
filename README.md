# /lampenfieber

**Ein Claude-Skill, der aus deinem Inhalt eine fertige Präsentation im eigenen Canva-Stil baut.**
Du gibst Material rein (Aufgabenblatt, PDFs, Stichpunkte, Thema) und bekommst eine `.pptx`, die du in Canva hochlädst und dort weiter bearbeitest. Sprechernotizen sind dabei. Für Unterrichtsstunden gibt es auf Wunsch auch Arbeitsblatt, Lösungen und Ablaufplan.

---

## Inhalt
1. [Funktionen](#funktionen)
2. [Voraussetzungen](#voraussetzungen)
3. [Installation (Schritt für Schritt)](#installation-schritt-für-schritt)
4. [Benutzung (Schritt für Schritt)](#benutzung-schritt-für-schritt)
5. [Beispiel-Befehle](#beispiel-befehle)
6. [In Canva bringen](#in-canva-bringen)
7. [Stile](#stile)
8. [Folientypen](#folientypen)
9. [Unterrichtsstunde mit Material](#unterrichtsstunde-mit-material)
10. [Engine ohne Claude nutzen](#engine-ohne-claude-nutzen)
11. [Probleme und Lösungen](#probleme-und-lösungen)
12. [Dateien im Repo](#dateien-im-repo)

---

## Funktionen

| Funktion | Was passiert |
| --- | --- |
| **Inhalt lesen** | Claude liest alles, was du anhängst: PDFs (auch eingescannte Seiten), Word, PowerPoint, Bilder, Stichpunkte, Aufgabenblätter. Vorgaben aus der Aufgabe (Zeit, Gruppengröße, Kriterien) haben Vorrang. |
| **Ablauf planen** | Einstieg mit Haken, eine Aussage pro Folie, höchstens 4 bis 5 Punkte, Layouts wechseln sich ab. Etwa 1 bis 1,5 Minuten pro Folie. |
| **Texte schreiben** | Kurz und so, wie ihr selbst redet („ihr“ in der Klasse, „Sie“ beim Kunden). Keine typischen KI-Floskeln, keine Emojis. Fakten nur aus deinem Material. |
| **Folien bauen** | 20 Folientypen: Titel, Statement, Zitat, Foto-Karte, Icon-Zeilen, Karten, Statistik, Baum, Zeitstrahl, Vergleich, Prozess, Fünfsatz, Skala, Mindmap, Vorher/Nachher, Arbeitsauftrag, Auflösung, Schluss, Quellen und eine eigene Sonderfolie. |
| **Drei Stile** | `buehne` (Blau, wie PoliCheck und Bühne frei), `stage` (Crimson-Rot, wie Dortmund becomes the stage), `dwd` (DWD-Grün). Eigene Farbe geht auch. |
| **Sprechernotizen** | Auf jeder Folie: wer spricht, was gesagt oder gefragt wird, wie lange. Zusätzlich als Datei `*_notizen.json`, weil Canva Notizen beim Import verliert. |
| **A4-Material** | Arbeitsblatt, Beobachtungsbogen, Lösungen, Ablaufplan und Regie-Seite mit Sprechtexten. Gleicher Stil, druckfertig als PDF. |
| **Text-Prüfung** | Die Engine meldet jeden Text, der nicht in sein Feld passt. Claude kürzt, bis keine Meldung mehr kommt. |
| **Keine KI-Bilder** | Statt KI-Bildern gibt es Foto-Platzhalter, die du in Canva mit Canva-Fotos oder eigenen Fotos füllst. |
| **Canva-Nacharbeit** | Wenn Canva verbunden ist, prüft Claude die hochgeladene Präsentation, trägt die Notizen wieder ein und benennt das Design. Gespeichert wird erst nach deinem Ja. |

---

## Voraussetzungen

- Ein Claude-Konto, auf dem **Code-Ausführung** eingeschaltet ist. Ohne die laufen Skills nicht.
- Ein **Canva-Konto** zum Hochladen und Weiterbearbeiten.
- Optional: der **Canva-Connector** in Claude. Dann kann Claude die Präsentation in deinem Canva prüfen und nachbessern.
- Nur für die Installation in Claude Code: [Claude Code](https://code.claude.com) auf deinem Rechner.

---

## Installation (Schritt für Schritt)

Es gibt drei Wege. Du brauchst nur einen davon.

### Weg 1: Über die Vorschlagskarte im Chat (am einfachsten)
1. In dem Chat, in dem der Skill gebaut wurde, steht eine Karte „lampenfieber“.
2. Auf der Karte auf **Speichern** klicken.
3. Fertig. Der Skill liegt jetzt in deinem Claude-Konto unter **Customize → Skills**.

### Weg 2: In claude.ai oder der Claude-Desktop-App hochladen
1. **Code-Ausführung einschalten:** **Settings → Capabilities** öffnen und **„Code execution and file creation“** einschalten. In der neueren Ansicht heißt der Schalter „Create and edit files“.
2. **ZIP holen:** In diesem Repo die Datei [`lampenfieber.zip`](lampenfieber.zip) öffnen und auf **Download** klicken. In der ZIP liegt ein Ordner `lampenfieber` mit der `SKILL.md`.
   *Nicht* „Code → Download ZIP“ von GitHub nehmen. Dann heißt der Ordner `lampenfieber-skill-main`, und der Name muss genau zum Skill passen.
3. **Skills öffnen:** In Claude links **Customize → Skills** öffnen.
4. Auf **„+“** klicken, dann auf **„+ Create skill“** und dann auf **„Upload a skill“**.
5. Die `lampenfieber.zip` auswählen.
6. Prüfen, ob der Skill in der Liste steht und eingeschaltet ist.

### Weg 3: In Claude Code (Terminal)
1. Terminal öffnen.
2. Repo herunterladen:
   ```bash
   git clone https://github.com/Umuttopa139/lampenfieber-skill.git
   ```
3. Skill-Ordner anlegen und Dateien hineinkopieren:
   ```bash
   mkdir -p ~/.claude/skills/lampenfieber
   cp -r lampenfieber-skill/SKILL.md lampenfieber-skill/engine lampenfieber-skill/examples ~/.claude/skills/lampenfieber/
   ```
   Unter Windows (PowerShell):
   ```powershell
   mkdir $HOME\.claude\skills\lampenfieber
   copy lampenfieber-skill\SKILL.md $HOME\.claude\skills\lampenfieber\
   ```
4. Claude Code starten (`claude`). Einen Neustart braucht es nicht.
   Gab es den Ordner `~/.claude/skills` vorher noch gar nicht, einmal `/reload-skills` eingeben.
5. Test: `/lampenfieber` eintippen. Der Befehl muss in der Vorschlagsliste auftauchen.

**Später aktualisieren:** Im Ordner `lampenfieber-skill` einmal `git pull` ausführen und Schritt 3 wiederholen.

---

## Benutzung (Schritt für Schritt)

1. **Neuen Chat öffnen.** Das geht in claude.ai, in der Desktop-App oder in Claude Code.
2. **Material anhängen:** Aufgabenstellung, PDFs, Word-Dateien, alte Präsentationen, Fotos. Alles, was in die Präsentation soll.
3. **Befehl schreiben:** Am Anfang `/lampenfieber`, dahinter in einem Satz Zweck, Dauer und Gruppe. Zum Beispiel:
   > /lampenfieber Unterrichtsstunde zum Thema Präsentieren, 30 Minuten wir zu viert (Umut, Levi, Leon, Maurice), 15 Minuten Aufgaben für die Klasse.

   In Claude Code ist `/lampenfieber` ein echter Befehl. In claude.ai und der Desktop-App erkennt Claude den Skill am Namen im Text. Du kannst deshalb auch schreiben: „Nutze lampenfieber für …“
4. **Annahmen lesen:** Claude schreibt am Anfang in einem Satz, wovon er ausgeht (Zweck, Dauer, Stil). Passt etwas nicht, sag es sofort.
5. **Warten:** Claude liest das Material, plant den Ablauf, baut die Folien und prüft jede Folie.
6. **Dateien holen:** Du bekommst
   - `Name.pptx` mit der Präsentation,
   - `Name_notizen.json` mit allen Sprechernotizen,
   - bei Unterrichtsstunden zusätzlich das A4-Material als `.pptx` (für Canva) und `.pdf` (zum Drucken).
7. **In Canva hochladen:** siehe [In Canva bringen](#in-canva-bringen).
8. **Änderungen:** Schreib einfach, was anders soll, zum Beispiel „Folie 7 kürzer“, „mehr Interaktion am Anfang“ oder „Stil stage statt buehne“. Claude baut dann neu.

### Was du im Befehl angeben kannst (alles optional)
| Angabe | Beispiel | Ohne Angabe |
| --- | --- | --- |
| Zweck | Unterrichtsstunde, Referat, Pitch, Chef-Präsentation | wird aus dem Material abgeleitet |
| Dauer | 30 Minuten, 10 Minuten Pitch | wird abgeleitet, sonst etwa 15 Folien |
| Sprecher | „zu viert: Umut, Levi, Leon, Maurice“ | eine Person |
| Stil | `buehne`, `stage`, `dwd`, „in Orange #FF7A00“ | Schule → buehne, Kunde/Englisch → stage, DWD → dwd |
| Sprache | „auf Englisch“ | wie das Material |
| Material | „mit Arbeitsblatt und Ablaufplan“ | bei Unterrichtsstunden automatisch |
| Wortmarke/Logo | „Logo: K&P“ oder Logo-Datei anhängen | Claude erfindet eine passende Wortmarke |

---

## Beispiel-Befehle

```text
/lampenfieber Referat über Gestaltgesetze, 10 Minuten, allein. Material im Anhang.
```
```text
/lampenfieber Pitch auf Englisch für einen Kunden, Stil stage, Logo "K&P", 12 Minuten, wir sind zu dritt.
```
```text
/lampenfieber Präsentation für meinen Chef über unseren KI-Workflow, Stil dwd, einfach erklärt, 8 Minuten.
```
```text
/lampenfieber Unterrichtsstunde 45 Minuten (30 Input, 15 Aufgaben) zum Thema Feedback, mit Arbeitsblatt, Lösungen und Ablaufplan.
```

---

## In Canva bringen

1. **canva.com** öffnen und anmelden.
2. Auf **„Hochladen“** klicken oder die `.pptx` einfach ins Canva-Fenster ziehen.
3. Canva wandelt die Datei in eine normale, bearbeitbare Präsentation um.
4. **Prüfen:** Folien durchklicken. Die Schriften (TT Firs Neue, Poppins, League Spartan, Montserrat) gibt es in Canva, sie werden mit übernommen.
5. **Notizen:** Canva übernimmt keine Sprechernotizen.
   - **Mit Canva-Connector:** Schreib Claude „ist in Canva“. Claude findet das Design, schaut sich jede Folie an, trägt die Notizen wieder ein und benennt das Design um. Vorher fragt er dich.
   - **Ohne Connector:** Die Notizen stehen in `Name_notizen.json` und im Ablaufplan.
6. **Fotos:** Die grauen Felder „Foto in Canva einfügen“ anklicken und ein Canva-Foto oder ein eigenes Foto hineinziehen.
7. **Animationen** (zum Beispiel: Lösung erst nach dem Raten zeigen) in Canva selbst setzen. Wo sie sinnvoll sind, steht es in den Notizen.

---

## Stile

| | `buehne` | `stage` | `dwd` |
| --- | --- | --- | --- |
| Vorbild | PoliCheck, Bühne frei | Dortmund becomes the stage | Bühne-Stil für die DWD GmbH |
| Akzentfarbe | Blau #2364DD | Crimson #C8102E | DWD-Grün #009B4D |
| Hintergrund | Hellgrau #F5F5F5 mit weißen Kreisen und Ringen | weiß-grauer Verlauf | wie buehne |
| Überschrift | TT Firs Neue | League Spartan, fett | TT Firs Neue |
| Text | Poppins | Montserrat, Stichpunkte in GROSSBUCHSTABEN | Poppins |
| Typisch | Icon-Zeilen, Pills, Baum, Kreis-Statistik | weiße Karte mit Fotohälfte und Pfeil-Stichpunkten | wie buehne |

Eigene Farbe: „Stil buehne in #FF7A00“. Claude rechnet die hellen Töne dazu selbst aus.

---

## Folientypen

| Typ | Wofür |
| --- | --- |
| `title` | Titelfolie mit Namen („Presented By“) |
| `statement` | große Frage oder These, optional mit Daumen-Icons zur Abstimmung |
| `quote` | Zitat mit Quelle und Pointe |
| `split` | Karte mit Foto und bis zu 5 Pfeil-Stichpunkten (Stage-Stil) |
| `rows` | Icon-Zeilen, optional mit Infokarte rechts |
| `cards` | 2 bis 6 Karten mit Icon, optional mit Merksatz darunter |
| `stats` | große Zahlen in Kreisen, Größe nach Wert |
| `tree` | Gliederung in 2 bis 4 Äste |
| `timeline` | Ablauf oder Agenda mit Klammern (z. B. „30 Minuten: wir“) |
| `compare` | A gegen B in zwei Spalten |
| `process` | 2 bis 4 Schritte mit Pfeilen und Chips |
| `numbered` | nummerierte Methode, z. B. Fünfsatz |
| `scale` | Skala 1 bis 10 für Aufstellungsübungen |
| `mindmap` | Brainstorming mit leeren Ästen |
| `beforeAfter` | Vorher und Besser nebeneinander |
| `task` | Arbeitsauftrag mit Timer |
| `pairs` | Auflösung oder Zuordnung |
| `end` | Schlussfolie mit Kernsatz |
| `sources` | Quellen |
| `custom` | freie Sonderfolie |

---

## Unterrichtsstunde mit Material

Bei einer Unterrichtsstunde baut der Skill automatisch:
- **Ablauf:** Einstieg mit Aktivierung (Rollenspiel, Aufstellung, Brainstorming), Input mit Mitmach-Teilen, Arbeitsphase mit Timer, Auflösung, Abschluss mit Rückblick auf den Einstieg.
- **Sprecher-Aufteilung:** Wer welchen Teil übernimmt, steht in den Notizen jeder Folie.
- **A4-Material im gleichen Stil:**
  - Arbeitsblatt mit Aufgaben, Materialtext und Tabellen zum Ausfüllen
  - Beobachtungsbogen, zum Beispiel zum Ankreuzen bei einer Vorführung
  - Lösungen für euch oder die Lehrkraft
  - Ablaufplan mit den Spalten Zeit, Wer, Inhalt, Methode und Folie, dazu eine Material-Checkliste
  - Regie-Seite mit Sprechtexten, etwa für ein Rollenspiel oder ein Experiment

---

## Engine ohne Claude nutzen

Die Engine in `engine/lampenfieber.js` läuft auch allein:

```bash
npm install pptxgenjs react react-dom react-icons sharp
node engine/lampenfieber.js examples/buehne-frei.spec.js out/
node engine/lampenfieber.js examples/stage-pitch.spec.js out/
```

Die Folien werden in einer `spec.js` beschrieben. Den Aufbau zeigen die beiden Beispiele in `examples/`, alle Felder stehen in der `SKILL.md`. Ausgabe:
- `out/Name.pptx`
- `out/Name_notizen.json`
- optional das A4-Material

---

## Probleme und Lösungen

| Problem | Lösung |
| --- | --- |
| Skill wird nicht benutzt | Den Namen im Text nennen: „Nutze lampenfieber …“. In claude.ai muss die Code-Ausführung an sein. |
| `/lampenfieber` erscheint in Claude Code nicht | Prüfen, ob der Pfad `~/.claude/skills/lampenfieber/SKILL.md` stimmt. Dann `/reload-skills` eingeben. |
| Upload in claude.ai klappt nicht | Die `lampenfieber.zip` aus dem Repo nehmen, nicht „Download ZIP“ von GitHub. Der Ordner in der ZIP muss genau `lampenfieber` heißen. |
| „Paket fehlt“ beim Bauen | `npm install pptxgenjs react react-dom react-icons sharp` |
| Text in Canva etwas breiter als in der Vorschau | Normal, weil die Vorschau Ersatzschriften nutzt. Claude kürzt Texte deshalb vorsorglich. Notfalls in Canva das Textfeld etwas breiter ziehen. |
| Sprechernotizen fehlen in Canva | Canva übernimmt keine Notizen. Claude trägt sie per Canva-Connector wieder ein, oder du nimmst sie aus `Name_notizen.json`. |
| Linien sind verrutscht | Sollte nicht mehr passieren, die Engine zeichnet Linien als schmale Flächen. Sonst Claude Bescheid sagen. |

---

## Dateien im Repo

| Datei | Zweck |
| --- | --- |
| `SKILL.md` | Der Skill: Ablauf, Schreibregeln, Stile, Folientypen und die eingebettete Engine |
| `lampenfieber.zip` | Fertiges Paket zum Hochladen in claude.ai (Customize → Skills) |
| `engine/lampenfieber.js` | Die Präsentations-Engine |
| `examples/buehne-frei.spec.js` | Beispiel: Unterrichtsstunde im Stil buehne, mit Arbeitsblatt |
| `examples/stage-pitch.spec.js` | Beispiel: Business-Pitch im Stil stage |

Quellen zur Installation: [Claude Hilfe-Center: Use skills](https://support.claude.com/en/articles/12512180-use-skills) · [Claude Code Docs: Skills](https://code.claude.com/docs/en/skills.md)
