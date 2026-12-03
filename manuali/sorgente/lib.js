// Mattoni comuni per i due manuali (docx-js)
const fs = require("fs");
const path = require("path");
const d = require("docx");
const {
  Paragraph, TextRun, HeadingLevel, AlignmentType, ImageRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, ShadingType, PageBreak, LevelFormat, TableOfContents, Footer, Header,
  PageNumber, TabStopType,
} = d;

const DOC = path.join(__dirname, "doc");
const LARG = 9638; // larghezza utile A4 con margini 2 cm (DXA)
let istanza = 0;

// testo con **grassetto** e `codice`
function runs(testo, base = {}) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let i = 0, m;
  while ((m = re.exec(testo))) {
    if (m.index > i) out.push(new TextRun({ text: testo.slice(i, m.index), ...base }));
    const t = m[0];
    if (t.startsWith("**")) out.push(new TextRun({ text: t.slice(2, -2), bold: true, ...base }));
    else out.push(new TextRun({ text: t.slice(1, -1), font: "Consolas", size: 19, color: "7C2D12", ...base }));
    i = m.index + t.length;
  }
  if (i < testo.length) out.push(new TextRun({ text: testo.slice(i), ...base }));
  return out;
}

const H1 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)], pageBreakBefore: true });
const H1c = (t) => new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(t)] });
const H2 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun(t)] });
const H3 = (t) => new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(t)] });
const P = (t, opt = {}) => new Paragraph({ children: runs(t), spacing: { after: 120 }, ...opt });
const PB = () => new Paragraph({ children: [new PageBreak()] });

function punti(lista, livello = 0) {
  const out = [];
  for (const v of lista) {
    if (Array.isArray(v)) { out.push(...punti(v, livello + 1)); continue; }
    out.push(new Paragraph({ numbering: { reference: "punti", level: livello }, children: runs(v), spacing: { after: 60 } }));
  }
  return out;
}

function passi(lista) {
  istanza++;
  const ist = istanza;
  const out = [];
  for (const v of lista) {
    if (Array.isArray(v)) {
      for (const s of v) out.push(new Paragraph({ numbering: { reference: "punti", level: 1 }, children: runs(s), spacing: { after: 40 } }));
      continue;
    }
    out.push(new Paragraph({ numbering: { reference: "passi", level: 0, instance: ist }, children: runs(v), spacing: { after: 70 } }));
  }
  return out;
}

const COLORI = {
  info: ["E8F1FB", "1565C0", "ℹ️ "],
  ok: ["E8F5E9", "2E7D32", "✅ "],
  attenzione: ["FFF4E5", "E65100", "⚠️ "],
  pericolo: ["FDECEA", "C62828", "⛔ "],
};
function nota(tipo, testo) {
  const [bg, col, ico] = COLORI[tipo];
  const righe = Array.isArray(testo) ? testo : [testo];
  return righe.map((t, i) => new Paragraph({
    children: runs((i === 0 ? ico : "") + t),
    shading: { type: ShadingType.CLEAR, color: "auto", fill: bg },
    border: { left: { style: BorderStyle.SINGLE, size: 24, color: col, space: 8 } },
    indent: { left: 200, right: 120 },
    spacing: { before: i === 0 ? 120 : 0, after: i === righe.length - 1 ? 160 : 0 },
  }));
}

const bordo = { style: BorderStyle.SINGLE, size: 4, color: "D1D5DB" };
const bordi = { top: bordo, bottom: bordo, left: bordo, right: bordo };
const nessuno = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const senzaBordi = { top: nessuno, bottom: nessuno, left: nessuno, right: nessuno };

function tabella(intest, righe, larghezze) {
  const tot = larghezze.reduce((a, b) => a + b, 0);
  const w = larghezze.map((x) => Math.round((x / tot) * LARG));
  w[w.length - 1] += LARG - w.reduce((a, b) => a + b, 0);
  const cella = (t, i, head) => new TableCell({
    borders: bordi, width: { size: w[i], type: WidthType.DXA },
    shading: head ? { type: ShadingType.CLEAR, color: "auto", fill: "1F2937" } : undefined,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    children: String(t).split("\n").map((r) => new Paragraph({ children: runs(r, head ? { bold: true, color: "FFFFFF" } : {}), spacing: { after: 30 } })),
  });
  return [new Table({
    width: { size: LARG, type: WidthType.DXA }, columnWidths: w,
    rows: [new TableRow({ tableHeader: true, children: intest.map((t, i) => cella(t, i, true)) }),
      ...righe.map((r) => new TableRow({ children: r.map((t, i) => cella(t, i, false)) }))],
  }), new Paragraph({ spacing: { after: 120 }, children: [] })];
}

function dimJpg(file) {
  const b = fs.readFileSync(file);
  if (file.endsWith(".png")) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xc3) return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("dim " + file);
}

