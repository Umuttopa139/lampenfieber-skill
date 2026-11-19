# lampenfieber-skill

Claude-Skill `/lampenfieber`: Baut aus vorgegebenem Inhalt eine fertige Präsentation im eigenen Canva-Stil, als `.pptx` zum Hochladen in Canva, mit Sprechernotizen und auf Wunsch mit A4-Material (Arbeitsblatt, Beobachtungsbogen, Lösungen, Ablaufplan).

## Stile
- **buehne**: Blau #2364DD, weiße Kreise, Pills, Icon-Zeilen (wie PoliCheck / Bühne frei)
- **stage**: Crimson #C8102E, fette Headlines, Fotokarten mit Pfeil-Bullets (wie „Dortmund becomes the stage“)
- **dwd**: Bühne-Stil in DWD-Grün #009B4D
- eigene Farbe: `{ base: "buehne", accent: "RRGGBB" }`

## Inhalt
| Datei | Zweck |
|---|---|
| `SKILL.md` | Der Skill selbst (Ablauf, Regeln, Folientypen, eingebettete Engine) |
| `engine/lampenfieber.js` | Engine: `node engine/lampenfieber.js spec.js ausgabe/` |
| `examples/buehne-frei.spec.js` | Beispiel Unterrichtsstunde (Stil buehne, mit Arbeitsblatt) |
| `examples/stage-pitch.spec.js` | Beispiel Business-Pitch (Stil stage) |

## Selbst ausprobieren
```bash
npm install pptxgenjs react react-dom react-icons sharp
node engine/lampenfieber.js examples/buehne-frei.spec.js out/
```
Danach `out/Buehne_frei.pptx` auf canva.com unter „Hochladen“ reinziehen.
