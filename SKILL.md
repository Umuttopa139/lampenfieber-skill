---
name: lampenfieber
description: Baut aus vorgegebenem Inhalt eine fertige Präsentation im Stil von PoliCheck/Bühne frei oder Dortmund becomes the stage, als Canva-fertige .pptx mit Sprechernotizen und auf Wunsch A4-Material.
---

# /lampenfieber: Präsentation aus Inhalt, im eigenen Canva-Stil

Aus Inhalt, den der Nutzer mitgibt (Dateien, Stichpunkte, Aufgabenblatt, Thema), entsteht eine fertige Präsentation im Stil seiner besten Canva-Decks („PoliCheck“, „Bühne frei“, „Dortmund becomes the stage“). Das Ergebnis ist eine Canva-fertige `.pptx` (16:9) mit Sprechernotizen. Für Unterrichtsstunden gibt es auf Wunsch auch A4-Material im gleichen Stil (Arbeitsblatt, Beobachtungsbogen, Lösungen, Ablaufplan).

Gebaut wird mit der Engine unten (`lampenfieber.js`). Die Engine macht das Layout, du machst Dramaturgie und Text.

## Ablauf

### 1. Inhalt komplett lesen
Lies alles, was mitgegeben wurde, vollständig: PDFs (gescannte Seiten als Bild ansehen), Word, PowerPoint, Bilder, Canva-Designs (über den Canva-Connector, falls verbunden). Aufgabenstellungen (Bewertungskriterien, Zeitvorgaben, Gruppengröße) haben Vorrang vor allem anderen.