function immagine(nome, larghezzaPx) {
  const file = fs.existsSync(path.join(DOC, nome + ".jpg")) ? path.join(DOC, nome + ".jpg") : path.join(DOC, nome + ".png");
  if (!fs.existsSync(file)) throw new Error("manca immagine " + nome);
  const { w, h } = dimJpg(file);
  return new ImageRun({ type: file.endsWith(".png") ? "png" : "jpg", data: fs.readFileSync(file),
    transformation: { width: larghezzaPx, height: Math.round((larghezzaPx * h) / w) } });
}

const didascalia = (t) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 160 },
  children: [new TextRun({ text: t, italics: true, size: 18, color: "4B5563" })] });

// fino a 3 schermate affiancate, ognuna con la sua didascalia
function schermate(lista, larghezzaPx) {
  const n = lista.length;
  const px = larghezzaPx || (n === 1 ? 230 : n === 2 ? 215 : 190);
  const wc = Math.floor(LARG / n);
  const celle = lista.map(([nome, did]) => new TableCell({
    borders: senzaBordi, width: { size: wc, type: WidthType.DXA },
    children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [immagine(nome, px)] }), didascalia(did)],
  }));
  return [new Table({ width: { size: wc * n, type: WidthType.DXA }, columnWidths: Array(n).fill(wc),
    alignment: AlignmentType.CENTER, rows: [new TableRow({ cantSplit: true, children: celle })] }),
    new Paragraph({ spacing: { after: 80 }, children: [] })];
}

function schema(nome, did) {
  return [new Paragraph({ alignment: AlignmentType.CENTER, keepNext: true, children: [immagine(nome, 640)] }), didascalia(did)];
}

function copertina(titolo, sottotitolo, righe) {
  return [
    new Paragraph({ spacing: { before: 2400 }, alignment: AlignmentType.CENTER, children: [new TextRun({ text: "🍽️", size: 96 })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 400, after: 200 }, children: [new TextRun({ text: titolo, bold: true, size: 56, color: "111827" })] }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 600 }, children: [new TextRun({ text: sottotitolo, size: 30, color: "1565C0" })] }),
    ...righe.map((r) => new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 80 }, children: [new TextRun({ text: r, size: 22, color: "4B5563" })] })),
  ];
}

function indice() {
  return [new Paragraph({ pageBreakBefore: true, spacing: { after: 120 }, children: [new TextRun({ text: "Indice", bold: true, size: 36, color: "0D47A1" })] }),
    new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "Se all'apertura Word chiede di aggiornare i campi, rispondi Sì. Se l'indice è vuoto: clic destro sull'indice → Aggiorna campo → Aggiorna intero sommario.", italics: true, size: 18, color: "6B7280" })] }),
    new TableOfContents("Indice", { hyperlink: true, headingStyleRange: "1-2" })];
}

function documento(titoloPiede, figli) {
  return new d.Document({
    creator: "Gestione Ristoranti",
    title: titoloPiede,

    styles: {
      default: { document: { run: { font: "Calibri", size: 22 } } },
      paragraphStyles: [
        { id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: "Calibri", size: 36, bold: true, color: "0D47A1" }, paragraph: { spacing: { before: 240, after: 160 }, keepNext: true, outlineLevel: 0 } },
        { id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: "Calibri", size: 28, bold: true, color: "1565C0" }, paragraph: { spacing: { before: 280, after: 120 }, keepNext: true, outlineLevel: 1 } },
        { id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
          run: { font: "Calibri", size: 24, bold: true, color: "374151" }, paragraph: { spacing: { before: 200, after: 80 }, keepNext: true, outlineLevel: 2 } },
      ],
    },
    numbering: {
      config: [
        { reference: "punti", levels: [
          { level: 0, format: LevelFormat.BULLET, text: "•", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 270 } } } },
          { level: 1, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1000, hanging: 270 } } } },
          { level: 2, format: LevelFormat.BULLET, text: "·", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 1400, hanging: 270 } } } }] },
        { reference: "passi", levels: [
          { level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 540, hanging: 360 } }, run: { bold: true, color: "1565C0" } } }] },
      ],
    },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1134, bottom: 1134, left: 1134, right: 1134 } } },
      footers: { default: new Footer({ children: [new Paragraph({ alignment: AlignmentType.CENTER,
        children: [new TextRun({ text: titoloPiede + "  ·  pagina ", size: 16, color: "6B7280" }), new TextRun({ children: [PageNumber.CURRENT], size: 16, color: "6B7280" })] })] }) },
      children: figli.flat(Infinity),
    }],
  });
}

async function salva(doc, file) {
  const buf = await d.Packer.toBuffer(doc);
  fs.writeFileSync(file, buf);
  console.log("scritto", file, Math.round(buf.length / 1024), "KB");
}

module.exports = { H1, H1c, H2, H3, P, PB, punti, passi, nota, tabella, schermate, schema, copertina, indice, documento, salva };