### 2. Rahmen festlegen
Leite ab, was ableitbar ist, und schreib deine Annahmen in einem Satz an den Anfang deiner Antwort:
- **Zweck:** Unterrichtsstunde, Referat, Pitch beim Kunden, interne Firmenpräsentation, Chef-Präsentation
- **Dauer und Sprecher:** Faustregel 1 bis 1,5 Minuten pro Folie. Bei mehreren Sprechern die Teile fair aufteilen und in `who` eintragen.
- **Sprache:** wie das Material. Englisches Material ergibt eine englische Präsentation.
- **Stil:**
  - Schule, Ausbildung oder Referat → `buehne`
  - Kunden, Business-Pitch oder Englisch → `stage`
  - DWD GmbH → `dwd` (Bühne-Stil in DWD-Grün #009B4D)
  - Eigene Markenfarbe → `{ base: "buehne", accent: "RRGGBB" }`

Frag höchstens **eine** Sache, und nur wenn Zweck oder Dauer offen sind und ein falscher Tipp viel Arbeit kostet. Sonst sofort loslegen.

### 3. Dramaturgie planen
- **Einstieg mit Haken:** Frage, Zitat, kleine Szene, Provokation. Keine Agenda als erste Inhaltsfolie. Der Plan kommt nach dem Einstieg.
- **Eine Aussage pro Folie.** Höchstens 4 bis 5 Punkte pro Folie, jeder Punkt höchstens etwa 8 Wörter.
- **Layouts abwechseln**, nie zweimal hintereinander denselben Typ (Ausnahme: `split` im Stage-Stil darf bis zu dreimal hintereinander kommen).
- **Unterrichtsstunde:**
  - Aktivierung am Anfang (Rollenspiel, Aufstellung mit `scale`, Brainstorming mit `mindmap`).
  - Input mit Interaktion: Raten lassen, Chorsprechen, Vorführung mit Beobachtungsbogen.
  - Arbeitsphase mit `task`.
  - Auflösung mit `pairs` oder `numbered`.
  - Abschluss mit Blitzlicht und Rückbezug auf den Einstieg.
  - Dazu `docs`: Arbeitsblatt, Beobachtungsbogen, Lösungen, Ablaufplan (Zeit | Wer | Inhalt | Methode | Folie) und Regie-Seite mit Sprechtexten.
- **Pitch:** Problem → Lösung → Beweis (Zahlen, Beispiel) → Vorschlag → nächster Schritt.
- **Ende stark:** Zitat oder Kernsatz mit `end`, danach `sources`, wenn Quellen verwendet wurden.

### 4. Spec schreiben
Leg eine `spec.js` an (Aufbau siehe unten). Schreib die Texte nach den Schreibregeln. In jedes `notes`-Feld kommt, was der Sprecher sagt oder tut, in Umgangssprache und mit Zeitangabe.

### 5. Bauen
1. Engine-Code unten als `lampenfieber.js` speichern.
2. Pakete prüfen: `node -e "require('pptxgenjs');require('sharp');require('react-icons/tb')"`. Falls etwas fehlt: `npm install pptxgenjs react react-dom react-icons sharp`.
3. `node lampenfieber.js spec.js ausgabe/` ausführen.
4. Jede Zeile unter **HINWEISE** beheben: Text kürzen statt Schrift verkleinern. Dann neu bauen, bis keine Hinweise mehr kommen.

### 6. Prüfen
- Mit LibreOffice in PDF umwandeln und als Bilder rendern: `soffice --headless --convert-to pdf …`, dann `pdftoppm -jpeg -r 50`.
- Jede Folie ansehen:
  - Text läuft über oder ist abgeschnitten
  - Elemente überlappen
  - leere Flächen
  - Tippfehler
  - Folien in der richtigen Reihenfolge
- Die Vorschau ersetzt Schriften: TT Firs Neue → Inter Display, League Spartan → Inter Display, Montserrat → Poppins. In Canva laufen Texte deshalb eher etwas breiter, also lieber kürzer formulieren.
- Zahlen, Zitate und Namen gegen das Material prüfen.

### 7. Ausliefern (Canva)
- `.pptx` und A4-Dateien an den Nutzer schicken.
- **Hochladen:** Wenn der Canva-Connector da ist, `create-upload-url` holen und die Datei per `curl -X POST -H "Content-Type: application/octet-stream" --data-binary @datei.pptx <url>` hochladen. Wenn das Netzwerk canva.com blockt, lädt der Nutzer selbst hoch: canva.com → „Hochladen“ → Datei reinziehen. Canva macht daraus eine bearbeitbare Präsentation.
- **Nach dem Import im Canva-Konto nacharbeiten:**
  1. Design mit `search-designs` finden.
  2. Mit `read-design` Vorschaubilder holen (bei offener Transaktion bekommt man sie zuverlässig) und jede Folie ansehen.
  3. **Canva übernimmt keine Sprechernotizen.** Sie stehen in `*_notizen.json` und kommen per `edit-design` → `replace_speaker_notes` zurück. Alle Seiten passen in einen Aufruf.
  4. Titel des Designs mit `update_title` setzen, sonst nimmt Canva einen Text von Folie 1.
  5. Vor dem Speichern (`commit`) kurz zeigen, was geändert wurde, und auf ein Ja warten.
- Arbeitsblätter zusätzlich als PDF liefern (LibreOffice-Export), damit sie sofort gedruckt werden können.

## Stile

| | buehne (PoliCheck / Bühne frei) | stage (Dortmund becomes the stage) |
|---|---|---|
| Hintergrund | #F5F5F5, weiße Kreise und Ringe als Deko | Weiß-grauer Verlauf, keine Deko |
| Akzent | Blau #2364DD | Crimson #C8102E |
| Überschrift | TT Firs Neue, normal, leicht enger | League Spartan, fett |
| Text | Poppins | Montserrat, Bullets in GROSSBUCHSTABEN mit Sperrung |
| Logo | Icon + kursiver Wortmarke („Bühne frei.“) | Wortmarke in Akzentfarbe (z. B. „K&P“), oder `brand.logo` als Bild |
| Kernlayouts | Icon-Zeilen in grauen Leisten, Pills, Baum, Kreis-Statistik, Statement-Karte | Weiße Karte mit Fotohälfte + Pfeil-Bullets (`split`), Titel zentriert und groß |

`brand`: `{ name: "Bühne frei.", icon: "TbMicrophone2" }`. Erfinde für jede Präsentation eine passende eigene Wortmarke und ein passendes Tabler-Icon. Firmenlogos fremder Marken nur, wenn der Nutzer sie selbst liefert.

## Folientypen (spec.slides)

Jede Folie kann zusätzlich `who` (Sprecher) und `notes` (Sprechernotiz) haben. Icons sind Tabler-Namen aus react-icons, z. B. `TbBulb`, `TbUsers`, `TbChecklist`.

| type | Felder | wofür |
|---|---|---|
| `title` | `headline`, `sub`, `presenters`, `presentedLabel`, `icon`, `layout` ("split" oder "center") | Titelfolie |
| `statement` | `text`, `sub`, `accent`, `foot`, `icons:[…]` | große Frage oder These in weißer Karte; `icons` zum Beispiel für eine Daumenabfrage |
| `quote` | `text`, `author`, `extra` | Zitat mit Übersetzung oder Pointe |
| `split` | `title`, `items:[…≤5]`, `highlight`, `image` (Pfad), `imageSide`, `imageLabel` | Karte mit Foto und Pfeil-Bullets; ohne Bild entsteht ein Platzhalter „Foto in Canva einfügen“ |
| `rows` | `title`, `rows:[[icon,text]…]`, `aside:{pill,head,text,bullets}`, `source` | Icon-Zeilen, optional mit Seitenkarte |
| `cards` | `title`, `cards:[[icon,head,body]…2–6]`, `banner` | Raster aus Karten; `banner` für einen Merksatz darunter |
| `stats` | `title`, `stats:[{value,label,num}]`, `proportional`, `foot` | große Zahlen in Kreisen, die Größe richtet sich nach `num` |
| `tree` | `title`, `branches:[[head,[items]]…2–4]` | Gliederung oder Ebenen |
| `timeline` | `title`, `steps:[[icon,label,sub,hervorheben]]`, `groups:[{from,to,label,outline}]` | Ablauf, Agenda, Zeitplan |
| `compare` | `title`, `left/right:{head, rows:[[icon,text]]}`, `footer` | A gegen B |
| `process` | `title`, `steps:[[head,body]…2–4]`, `chipsTitle`, `chips:[…≤6]` | Schritte mit Pfeilen |
| `numbered` | `title`, `rows:[[fett,rest]…≤6]`, `aside`, `source` | nummerierte Methode, z. B. Fünfsatz |
| `scale` | `title`, `points`, `left/right:{head,text}`, `instruction` | Skala oder Aufstellungsübung |
| `mindmap` | `title`, `center`, `branches:[6]` (Standard „?“), `hint` | Brainstorming |
| `beforeAfter` | `title`, `rows:[[vorher,besser]…≤2]`, `labels`, `footer` | Umformulieren, Vorher/Nachher |
| `task` | `title`, `tasks:[[label,head,body,zeit]…≤4]`, `extra`, `timer:{value,unit}`, `social` | Arbeitsauftrag |
| `pairs` | `title`, `headers:[a,b]`, `rows:[[a,b]…≤6]`, `source` | Auflösung oder Zuordnung |
| `end` | `lines:[…]` (letzte Zeile in Akzentfarbe), `author`, `side` | Schlussfolie |
| `sources` | `items:[…]` | Quellen |
| `custom` | `render(slide, h, i)` | Sonderfall: eigene Folie mit den Helfern `h` (`txt`, `card`, `pill`, `line`, `iconRow`, `chev`, `title` …). Icons, die nur hier vorkommen, in `spec.icons` eintragen. |

### Spec-Gerüst
```js
module.exports = {
  theme: "buehne",                       // oder "stage", "dwd", { base:"buehne", accent:"009B4D" }
  brand: { name: "Bühne frei.", icon: "TbMicrophone2" },
  meta: { title: "Bühne frei. Präsentieren", author: "Vorname Nachname", file: "Buehne_frei" },
  slides: [
    { type: "title", headline: "…", sub: "…", presenters: "Name / Name", who: "Name", notes: "…" },
    // …
  ],
  docs: [ // optional, A4
    { file: "Buehne_frei_Arbeitsblatt", label: "Arbeitsblatt · Seite 1", blocks: [
      { type: "h1", text: "Arbeitsblatt: …" },
      { type: "meta", text: "Partnerarbeit · 13 Minuten" },          // mit Name/Datum-Linie
      { type: "task", label: "Aufgabe 1", text: "… (ca. 5 Min)" },
      { type: "p", text: "Arbeitsauftrag …" },
      { type: "box", text: "Materialtext …", source: "Quelle" },
      { type: "table", head: ["…","…"], colW: [3.5,3.77], minRowH: 0.6, rows: [["…",""],["",""], { group: "ZWISCHENZEILE" }] },
      { type: "chips", items: ["Tipp 1","Tipp 2"] },
      { type: "lines", label: "Frage …", n: 2 },
      { type: "checklist", items: ["…","…"] },
    ]},
  ],
};
```
Eine A4-Seite ist etwa 10,7 Zoll hoch nutzbar. Wenn die Engine „Seite läuft über“ meldet, Inhalt auf eine weitere Seite (neues `docs`-Objekt mit gleichem `file`) verteilen.

## Schreibregeln: Text klingt nach Mensch

- So schreiben, wie die Gruppe selbst sprechen würde: Klasse → „ihr“, Kunde → „Sie“. Konkret und mit Beispielen aus dem Material statt Allgemeinplätzen.
- Folientitel als echte Aussage oder echte Frage. Kein Punkt am Ende, außer bei bewusst gesetzten Statements wie „Dortmund becomes the stage.“
- Diese Floskeln nie verwenden:
  - Deutsch: „In der heutigen schnelllebigen Welt“, „Lass(t) uns eintauchen“, „spannend“, „essenziell“, „nahtlos“, „ganzheitlich“, „revolutionär“, „Fazit:“, „Key Takeaways“, „Zusammenfassend lässt sich sagen“
  - Englisch: „delve“, „unlock“, „seamless“, „elevate“, „game-changer“, „in today’s fast-paced world“
- Keine Emojis. Keine Dreierketten in jedem Titel. Gedankenstriche sparsam, lieber Punkt oder Komma. Keine Serie rhetorischer Fragen.
- Nur Fakten, Zahlen und Zitate aus dem Material oder geprüfte. Fragwürdige Klassiker ehrlich einordnen (Beispiel Mehrabian 7/38/55: gilt nur, wenn Wort und Körper sich widersprechen).
- Sprechernotizen: kurze Sätze, wer was macht, was gefragt wird und was man erwartet.
- Bilder: standardmäßig keine KI-Bilder. Es gibt Fotoplatzhalter, die in Canva mit Canva-Fotos oder eigenen Fotos gefüllt werden; eigene Fotos über `image`. Wünscht der Nutzer KI-Bilder, werden sie wie in seinen Decks mit `imageLabel: "*KI-generiert"` gekennzeichnet.
- Die Engine setzt Autor, leert das Firmenfeld und vergibt saubere Alt-Texte. Keine Dateipfade oder Tool-Namen in Folien, Notizen oder Metadaten.

## Canva-Wissen (aus echten Importen)
- TT Firs Neue, Poppins, League Spartan und Montserrat gibt es in Canva und sie werden beim Import übernommen.
- Echte Linien-Shapes verrutschen beim Import. Die Engine zeichnet Linien deshalb als dünne Rechtecke.
- Sprechernotizen gehen verloren und müssen nach dem Import neu gesetzt werden (siehe Schritt 7).
- Folien-Master und Platzhalter sind unzuverlässig. Die Engine legt alles direkt auf die Folien, damit in Canva jedes Element einzeln bearbeitbar bleibt.
- Animationen setzt der Nutzer in Canva selbst. Wo eine Animation sinnvoll ist (Auflösung erst nach dem Raten), steht das in den Notizen.

## Engine: lampenfieber.js
Speichere den folgenden Code unverändert als `lampenfieber.js`.

```js
#!/usr/bin/env node
/*
 * Lampenfieber – Präsentations-Engine
 * Baut aus einer Inhalts-Datei (spec.js) eine Canva-fertige .pptx (16:9)
 * und optional A4-Material (Arbeitsblatt, Ablaufplan …) im selben Stil.
 *
 *   node lampenfieber.js spec.js [ausgabeordner]
 *
 * Stile: "buehne" (Blau, Kreise, Pills – wie PoliCheck/Bühne frei),
 *        "stage"  (Crimson, fette Headlines, Fotokarten – wie Dortmund becomes the stage),
 *        "dwd"    (Bühne-Stil in DWD-Grün) oder ein eigenes Objekt { base, accent, … }.
 */
const path = require("path");
const fs = require("fs");

function need(name) {
  const tries = [name, path.join(process.cwd(), "node_modules", name), path.join("/opt/npm-tools/node_modules", name)];
  for (const t of tries) { try { return require(t); } catch (_) { /* weiter */ } }
  throw new Error(`Paket fehlt: ${name}  →  npm install pptxgenjs react react-dom react-icons sharp`);
}
const pptxgen = need("pptxgenjs");
const React = need("react");
const RDS = need("react-dom/server");
const sharp = need("sharp");
const TB = need("react-icons/tb");

// ------------------------------------------------------------------ Themes
const BASE = {
  buehne: {
    bg: "F5F5F5", bgImage: null, accent: "2364DD", ink: "141414", grey: "5F6368", bar: "ECECEC", card: "FFFFFF", dots: "A9B8D6",
    head: "TT Firs Neue", body: "Poppins", headBold: false, headSpacing: -0.5, bulletUpper: false, bulletSpacing: 0,
    deco: true, titleLayout: "split", logoItalic: true, chevCircle: false,
  },
  stage: {
    bg: "F4F4F4", bgImage: "radial", accent: "C8102E", ink: "111111", grey: "5A5A5A", bar: "EBEBEB", card: "FFFFFF", dots: "D9D9D9",
    head: "League Spartan", body: "Montserrat", headBold: true, headSpacing: 0, bulletUpper: true, bulletSpacing: 1.5,
    deco: false, titleLayout: "center", logoItalic: false, chevCircle: true,
  },
};
BASE.dwd = Object.assign({}, BASE.buehne, { accent: "009B4D" });

function mix(hex, to, t) {
  const a = hex.match(/../g).map((h) => parseInt(h, 16)), b = to.match(/../g).map((h) => parseInt(h, 16));
  return a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function makeTheme(t) {
  let th;
  if (!t || typeof t === "string") th = Object.assign({}, BASE[t || "buehne"] || BASE.buehne);
  else th = Object.assign({}, BASE[t.base || "buehne"], t);
  for (const k of ["bg", "accent", "ink", "grey", "bar", "card", "dots"]) th[k] = String(th[k]).replace("#", "").toUpperCase();
  th.accent2 = th.accent2 || mix(th.accent, "FFFFFF", 0.4);
  th.accent3 = th.accent3 || mix(th.accent, "FFFFFF", 0.75);
  th.tint = th.tint || mix(th.accent, "FFFFFF", 0.88);
  return th;
}

// ------------------------------------------------------------------ Text-Fit
const WIDTH = { "TT Firs Neue": 0.52, "League Spartan": 0.56, Poppins: 0.57, Montserrat: 0.6, Inter: 0.53 };
const WARN = [];
let CUR = "";
function warn(msg) { WARN.push(`${CUR}: ${msg}`); }
function plain(t) { return Array.isArray(t) ? t.map((r) => (typeof r === "string" ? r : r.text)).join("") : String(t ?? ""); }
function estLines(text, pt, w, font, upper, spacing) {
  const cw = ((WIDTH[font] || 0.56) * (upper ? 1.18 : 1) * pt + (spacing || 0)) / 72;
  const per = Math.max(1, Math.floor(w / cw));
  let lines = 0;
  for (const para of plain(text).split("\n")) {
    let cur = 0, l = 1;
    for (const wd of para.split(/\s+/).filter(Boolean)) {
      const len = wd.length + (cur ? 1 : 0);
      if (cur + len > per && cur > 0) { l++; cur = wd.length; } else cur += len;
    }
    lines += l;
  }
  return lines;
}
function fit(text, o) {
  const lh = o.lh || 1.22;
  for (let s = o.size; s >= o.min; s -= 1) {
    if (estLines(text, s, o.w, o.font, o.upper, o.spacing) * s * lh / 72 <= o.h) return s;
  }
  warn(`Text zu lang („${plain(text).slice(0, 40)}…“), bitte kürzen`);
  return o.min;
}

// ------------------------------------------------------------------ Assets
const ICON_COLORS = (T) => ({ accent: "#" + T.accent, white: "#FFFFFF", grey: "#9AA0A6", ink: "#" + T.ink });
async function renderIcons(names, T, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const cols = ICON_COLORS(T);
  for (const n of names) {
    const Comp = TB[n] ? TB[n] : TB.TbPoint;
    if (!TB[n]) WARN.push(`Icon ${n} gibt es nicht, ersetzt durch TbPoint`);
    for (const [k, c] of Object.entries(cols)) {
      const svg = RDS.renderToStaticMarkup(React.createElement(Comp, { size: 256, color: c, strokeWidth: 1.8 }));
      await sharp(Buffer.from(svg)).resize(256, 256).png().toFile(path.join(dir, `${n}_${k}.png`));
    }
  }
}
async function radialBg(T, file) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><defs><radialGradient id="g" cx="50%" cy="40%" r="75%"><stop offset="0%" stop-color="#FFFFFF"/><stop offset="100%" stop-color="#${T.bg}"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#g)"/></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(file);
}
async function cropRounded(src, w, h, r, file) {
  const W = Math.round(w * 200), H = Math.round(h * 200), R = Math.round(r * 200);
  const mask = Buffer.from(`<svg width="${W}" height="${H}"><rect width="${W}" height="${H}" rx="${R}" ry="${R}" fill="#fff"/></svg>`);
  await sharp(src).resize(W, H, { fit: "cover" }).composite([{ input: mask, blend: "dest-in" }]).png().toFile(file);
}

// ------------------------------------------------------------------ Engine
async function build(spec, outDir) {
  const T = makeTheme(spec.theme);
  const brand = Object.assign({ name: "Präsentation.", icon: "TbMicrophone2", logo: null }, spec.brand || {});
  const meta = Object.assign({ title: brand.name, author: "", file: "Praesentation" }, spec.meta || {});
  outDir = outDir || process.cwd();
  fs.mkdirSync(outDir, { recursive: true });
  const work = path.join(outDir, ".lampenfieber");
  fs.mkdirSync(work, { recursive: true });

  // Icons sammeln: alles, was wie ein Tabler-Name aussieht, plus Engine-Icons
  const found = new Set(["TbChevronRight", "TbArrowRight", "TbQuote", "TbPhoto", "TbPoint", "TbMoodHappy", "TbMoodNervous", "TbWalk", brand.icon, ...(spec.icons || [])]);
  JSON.stringify(spec, (k, v) => { if (typeof v === "string" && /^Tb[A-Z][A-Za-z0-9]+$/.test(v)) found.add(v); return v; });
  await renderIcons([...found], T, path.join(work, "icons"));
  const IC = (n, c = "accent") => {
    const f = path.join(work, "icons", `${TB[n] ? n : "TbPoint"}_${c}.png`);
    if (fs.existsSync(f)) return f;
    warn(`Icon ${n} nicht vorgerendert (in spec.icons eintragen)`);
    return path.join(work, "icons", `TbPoint_${c}.png`);
  };
  let bgFile = null;
  if (T.bgImage === "radial") { bgFile = path.join(work, "bg.png"); await radialBg(T, bgFile); }

  // Fotos zuschneiden (split-Folien)
  const photos = {};
  for (const [i, sl] of (spec.slides || []).entries()) {
    if (sl.type === "split" && sl.image && fs.existsSync(sl.image)) {
      const f = path.join(work, `foto_${i}.png`);
      await cropRounded(sl.image, 4.9, 5.55, 0.2, f);
      photos[i] = f;
    }
  }

  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.author = meta.author || "";
  pres.company = "";
  pres.title = meta.title;
  pres.subject = meta.subject || meta.title;
  pres.theme = { headFontFace: T.head, bodyFontFace: T.body };

  const S = pres.shapes, NONE = { type: "none" };
  const RR = S.ROUNDED_RECTANGLE, RECT = S.RECTANGLE, OVAL = S.OVAL;
  const notes = [];

  // ---------- Grundbausteine
  const txt = (s, text, o) => s.addText(text, Object.assign({ fontFace: T.body, fontSize: 14, color: T.ink, margin: 0, valign: "top", isTextBox: true }, o));
  const img = (s, p, o) => s.addImage(Object.assign({ path: p, altText: o.alt || "Icon" }, o));
  const card = (s, x, y, w, h, color = T.card, r = 0.16) => s.addShape(RR, { x, y, w, h, fill: { color }, line: NONE, rectRadius: r, objectName: "Karte" });
  const pill = (s, x, y, w, h, text, o = {}) => s.addText(text, {
    shape: RR, x, y, w, h, rectRadius: h / 2, fill: { color: o.fill || T.accent }, line: o.line ? { color: o.line, width: 1.25 } : NONE,
    fontFace: T.body, fontSize: o.size || 13, bold: o.bold !== false, color: o.color || "FFFFFF", align: "center", valign: "middle", margin: 0,
    charSpacing: o.spacing || 0, objectName: "Label",
  });
  const iconCircle = (s, x, y, d, icon, o = {}) => {
    s.addShape(OVAL, { x, y, w: d, h: d, fill: { color: o.fill || "FFFFFF" }, line: NONE, objectName: "Icon Kreis" });
    const k = o.k || 0.52;
    img(s, IC(icon, o.color || "accent"), { x: x + d * (1 - k) / 2, y: y + d * (1 - k) / 2, w: d * k, h: d * k });
  };
  // Linien als dünne Rechtecke: überleben den Canva-Import ohne Verrutschen
  const line = (s, x1, y1, x2, y2, o = {}) => {
    const t = o.t || 0.022, fill = { color: o.color || T.accent };
    if (Math.abs(y1 - y2) < 1e-6) s.addShape(RECT, { x: Math.min(x1, x2), y: y1 - t / 2, w: Math.abs(x2 - x1), h: t, fill, line: NONE, objectName: "Linie" });
    else if (Math.abs(x1 - x2) < 1e-6) s.addShape(RECT, { x: x1 - t / 2, y: Math.min(y1, y2), w: t, h: Math.abs(y2 - y1), fill, line: NONE, objectName: "Linie" });
    else {
      const len = Math.hypot(x2 - x1, y2 - y1), ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
      s.addShape(RECT, { x: (x1 + x2) / 2 - len / 2, y: (y1 + y2) / 2 - t / 2, w: len, h: t, rotate: ang, fill, line: NONE, objectName: "Linie" });
    }
  };
  const bullet = (t) => (T.bulletUpper ? plain(t).toUpperCase() : t);
  const chev = (s, x, y, w, text, o = {}) => {
    const h = o.h || 0.4, size = o.size || (T.bulletUpper ? 12 : 14);
    if (T.chevCircle) {
      s.addShape(OVAL, { x, y: y + (h - 0.36) / 2, w: 0.36, h: 0.36, fill: { color: o.hi ? T.tint : T.bar }, line: NONE, objectName: "Pfeil Kreis" });
      img(s, IC("TbChevronRight", o.hi ? "accent" : "grey"), { x: x + 0.07, y: y + (h - 0.36) / 2 + 0.07, w: 0.22, h: 0.22 });
    } else {
      img(s, IC("TbChevronRight"), { x, y: y + (h - 0.24) / 2, w: 0.24, h: 0.24 });
    }
    const off = T.chevCircle ? 0.55 : 0.34;
    txt(s, bullet(text), { x: x + off, y, w: w - off, h, fontSize: size, valign: "middle", charSpacing: T.bulletUpper ? T.bulletSpacing : 0, color: o.color || T.ink, bold: !!o.bold });
  };
  const iconRow = (s, x, y, w, icon, text, o = {}) => {
    const h = o.h || 0.62;
    s.addShape(RR, { x: x + h / 2, y: y + 0.05, w: w - h / 2, h: h - 0.1, fill: { color: o.bar || T.bar }, line: NONE, rectRadius: 0.1, objectName: "Leiste" });
    if (o.number !== undefined) {
      s.addText(String(o.number), { shape: OVAL, x, y, w: h, h, fill: { color: T.accent }, line: NONE, fontFace: T.body, fontSize: 15, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0, objectName: "Nummer" });
    } else iconCircle(s, x, y, h, icon);
    const tw = w - h - 0.35;
    txt(s, text, { x: x + h + 0.22, y, w: tw, h, fontSize: fit(text, { w: tw, h: h - 0.04, font: T.body, size: o.size || 14, min: 12 }), valign: "middle" });
  };
  const headText = (s, text, o) => txt(s, text, Object.assign({ fontFace: T.head, bold: T.headBold, charSpacing: T.headSpacing, color: T.ink }, o));
  const title = (s, text, o = {}) => {
    const size = fit(text, { w: 12.13, h: 0.9, font: T.head, size: o.size || 38, min: 28, lh: 1.05 });
    headText(s, text, { x: 0.6, y: 1.05, w: 12.13, h: 0.9, fontSize: size, valign: "middle", align: o.align || "left" });
  };
  const deco = (s, v) => {
    if (!T.deco) return;
    const ring = (x, y, d, wpt = 34) => s.addShape(OVAL, { x, y, w: d, h: d, fill: NONE, line: { color: "FFFFFF", width: wpt, transparency: 15 }, objectName: "Deko Ring" });
    const disc = (x, y, d) => s.addShape(OVAL, { x, y, w: d, h: d, fill: { color: "FFFFFF", transparency: 20 }, line: NONE, objectName: "Deko Kreis" });
    [[() => { ring(9.7, -2.7, 5.6); disc(-1.9, 4.7, 4.6); }], [() => { disc(9.3, -3.3, 6.0); ring(-2.3, 5.1, 4.4, 30); }],
      [() => { ring(10.5, 4.7, 4.8); disc(-2.7, -2.9, 5.0); }], [() => { disc(4.7, 5.7, 4.2); ring(10.9, -1.9, 3.8, 26); }],
      [() => { ring(-2.4, -2.6, 5.2); disc(10.6, 4.4, 4.4); }]][v % 5][0]();
  };
  const logo = (s, x = 0.55, y = 0.42, size = 16) => {
    if (brand.logo && fs.existsSync(brand.logo)) { img(s, brand.logo, { x, y: y - 0.05, h: 0.5, w: 0.5 * (brand.logoRatio || 2), alt: "Logo" }); return; }
    if (T.logoItalic) {
      const d = size / 38;
      img(s, IC(brand.icon), { x, y, w: d, h: d, alt: "Logo Icon" });
      txt(s, brand.name, { x: x + d + 0.05, y: y - 0.02, w: 3.2, h: d + 0.04, fontSize: size, bold: true, italic: true, color: T.accent, valign: "middle" });
    } else {
      headText(s, brand.name, { x, y: y - 0.04, w: 3.4, h: 0.5, fontSize: size + 4, color: T.accent, bold: true, valign: "middle" });
    }
  };
  const base = (i, withLogo = true) => {
    const s = pres.addSlide();
    s.background = bgFile ? { path: bgFile } : { color: T.bg };
    deco(s, i);
    if (withLogo) logo(s);
    return s;
  };
  const photo = (s, i, x, y, w, h, alt) => {
    if (photos[i]) { img(s, photos[i], { x, y, w, h, alt: alt || "Foto" }); return; }
    s.addShape(RR, { x, y, w, h, fill: { color: mix(T.bar, "000000", 0.04) }, line: NONE, rectRadius: 0.2, objectName: "Foto Platzhalter" });
    img(s, IC("TbPhoto", "grey"), { x: x + w / 2 - 0.4, y: y + h / 2 - 0.6, w: 0.8, h: 0.8, alt: "Foto Platzhalter" });
    txt(s, "Foto in Canva einfügen", { x, y: y + h / 2 + 0.3, w, h: 0.4, fontSize: 12, color: T.grey, align: "center" });
  };
  const evenX = (n, x0 = 0.6, x1 = 12.73) => Array.from({ length: n }, (_, k) => x0 + (x1 - x0) * (k + 0.5) / n);

  // ---------- Folientypen
  const R = {};

  R.title = (sl, i) => {
    const s = pres.addSlide();
    s.background = bgFile ? { path: bgFile } : { color: T.bg };
    const layout = sl.layout || T.titleLayout;
    if (layout === "center") {
      logo(s);
      const text = T.bulletUpper ? plain(sl.headline).toUpperCase() : sl.headline;
      const size = fit(text, { w: 10.5, h: 2.9, font: T.head, size: 66, min: 40, lh: 1.0, upper: T.bulletUpper });
      headText(s, text, { x: 1.4, y: 1.35, w: 10.53, h: 3.0, fontSize: size, color: T.accent, align: "center", valign: "bottom", lineSpacingMultiple: 0.95 });
      if (sl.sub) {
        const sub = bullet(sl.sub);
        const w = Math.min(10, 0.6 + plain(sub).length * 0.115);
        pill(s, (13.333 - w) / 2, 4.65, w, 0.5, sub, { fill: T.bar, color: T.ink, bold: false, size: 12, spacing: T.bulletUpper ? 1.5 : 0 });
      }
      if (sl.presenters) txt(s, `${sl.presentedLabel || "Presented By:"}  ${sl.presenters}`, { x: 0.6, y: 6.55, w: 12.13, h: 0.4, fontSize: 12, color: T.grey, align: "center" });
    } else {
      s.addShape(OVAL, { x: 10.3, y: -2.3, w: 5.0, h: 5.0, fill: NONE, line: { color: "FFFFFF", width: 34, transparency: 10 }, objectName: "Deko Ring" });
      s.addShape(OVAL, { x: -2.2, y: 4.9, w: 5.2, h: 5.2, fill: { color: "FFFFFF", transparency: 30 }, line: NONE, objectName: "Deko Kreis" });
      s.addShape(OVAL, { x: 0.45, y: 0.95, w: 5.6, h: 5.6, fill: NONE, line: { color: "FFFFFF", width: 40 }, objectName: "Ring" });
      s.addShape(OVAL, { x: 1.35, y: 1.85, w: 3.8, h: 3.8, fill: { color: "FFFFFF" }, line: NONE, objectName: "Kreis" });
      s.addShape(OVAL, { x: 2.1, y: 2.6, w: 2.3, h: 2.3, fill: { color: T.accent }, line: NONE, objectName: "Kreis Akzent" });
      img(s, IC(sl.icon || brand.icon, "white"), { x: 2.65, y: 3.15, w: 1.2, h: 1.2, alt: "Symbol" });
      s.addShape(OVAL, { x: 5.55, y: 5.25, w: 0.75, h: 0.75, fill: { color: "FFFFFF" }, line: NONE, objectName: "Kreis klein" });
      for (let k = 0; k < 9; k++) {
        s.addShape(OVAL, { x: 0.6 + k * 0.17, y: 0.72, w: 0.06, h: 0.06, fill: { color: T.dots }, line: NONE, objectName: "Punkt" });
        s.addShape(OVAL, { x: 11.05 + k * 0.17, y: 6.78, w: 0.06, h: 0.06, fill: { color: T.dots }, line: NONE, objectName: "Punkt" });
      }
      logo(s, 7.0, 2.0, 19);
      const size = fit(sl.headline, { w: 5.8, h: 1.75, font: T.head, size: 42, min: 30, lh: 1.0 });
      headText(s, sl.headline, { x: 7.0, y: 2.65, w: 5.8, h: 1.75, fontSize: size, lineSpacingMultiple: 0.92, charSpacing: -1 });
      if (sl.sub) txt(s, sl.sub, { x: 7.0, y: 4.45, w: 5.6, h: 0.4, fontSize: 14 });
      if (sl.presenters) {
        txt(s, sl.presentedLabel || "Presented By:", { x: 7.0, y: 5.05, w: 4, h: 0.32, fontSize: 13 });
        txt(s, sl.presenters, { x: 7.0, y: 5.38, w: 5.6, h: 0.35, fontSize: 13, bold: true });
      }
    }
    return s;
  };

  R.statement = (sl, i) => {
    const s = base(i);
    card(s, 0.9, 1.25, 11.53, 4.95);
    const y = sl.icons || sl.foot ? 2.0 : 2.35;
    const size = fit(sl.text, { w: 10.73, h: 1.55, font: T.head, size: 56, min: 34, lh: 1.05 });
    headText(s, sl.text, { x: 1.3, y, w: 10.73, h: 1.55, fontSize: size, align: "center", valign: "middle", charSpacing: T.headBold ? 0 : -1 });
    if (sl.sub) txt(s, sl.sub, { x: 1.6, y: y + 1.6, w: 10.13, h: 0.8, fontSize: 17, color: T.grey, align: "center" });
    if (sl.accent) txt(s, sl.accent, { x: 1.6, y: y + 2.45, w: 10.13, h: 0.5, fontSize: 17, bold: true, color: T.accent, align: "center" });
    if (sl.icons) {
      const n = sl.icons.length, d = 0.9, gap = 0.42, x0 = (13.333 - (n * d + (n - 1) * gap)) / 2;
      sl.icons.forEach((ic, k) => iconCircle(s, x0 + k * (d + gap), 4.5, d, ic, { fill: T.tint }));
    }
    if (sl.foot) txt(s, sl.foot, { x: 1.6, y: 5.45, w: 10.13, h: 0.4, fontSize: 12, color: T.grey, align: "center" });
    return s;
  };

  R.quote = (sl, i) => {
    const s = base(i);
    card(s, 0.9, 1.25, 11.53, 4.95);
    img(s, IC("TbQuote"), { x: 1.55, y: 1.7, w: 0.8, h: 0.8, alt: "Anführungszeichen" });
    const size = fit(sl.text, { w: 10.1, h: 1.9, font: T.head, size: 36, min: 24, lh: 1.15 });
    headText(s, sl.text, { x: 1.6, y: 2.6, w: 10.1, h: 1.9, fontSize: size });
    if (sl.author) txt(s, sl.author, { x: 1.6, y: 4.6, w: 8, h: 0.35, fontSize: 14, color: T.grey });
    if (sl.extra) txt(s, sl.extra, { x: 1.6, y: 5.2, w: 10.1, h: 0.5, fontSize: 17, bold: true, color: T.accent });
    return s;
  };

  // Karte mit Foto-Hälfte + Titel + Pfeil-Bullets (Stage-Kernlayout)
  R.split = (sl, i) => {
    const s = base(i);
    card(s, 0.6, 1.15, 12.13, 5.55, T.card, 0.2);
    const left = sl.imageSide !== "right";
    const px = left ? 0.6 : 7.83, tx = left ? 5.95 : 1.1;
    photo(s, i, px, 1.15, 4.9, 5.55, sl.imageAlt);
    if (sl.imageLabel) txt(s, sl.imageLabel, { x: px + 0.25, y: 6.25, w: 4.4, h: 0.3, fontSize: 9, color: "FFFFFF" });
    const tsize = fit(sl.title, { w: 6.35, h: 1.45, font: T.head, size: 40, min: 28, lh: 1.05 });
    const items = (sl.items || []).slice(0, 5);
    if ((sl.items || []).length > 5) warn("mehr als 5 Punkte, Rest weggelassen");
    const bs = T.bulletUpper ? 13 : 15;
    const hs = items.map((it) => {
      const l = estLines(bullet(it), bs, 5.5, T.body, T.bulletUpper, T.bulletSpacing);
      if (l > 2) warn(`Punkt zu lang: „${it}“`);
      return l === 1 ? 0.45 : 0.7;
    });
    const titleH = Math.min(1.45, estLines(sl.title, tsize, 6.35, T.head) * tsize * 1.05 / 72 + 0.05);
    const total = titleH + 0.4 + hs.reduce((a, b) => a + b + 0.12, 0);
    let y = Math.max(1.5, 1.15 + (5.55 - total) / 2);
    headText(s, sl.title, { x: tx, y, w: 6.35, h: titleH, fontSize: tsize, valign: "bottom", lineSpacingMultiple: 0.95 });
    y += titleH + 0.4;
    const hi = sl.highlight === undefined ? 0 : sl.highlight;
    items.forEach((it, k) => { chev(s, tx, y, 6.2, it, { h: hs[k], hi: k === hi, size: bs }); y += hs[k] + 0.12; });
    if (y > 6.55) warn("Punkte passen nicht in die Karte, bitte kürzen");
    return s;
  };

  R.rows = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const rows = sl.rows || [];
    const aside = sl.aside;
    if (!aside && rows.length > 5) {
      const half = Math.ceil(rows.length / 2);
      rows.forEach(([ic, t], k) => iconRow(s, k < half ? 0.6 : 6.73, 2.25 + (k % half) * 0.8, 6.0, ic, t));
    } else {
      const w = aside ? 7.3 : 12.13;
      rows.forEach(([ic, t], k) => iconRow(s, 0.6, 2.25 + k * 0.85, w, ic, t, { size: 15 }));
      if (aside) asideCard(s, aside);
    }
    if (sl.source) txt(s, sl.source, { x: 0.6, y: 6.45, w: 12, h: 0.35, fontSize: 12, color: T.grey });
    return s;
  };

  const asideCard = (s, a) => {
    card(s, 8.3, 2.1, 4.43, 3.95);
    let y = 2.4;
    if (a.pill) { pill(s, 8.6, y, Math.min(3.8, 0.5 + a.pill.length * 0.11), 0.44, a.pill, { size: 13 }); y += 0.6; }
    if (a.head) { const sz = fit(a.head, { w: 3.85, h: 0.85, font: T.body, size: 16, min: 13 }); txt(s, a.head, { x: 8.6, y, w: 3.85, h: 0.85, fontSize: sz, bold: true }); y += 0.95; }
    if (a.text) { txt(s, a.text, { x: 8.6, y, w: 3.85, h: 0.45, fontSize: 14, color: T.grey }); y += 0.5; }
    (a.bullets || []).slice(0, 4).forEach((b) => { chev(s, 8.6, y, 3.85, b, { h: 0.42, size: T.bulletUpper ? 11 : 14 }); y += 0.45; });
  };

  R.cards = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const cards = sl.cards || [];
    const n = cards.length, cols = n <= 3 ? n : n === 4 ? 2 : 3, rows = Math.ceil(n / cols);
    const gap = 0.29, cw = (12.13 - (cols - 1) * gap) / cols;
    const area = sl.banner ? 2.85 : 4.45;
    const ch = rows === 1 ? Math.min(2.7, area) : (area - gap) / 2;
    cards.forEach(([ic, h, b], k) => {
      const x = 0.6 + (k % cols) * (cw + gap), y = 2.15 + Math.floor(k / cols) * (ch + gap);
      card(s, x, y, cw, ch);
      const stacked = rows === 1 && cols >= 3;
      if (stacked) {
        iconCircle(s, x + 0.3, y + 0.3, 0.8, ic, { fill: T.tint });
        txt(s, h, { x: x + 0.3, y: y + 1.3, w: cw - 0.6, h: 0.45, fontSize: fit(h, { w: cw - 0.6, h: 0.45, font: T.body, size: 16, min: 13 }), bold: true, valign: "middle" });
        if (b) txt(s, b, { x: x + 0.3, y: y + 1.8, w: cw - 0.6, h: ch - 2.0, fontSize: fit(b, { w: cw - 0.6, h: ch - 2.0, font: T.body, size: 14, min: 12 }), color: T.grey });
      } else {
        iconCircle(s, x + 0.3, y + 0.3, 0.7, ic, { fill: T.tint });
        txt(s, h, { x: x + 1.15, y: y + 0.3, w: cw - 1.45, h: 0.7, fontSize: fit(h, { w: cw - 1.45, h: 0.7, font: T.body, size: 16, min: 13 }), bold: true, valign: "middle" });
        if (b) txt(s, b, { x: x + 0.3, y: y + 1.12, w: cw - 0.6, h: ch - 1.25, fontSize: fit(b, { w: cw - 0.6, h: ch - 1.25, font: T.body, size: 14, min: 12 }), color: T.grey });
      }
    });
    if (sl.banner) s.addText(sl.banner, { shape: RR, x: 0.6, y: 5.25, w: 12.13, h: 0.95, rectRadius: 0.16, fill: { color: T.accent }, line: NONE, fontFace: T.body, fontSize: fit(sl.banner, { w: 11.7, h: 0.85, font: T.body, size: 18, min: 14 }), bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0.2, objectName: "Merksatz" });
    return s;
  };

  R.stats = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const st = sl.stats || [];
    const nums = st.map((x) => (x.num !== undefined ? x.num : parseFloat(String(x.value).replace(",", ".")) || 1));
    const maxN = Math.max(...nums), maxD = st.length > 3 ? 2.5 : 3.0;
    const xs = evenX(st.length, 0.9, 12.4);
    const order = [...nums].sort((a, b) => b - a);
    st.forEach((x, k) => {
      const d = sl.proportional === false ? maxD * 0.85 : Math.max(1.0, maxD * Math.sqrt(nums[k] / maxN));
      const rank = order.indexOf(nums[k]);
      const fill = [T.accent, T.accent2, T.accent3, T.tint][Math.min(rank, 3)];
      const col = rank <= 1 ? "FFFFFF" : T.ink;
      s.addText(String(x.value), { shape: OVAL, x: xs[k] - d / 2, y: 5.3 - d, w: d, h: d, fill: { color: fill }, line: NONE, fontFace: T.head, fontSize: Math.round(14 + d * 11.5), bold: true, color: col, align: "center", valign: "middle", margin: 0, objectName: "Wert" });
      txt(s, x.label, { x: xs[k] - 1.6, y: 5.45, w: 3.2, h: 0.5, fontSize: 16, bold: true, align: "center" });
    });
    if (sl.foot) txt(s, sl.foot, { x: 0.6, y: 6.2, w: 12.13, h: 0.6, fontSize: 12, color: T.grey });
    return s;
  };

  R.tree = (sl, i) => {
    const s = base(i);
    title(s, sl.title, { align: "center" });
    const br = sl.branches || [];
    const n = br.length, xs = evenX(n, 0.55, 12.78), cw = Math.min(3.6, (12.23 - (n - 1) * 0.35) / n);
    line(s, 6.665, 1.98, 6.665, 2.45);
    line(s, xs[0], 2.45, xs[n - 1], 2.45);
    xs.forEach((cx) => line(s, cx, 2.45, cx, 2.85));
    br.forEach(([head, items], k) => {
      const cx = xs[k];
      pill(s, cx - Math.min(1.3, cw / 2), 2.85, Math.min(2.6, cw), 0.55, head, { size: 15 });
      card(s, cx - cw / 2, 3.65, cw, 2.85);
      (items || []).slice(0, 4).forEach((t, j) => chev(s, cx - cw / 2 + 0.3, 3.9 + j * 0.6, cw - 0.45, t, { size: T.bulletUpper ? 11 : 14 }));
    });
    return s;
  };

  R.timeline = (sl, i) => {
    const s = base(i);
    title(s, sl.title, { align: "center" });
    const st = sl.steps || [];
    const n = st.length, xs = Array.from({ length: n }, (_, k) => 1.45 + (11.65 - 1.45) * (n === 1 ? 0.5 : k / (n - 1)));
    const pw = Math.min(1.8, (12.13 / n) - 0.2);
    line(s, xs[0], 3.3, xs[n - 1], 3.3, { t: 0.028 });
    st.forEach(([ic, label, sub, hi], k) => {
      iconCircle(s, xs[k] - 0.45, 2.85, 0.9, ic, hi ? { fill: T.accent, color: "white" } : {});
      pill(s, xs[k] - pw / 2, 4.0, pw, 0.46, label, hi ? { size: 13 } : { fill: "FFFFFF", color: T.ink, size: 13 });
      if (sub) txt(s, sub, { x: xs[k] - 0.9, y: 4.55, w: 1.8, h: 0.35, fontSize: 13, color: T.grey, align: "center" });
    });
    (sl.groups || []).forEach((g) => {
      const a = xs[g.from], b = xs[g.to], mid = (a + b) / 2;
      if (g.from !== g.to) { line(s, a, 5.2, b, 5.2); line(s, a, 5.0, a, 5.2); line(s, b, 5.0, b, 5.2); line(s, mid, 5.2, mid, 5.45); }
      else line(s, a, 5.0, a, 5.45);
      const w = Math.min(3.0, 0.7 + g.label.length * 0.12);
      pill(s, Math.min(Math.max(mid - w / 2, 0.55), 12.78 - w), 5.5, w, 0.5, g.label, g.outline ? { fill: "FFFFFF", color: T.accent, line: T.accent } : {});
    });
    return s;
  };

  R.compare = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    [[0.6, sl.left], [6.83, sl.right]].forEach(([x, c]) => {
      card(s, x, 2.1, 5.9, 3.75);
      card(s, x, 2.1, 5.9, 0.62, T.bar);
      headText(s, c.head, { x: x + 0.3, y: 2.1, w: 4.5, h: 0.62, fontSize: 22, valign: "middle" });
      iconCircle(s, x + 5.34, 2.14, 0.54, "TbChevronRight");
      (c.rows || []).slice(0, 3).forEach(([ic, t], j) => {
        const y = 2.98 + j * 0.92;
        img(s, IC(ic), { x: x + 0.3, y: y + 0.12, w: 0.44, h: 0.44 });
        txt(s, t, { x: x + 0.95, y, w: 4.7, h: 0.75, fontSize: fit(t, { w: 4.7, h: 0.75, font: T.body, size: 14, min: 12 }), valign: "middle" });
      });
    });
    if (sl.footer) headText(s, sl.footer, { x: 0.6, y: 6.1, w: 12.13, h: 0.6, fontSize: 26, color: T.accent, align: "center", valign: "middle" });
    return s;
  };

  R.process = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const st = sl.steps || [], n = st.length, gap = 0.66, w = (12.13 - (n - 1) * gap) / n;
    st.forEach(([h, b], k) => {
      const x = 0.6 + k * (w + gap);
      card(s, x, 2.15, w, 2.1);
      pill(s, x + 0.3, 2.45, Math.min(w - 0.6, 0.6 + h.length * 0.12), 0.48, h, { size: 14 });
      txt(s, b, { x: x + 0.3, y: 3.15, w: w - 0.55, h: 0.95, fontSize: fit(b, { w: w - 0.55, h: 0.95, font: T.body, size: 15, min: 12 }) });
      if (k < n - 1) img(s, IC("TbArrowRight"), { x: x + w + (gap - 0.44) / 2, y: 2.98, w: 0.44, h: 0.44, alt: "Pfeil" });
    });
    if (sl.chips) {
      if (sl.chipsTitle) txt(s, sl.chipsTitle, { x: 0.6, y: 4.6, w: 8, h: 0.45, fontSize: 16, bold: true, valign: "middle" });
      sl.chips.slice(0, 6).forEach((t, k) => {
        const x = [0.6, 4.74, 8.88][k % 3], y = k < 3 ? 5.2 : 5.85;
        card(s, x, y, 3.85, 0.5, T.bar, 0.12);
        chev(s, x + 0.2, y + 0.05, 3.5, t, { h: 0.4, size: T.bulletUpper ? 11 : 14 });
      });
    }
    return s;
  };

  R.numbered = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const w = sl.aside ? 7.3 : 12.13;
    (sl.rows || []).slice(0, 6).forEach((r, k) => {
      const text = Array.isArray(r) ? [{ text: r[0], options: { bold: true } }, { text: r[1] ? " " + r[1] : "" }] : r;
      iconRow(s, 0.6, 2.1 + k * 0.8, w, null, text, { number: k + 1, h: 0.64, size: 15 });
    });
    if (sl.aside) asideCard(s, sl.aside);
    if (sl.source) txt(s, sl.source, { x: 0.6, y: 6.45, w: 6, h: 0.35, fontSize: 12, color: T.grey });
    return s;
  };

  R.scale = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const n = sl.points || 10, x0 = 1.6, x1 = 11.73, y = 3.75;
    line(s, x0, y, x1, y, { t: 0.035 });
    for (let k = 0; k < n; k++) {
      const cx = x0 + k * (x1 - x0) / (n - 1), end = k === 0 || k === n - 1;
      s.addText(String(k + 1), { shape: OVAL, x: cx - 0.27, y: y - 0.27, w: 0.54, h: 0.54, fill: { color: end ? T.accent : "FFFFFF" }, line: NONE, fontFace: T.body, fontSize: 14, bold: true, color: end ? "FFFFFF" : T.accent, align: "center", valign: "middle", margin: 0, objectName: "Skala" });
    }
    iconCircle(s, x0 - 0.45, 2.3, 0.9, sl.leftIcon || "TbMoodHappy");
    iconCircle(s, x1 - 0.45, 2.3, 0.9, sl.rightIcon || "TbMoodNervous");
    const lab = (o, x, align) => txt(s, [{ text: o.head, options: { bold: true, breakLine: true } }, { text: o.text || "", options: { color: T.grey } }], { x, y: 4.3, w: 4.2, h: 0.75, fontSize: 14, align });
    if (sl.left) lab(sl.left, 0.6, "left");
    if (sl.right) lab(sl.right, 8.53, "right");
    if (sl.instruction) iconRow(s, 0.6, 5.85, 12.13, sl.instructionIcon || "TbWalk", sl.instruction, { size: 15 });
    return s;
  };

  R.mindmap = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const cx = 6.665, cy = 4.35, ys = [2.55, 4.05, 5.55];
    const labels = sl.branches || ["?", "?", "?", "?", "?", "?"];
    ys.forEach((y) => { line(s, cx - 1.5, cy, 3.25, y + 0.3, { color: T.accent2, t: 0.018 }); line(s, cx + 1.5, cy, 10.08, y + 0.3, { color: T.accent2, t: 0.018 }); });
    pill(s, cx - 1.6, cy - 0.38, 3.2, 0.76, sl.center || "Thema", { size: 17 });
    ys.forEach((y, k) => {
      pill(s, 1.3, y, 1.95, 0.6, labels[k] || "?", { fill: "FFFFFF", color: labels[k] && labels[k] !== "?" ? T.ink : T.dots, size: labels[k] === "?" ? 20 : 13 });
      pill(s, 10.08, y, 1.95, 0.6, labels[k + 3] || "?", { fill: "FFFFFF", color: labels[k + 3] && labels[k + 3] !== "?" ? T.ink : T.dots, size: labels[k + 3] === "?" ? 20 : 13 });
    });
    if (sl.hint) txt(s, sl.hint, { x: 0.6, y: 6.5, w: 12.13, h: 0.4, fontSize: 13, color: T.grey, align: "center" });
    return s;
  };

  R.beforeAfter = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const rows = (sl.rows || []).slice(0, 2);
    const lb = sl.labels || ["Vorher", "Besser"];
    rows.forEach(([a, b], k) => {
      const y = 2.1 + k * 2.0;
      card(s, 0.6, y, 4.6, 1.75, T.bar);
      pill(s, 0.9, y + 0.28, 1.2, 0.4, lb[0], { fill: "FFFFFF", color: T.grey, size: 12 });
      headText(s, a, { x: 0.9, y: y + 0.8, w: 4.05, h: 0.85, fontSize: fit(a, { w: 4.05, h: 0.85, font: T.head, size: 19, min: 14 }), color: T.grey, bold: false });
      img(s, IC("TbArrowRight"), { x: 5.42, y: y + 0.65, w: 0.48, h: 0.48, alt: "Pfeil" });
      card(s, 6.13, y, 6.6, 1.75);
      pill(s, 6.43, y + 0.28, 1.2, 0.4, lb[1], { size: 12 });
      headText(s, b, { x: 6.43, y: y + 0.8, w: 6.05, h: 0.85, fontSize: fit(b, { w: 6.05, h: 0.85, font: T.head, size: 19, min: 14 }), bold: false });
    });
    if (sl.footer) chev(s, 0.6, 6.25, 12.13, sl.footer, { size: T.bulletUpper ? 12 : 15 });
    return s;
  };

  R.task = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    (sl.tasks || []).slice(0, 4).forEach(([p, h, b, m], k) => {
      const y = 2.1 + k * 1.2;
      card(s, 0.6, y, 7.6, 1.02);
      pill(s, 0.85, y + 0.29, 1.55, 0.44, p, { size: 13 });
      txt(s, [{ text: h, options: { bold: true, breakLine: true } }, { text: b || "", options: { color: T.grey } }], { x: 2.65, y: y + 0.08, w: 4.4, h: 0.86, fontSize: fit(h + "\n" + (b || ""), { w: 4.4, h: 0.86, font: T.body, size: 14, min: 12 }), valign: "middle" });
      if (m) txt(s, m, { x: 7.0, y, w: 1.0, h: 1.02, fontSize: 16, bold: true, color: T.accent, align: "right", valign: "middle" });
    });
    if (sl.extra) chev(s, 0.6, 2.1 + Math.min(4, (sl.tasks || []).length) * 1.2 + 0.1, 7.6, sl.extra, { h: 0.7, size: T.bulletUpper ? 11 : 14 });
    if (sl.timer) {
      s.addShape(OVAL, { x: 9.0, y: 1.95, w: 3.3, h: 3.3, fill: { color: "FFFFFF" }, line: NONE, objectName: "Timer" });
      headText(s, String(sl.timer.value), { x: 9.0, y: 2.55, w: 3.3, h: 1.4, fontSize: 88, color: T.accent, align: "center", valign: "middle", charSpacing: -2 });
      txt(s, sl.timer.unit || "Minuten", { x: 9.0, y: 3.95, w: 3.3, h: 0.45, fontSize: 16, align: "center" });
    }
    if (sl.social) pill(s, 9.45, 5.6, 2.4, 0.5, sl.social, { fill: T.bar, color: T.ink, size: 14 });
    return s;
  };

  R.pairs = (sl, i) => {
    const s = base(i);
    title(s, sl.title);
    const hd = sl.headers || ["", ""];
    pill(s, 0.6, 2.0, Math.min(5, 0.6 + hd[0].length * 0.11), 0.46, hd[0], { fill: T.bar, color: T.ink, size: 13 });
    pill(s, 6.85, 2.0, Math.min(5, 0.6 + hd[1].length * 0.11), 0.46, hd[1], { size: 13 });
    (sl.rows || []).slice(0, 6).forEach(([a, b], k) => {
      const y = 2.68 + k * 0.72;
      card(s, 0.6, y, 12.13, 0.6, "FFFFFF", 0.1);
      txt(s, a, { x: 0.85, y, w: 5.3, h: 0.6, fontSize: fit(a, { w: 5.3, h: 0.58, font: T.body, size: 14, min: 11 }), color: T.grey, valign: "middle" });
      img(s, IC("TbArrowRight"), { x: 6.3, y: y + 0.13, w: 0.34, h: 0.34, alt: "Pfeil" });
      txt(s, b, { x: 6.85, y, w: 5.7, h: 0.6, fontSize: fit(b, { w: 5.7, h: 0.58, font: T.body, size: 14, min: 11 }), bold: true, valign: "middle" });
    });
    if (sl.source) txt(s, sl.source, { x: 0.6, y: 6.55, w: 10, h: 0.35, fontSize: 12, color: T.grey });
    return s;
  };

  R.end = (sl, i) => {
    const s = pres.addSlide();
    s.background = bgFile ? { path: bgFile } : { color: T.bg };
    if (T.deco) {
      s.addShape(OVAL, { x: 9.0, y: 0.9, w: 5.6, h: 5.6, fill: NONE, line: { color: "FFFFFF", width: 40 }, objectName: "Deko Ring" });
      s.addShape(OVAL, { x: -2.0, y: -2.4, w: 4.6, h: 4.6, fill: { color: "FFFFFF", transparency: 30 }, line: NONE, objectName: "Deko Kreis" });
    }
    card(s, 0.6, 1.2, 7.9, 5.1, "FFFFFF", 0.2);
    logo(s, 1.15, 1.7, 17);
    const lines = sl.lines || ["Danke!"];
    const all = lines.join("\n");
    const size = fit(all, { w: 7.0, h: 2.6, font: T.head, size: 50, min: 30, lh: 1.05 });
    headText(s, lines.map((l, k) => ({ text: l, options: { breakLine: k < lines.length - 1, color: k === lines.length - 1 && sl.highlightLast !== false ? T.accent : T.ink } })), { x: 1.15, y: 2.45, w: 7.0, h: 2.6, fontSize: size, lineSpacingMultiple: 0.95, charSpacing: T.headBold ? 0 : -1 });
    if (sl.author) txt(s, sl.author, { x: 1.15, y: 5.3, w: 6, h: 0.4, fontSize: 14, color: T.grey });
    if (sl.side) headText(s, sl.side, { x: 9.0, y: 2.8, w: 3.9, h: 1.5, fontSize: fit(sl.side, { w: 3.9, h: 0.85, font: T.head, size: 52, min: 30, lh: 1.0 }), valign: "middle" });
    return s;
  };

  R.sources = (sl, i) => {
    const s = base(i);
    title(s, sl.title || "Quellen");
    const items = sl.items || [];
    const half = Math.ceil(items.length / 2);
    const list = (arr) => arr.map((t, k) => ({ text: t, options: { bullet: { indent: 14 }, breakLine: k < arr.length - 1, paraSpaceAfter: 8 } }));
    const h = Math.min(4.3, 0.55 + half * 0.5);
    card(s, 0.6, 2.05, 12.13, h + 0.3);
    txt(s, list(items.slice(0, half)), { x: 0.95, y: 2.3, w: 5.6, h, fontSize: 13, color: T.grey });
    txt(s, list(items.slice(half)), { x: 6.9, y: 2.3, w: 5.6, h, fontSize: 13, color: T.grey });
    return s;
  };

  // ---------- Folien bauen
  const helpers = { pres, T, IC, txt, img, card, pill, iconCircle, iconRow, line, chev, title, headText, logo, fit, estLines, warn, photo };
  (spec.slides || []).forEach((sl, i) => {
    CUR = `Folie ${i + 1} (${sl.type})`;
    let s;
    if (sl.type === "custom" && typeof sl.render === "function") { s = base(i); sl.render(s, helpers, i); }
    else if (R[sl.type]) s = R[sl.type](sl, i);
    else { warn(`unbekannter Folientyp „${sl.type}“`); s = base(i); }
    const n = [sl.who ? `${sl.who}.` : "", sl.notes || ""].filter(Boolean).join(" ");
    if (n) s.addNotes(n);
    notes.push({ slide: i + 1, notes: n });
  });

  const out = path.join(outDir, `${meta.file}.pptx`);
  await pres.writeFile({ fileName: out });
  fs.writeFileSync(path.join(outDir, `${meta.file}_notizen.json`), JSON.stringify(notes, null, 2));
  const res = { deck: out, notes: path.join(outDir, `${meta.file}_notizen.json`) };

  if (spec.docs && spec.docs.length) res.docs = await buildDocs(spec, T, brand, meta, outDir, IC);
  return res;
}

// ------------------------------------------------------------------ A4-Material
async function buildDocs(spec, T, brand, meta, outDir, IC) {
  const W = 8.27, H = 11.69, M = 0.5, CW = W - 2 * M, BOTTOM = H - 0.45;
  const files = [];
  const groups = {};
  for (const d of spec.docs) { const f = d.file || `${meta.file}_Material`; (groups[f] = groups[f] || []).push(d); }
  for (const [file, pages] of Object.entries(groups)) {
    const p = new pptxgen();
    p.defineLayout({ name: "A4P", width: W, height: H });
    p.layout = "A4P";
    p.author = meta.author || ""; p.company = ""; p.title = `${meta.title} – Material`; p.subject = meta.subject || meta.title;
    p.theme = { headFontFace: T.head, bodyFontFace: T.body };
    const NONE = { type: "none" };
    const t = (s, text, o) => s.addText(text, Object.assign({ fontFace: T.body, fontSize: 10.5, color: T.ink, margin: 0, valign: "top", isTextBox: true }, o));
    const headCell = (x) => ({ text: x, options: { bold: true, color: "FFFFFF", fill: { color: T.accent }, fontSize: 9.5, valign: "middle" } });
    for (const [pi, pg] of pages.entries()) {
      CUR = `${file} Seite ${pi + 1}`;
      const s = p.addSlide();
      s.background = { color: "FFFFFF" };
      s.addShape(p.shapes.OVAL, { x: 6.3, y: -1.6, w: 3.2, h: 3.2, fill: NONE, line: { color: "F2F2F2", width: 22 }, objectName: "Deko Ring" });
      if (T.logoItalic) {
        s.addImage({ path: IC(brand.icon), x: M, y: 0.42, w: 0.3, h: 0.3, altText: "Logo Icon" });
        t(s, brand.name, { x: M + 0.34, y: 0.4, w: 3, h: 0.34, fontSize: 12, bold: true, italic: true, color: T.accent, valign: "middle" });
      } else t(s, brand.name, { x: M, y: 0.38, w: 3, h: 0.38, fontFace: T.head, fontSize: 14, bold: true, color: T.accent, valign: "middle" });
      if (pg.label) t(s, pg.label, { x: W - M - 3.2, y: 0.4, w: 3.2, h: 0.34, fontSize: 9, color: T.grey, align: "right", valign: "middle" });
      let y = 0.95;
      for (const b of pg.blocks || []) {
        if (b.type === "h1") { t(s, b.text, { x: M, y, w: CW, h: 0.6, fontFace: T.head, bold: T.headBold, fontSize: 26, charSpacing: T.headSpacing, valign: "middle" }); y += 0.65; }
        else if (b.type === "meta") {
          t(s, b.text || "", { x: M, y, w: 4, h: 0.3, fontSize: 10, color: T.grey, valign: "middle" });
          if (b.nameLine !== false) t(s, "Name: ____________________   Datum: __________", { x: W - M - 4.2, y, w: 4.2, h: 0.3, fontSize: 9.5, color: T.grey, align: "right", valign: "middle" });
          y += 0.45;
        } else if (b.type === "task") {
          y += 0.1;
          s.addText(b.label, { shape: p.shapes.ROUNDED_RECTANGLE, x: M, y, w: 1.15, h: 0.32, rectRadius: 0.16, fill: { color: T.accent }, line: NONE, fontFace: T.body, fontSize: 10, bold: true, color: "FFFFFF", align: "center", valign: "middle", margin: 0 });
          t(s, b.text, { x: M + 1.3, y, w: CW - 1.3, h: 0.32, fontSize: 12, bold: true, valign: "middle" });
          y += 0.45;
        } else if (b.type === "p") {
          const h = estLines(b.text, b.size || 10.5, CW, T.body) * (b.size || 10.5) * 1.3 / 72 + 0.05;
          t(s, b.text, { x: M, y, w: CW, h, fontSize: b.size || 10.5, color: b.grey === false ? T.ink : T.grey });
          y += h + 0.1;
        } else if (b.type === "box") {
          const size = b.size || 9.5, txtW = CW - 0.5;
          const h = estLines(b.text, size, txtW, T.body) * size * 1.38 / 72 + 0.35;
          s.addShape(p.shapes.ROUNDED_RECTANGLE, { x: M, y, w: CW, h, fill: { color: "F2F4F7" }, line: NONE, rectRadius: 0.12, objectName: "Kasten" });
          t(s, b.text, { x: M + 0.25, y: y + 0.17, w: txtW, h: h - 0.3, fontSize: size, italic: !!b.italic, lineSpacingMultiple: 1.05 });
          y += h + 0.12;
          if (b.source) { t(s, b.source, { x: M, y: y - 0.08, w: CW, h: 0.22, fontSize: 8, color: T.grey }); y += 0.2; }
        } else if (b.type === "chips") {
          let x = M;
          for (const c of b.items || []) {
            const w = 0.35 + c.length * 0.075;
            s.addText(c, { shape: p.shapes.ROUNDED_RECTANGLE, x, y, w, h: 0.3, rectRadius: 0.15, fill: { color: T.tint }, line: NONE, fontFace: T.body, fontSize: 8.5, bold: true, color: T.accent, align: "center", valign: "middle", margin: 0 });
            x += w + 0.12;
          }
          y += 0.45;
        } else if (b.type === "table") {
          const colW = b.colW || Array(b.head.length).fill(CW / b.head.length);
          const rows = [b.head.map(headCell)];
          const rowH = [0.36];
          for (const r of b.rows || []) {
            if (r.group) { rows.push([{ text: r.group, options: { bold: true, color: T.accent, fill: { color: T.tint }, fontSize: 9, colspan: b.head.length, valign: "middle" } }]); rowH.push(0.3); continue; }
            const cells = r.map((c) => (typeof c === "object" && c !== null && !Array.isArray(c) ? c : { text: c ?? "" }));
            const lines = Math.max(1, ...cells.map((c, k) => estLines(plain(c.text), b.size || 10, colW[k] - 0.16, T.body)));
            rowH.push(Math.max(b.minRowH || 0.42, lines * (b.size || 10) * 1.3 / 72 + 0.14));
            rows.push(cells.map((c) => ({ text: c.text, options: Object.assign({ valign: "middle" }, c.options || {}) })));
          }
          s.addTable(rows, { x: M, y, w: CW, colW, rowH, fontFace: T.body, fontSize: b.size || 10, color: T.ink, border: { type: "solid", pt: 0.75, color: "D5D8DD" }, margin: [0.04, 0.08, 0.04, 0.08] });
          y += rowH.reduce((a, c) => a + c, 0) + 0.2;
        } else if (b.type === "lines") {
          if (b.label) { t(s, b.label, { x: M, y, w: CW, h: 0.32, fontSize: 11, bold: true, valign: "middle" }); y += 0.45; }
          for (let k = 0; k < (b.n || 2); k++) { y += 0.4; s.addShape(p.shapes.RECTANGLE, { x: M, y, w: CW, h: 0.01, fill: { color: "D5D8DD" }, line: NONE }); }
          y += 0.2;
        } else if (b.type === "checklist") {
          (b.items || []).forEach((it, k) => {
            const col = k % 2, row = Math.floor(k / 2), x = M + col * 3.7, yy = y + row * 0.42;
            s.addShape(p.shapes.ROUNDED_RECTANGLE, { x, y: yy + 0.07, w: 0.2, h: 0.2, fill: { color: "FFFFFF" }, line: { color: T.accent, width: 1 }, rectRadius: 0.04 });
            t(s, it, { x: x + 0.32, y: yy, w: 3.3, h: 0.34, fontSize: 9, valign: "middle" });
          });
          y += Math.ceil((b.items || []).length / 2) * 0.42 + 0.15;
        } else if (b.type === "gap") y += b.h || 0.2;
        if (y > BOTTOM) WARN.push(`${CUR}: Seite läuft über (${y.toFixed(2)} in), Inhalt auf zwei Seiten verteilen`);
      }
    }
    const out = path.join(outDir, `${file}.pptx`);
    await p.writeFile({ fileName: out });
    files.push(out);
  }
  return files;
}

module.exports = { build, makeTheme, BASE };

if (require.main === module) {
  const specPath = process.argv[2];
  if (!specPath) { console.error("Aufruf: node lampenfieber.js spec.js [ausgabeordner]"); process.exit(1); }
  const spec = require(path.resolve(specPath));
  build(spec, process.argv[3] || path.dirname(path.resolve(specPath)))
    .then((r) => {
      console.log("Fertig:", JSON.stringify(r, null, 1));
      if (WARN.length) { console.log("\nHINWEISE (bitte beheben und neu bauen):"); WARN.forEach((w) => console.log(" - " + w)); }
      else console.log("Keine Text-Warnungen.");
    })
    .catch((e) => { console.error(e); process.exit(1); });
}
```
