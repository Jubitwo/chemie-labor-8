/* Erzeugt aus js/inhalte-*.js das Arbeitsheft (HTML zum Drucken + Markdown), das Lösungsblatt und die didaktischen Hinweise.
   Aufruf im Projektordner:  node tools/build-arbeitsheft.js
   Ergebnis:
     arbeitsheft/arbeitsheft.html      -> im Browser öffnen, „Drucken“ → „Als PDF speichern“
                                          (mit ?kapitel=3 nur die Seiten von Kapitel 3)
     arbeitsheft/ARBEITSHEFT.md        -> komplettes Heft als Markdown
     arbeitsheft/kapitel-01.md …       -> einzelne Kapitel
     lehrkraft/loesungsblatt.html      -> Lösungsblatt zum Drucken (für Lehrkräfte)
     lehrkraft/didaktik.html           -> didaktische Hinweise zum Drucken
     lehrkraft/LOESUNGEN.md, lehrkraft/DIDAKTIK.md
   Aufgaben mit online: true kommen NICHT ins Heft. Bilder mit heft: false ebenfalls nicht. */
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.join(__dirname, "..");
const ctx = { window: {}, console };
ctx.globalThis = ctx.window; vm.createContext(ctx);
["werkzeuge.js", "bilder.js", "glossar.js", "inhalte-1.js", "inhalte-2.js", "lehrerversuche.js", "lehrkraft.js"].forEach(f => vm.runInContext(fs.readFileSync(path.join(ROOT, "js", f), "utf8"), ctx));
const W = ctx.window, C8 = W.C8, KAP = W.KAPITEL.slice().sort((a, b) => a.nr - b.nr), GL = W.GLOSSAR, LV = W.LEHRERVERSUCHE;
const B = W.BILDER, GHS = W.GHS_BILDER, BILD = W.BILD, LK = W.LEHRKRAFT;
const BU = "abcdefghij", GR = "ABCDEFGHIJ";
const imHeft = a => !a.online;

const plain = s => String(s).replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g, "$1");
const fett = s => String(s).replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g, "<b>$1</b>");
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function md(html) {
  let t = plain(html).replace(/\n\s+/g, "\n");
  t = t.replace(/<table[^>]*>(.*?)<\/table>/gs, (m, inner) => {
    const rows = [...inner.matchAll(/<tr>(.*?)<\/tr>/gs)].map(r => [...r[1].matchAll(/<t[hd][^>]*>(.*?)<\/t[hd]>/gs)].map(c => c[1].replace(/<[^>]+>/g, "").trim()));
    if (!rows.length) return "";
    const n = Math.max(...rows.map(r => r.length));
    const z = r => "| " + [...r, ...Array(n - r.length).fill("")].join(" | ") + " |";
    return "\n\n" + z(rows[0]) + "\n|" + " --- |".repeat(n) + "\n" + rows.slice(1).map(z).join("\n") + "\n\n";
  });
  t = t.replace(/<ol[^>]*>(.*?)<\/ol>/gs, (m, inner) => "\n" + [...inner.matchAll(/<li>(.*?)<\/li>/gs)].map((l, i) => `${i + 1}. ${l[1]}`).join("\n") + "\n");
  t = t.replace(/<li>/g, "\n- ").replace(/<\/(p|ul|li|div)>/g, "\n").replace(/<br\s*\/?>/g, "  \n").replace(/<b>|<\/b>/g, "**").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ");
  return t.split("\n").map(x => x.trim()).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

/* ---------- Bilder und Grafiken ---------- */
const PIKTO_NAMEN = [["explosiv", "explosiv"], ["entzuendbar", "entzündbar"], ["brandfoerdernd", "brandfördernd"], ["gas", "Gas unter Druck"], ["aetzend", "ätzend"], ["giftig", "giftig"], ["reizend", "reizend / gesundheitsschädlich"], ["gesundheit", "gesundheits&shy;gefährdend"], ["umwelt", "umwelt&shy;gefährlich"]];
const piktoReihe = () => `<div class="piktoreihe">${PIKTO_NAMEN.map(([k, n]) => `<div><img src="${BILD.url(GHS[k], 160)}" alt=""><span>${n}</span></div>`).join("")}</div>`;
function hbild(key) {
  const b = B[key]; if (!b || b.heft === false) return "";
  return `<figure class="hbild"><img src="${BILD.url(b.datei, 500)}" alt="${esc(b.alt)}"><figcaption>${b.text}<small>${esc(BILD.nachweis(b))}</small></figcaption></figure>`;
}
const hbilder = k => k ? [].concat(k).map(hbild).join("") : "";
const ANHANG = t => t.replace(/<div class="piktos"[^>]*><\/div>/, piktoReihe())
  .replace(/<div class="pse-mini"[^>]*><\/div>/, "<p><i>→ Periodensystem: siehe Anhang am Ende des Heftes.</i></p>")
  .replace(/<div class="phskala"[^>]*><\/div>/, phTabelle())
  .replace(/<div class="balken">.*?<\/div>/s, `<div class="hbalken"><span style="width:78%;background:#5fa8d3">Stickstoff 78 %</span><span style="width:21%;background:#e4572e">Sauerstoff 21 %</span><span style="width:1%;background:#888"></span></div>`)
  .replace(/<div class="zustaende">.*?<\/div><\/div>/s, m => m.replace(/<div class="tm ([a-z]+)"><\/div>/g, (x, art) => teilchenSVG(art)));
function phTabelle() {
  const F = ["#c1121f", "#e63946", "#f3722c", "#f8961e", "#f9c74f", "#e9d84a", "#b5d33c", "#43aa8b", "#2a9d8f", "#277da1", "#1d4e89", "#3a0ca3", "#5a189a", "#6a1b9a", "#4a148c"];
  return `<table class="ph"><tr>${F.map((f, i) => `<td style="background:${f};color:${i > 2 && i < 8 ? "#111" : "#fff"}">${i}</td>`).join("")}</tr><tr><td colspan="7">← sauer</td><td>neutral</td><td colspan="7" style="text-align:right">alkalisch →</td></tr></table>`;
}
function teilchenSVG(art) {
  // kleines Becherglas mit Teilchen (Kreisen) – druckt ohne Internet
  let k = "";
  if (art === "fest") for (let y = 0; y < 4; y++) for (let x = 0; x < 6; x++) k += `<circle cx="${12 + x * 11}" cy="${48 - y * 11}" r="5"/>`;
  if (art === "fluessig") [[10, 50], [21, 48], [33, 51], [45, 49], [57, 50], [67, 47], [14, 39], [26, 37], [39, 40], [51, 38], [63, 36], [9, 28], [20, 26], [33, 29], [46, 27], [59, 25]].forEach(([x, y]) => k += `<circle cx="${x}" cy="${y}" r="5"/>`);
  if (art === "gas") [[12, 48], [50, 44], [30, 30], [64, 20], [15, 14], [44, 12]].forEach(([x, y]) => k += `<circle cx="${x}" cy="${y}" r="5"/>`);
  return `<svg class="tmsvg" viewBox="0 0 76 58" width="76" height="58"><path d="M2 2 V56 H74 V2" fill="none" stroke="#666" stroke-width="2"/><g fill="#7b2cbf">${k}</g></svg>`;
}

/* ---------- Aufgabe -> HTML (Druck) ---------- */
function linien(n) { return `<div class="linien">${'<div></div>'.repeat(n)}</div>`; }
function aufgabeHTML(a) {
  let h = `<div class="aufg"><div class="afr"><span class="nr">${a.id}</span> ${a.stern ? '<span class="st">★ Zusatz</span> ' : ""}${fett(a.frage)}</div>`;
  if (a.typ === "mc") { if (Array.isArray(a.richtig)) h += `<p class="hinw">Mehrere Antworten können richtig sein.</p>`; h += `<div class="mcopt">${a.optionen.map((o, i) => `<span class="ank">☐ ${BU[i]}) ${fett(o)}</span>`).join("")}</div>`; }
  if (a.typ === "wf") h += `<table class="wf"><tr><th>Aussage</th><th>richtig</th><th>falsch</th></tr>${a.aussagen.map(z => `<tr><td>${fett(z[0])}</td><td>☐</td><td>☐</td></tr>`).join("")}</table>`;
  if (a.typ === "luecke") { if (a.wortliste) h += `<div class="wbox">Wörter: ${a.wortliste.join(" · ")}</div>`; h += `<p class="lt">${fett(a.text).split("___").join('<span class="gap"></span>')}</p>`; }
  if (a.typ === "zuordnen") {
    const rechts = C8.mischen([...new Set(a.paare.map(p => p[1]))], a.id);
    if (rechts.length === a.paare.length) {
      h += `<table class="zu"><tr><td>${a.paare.map((p, i) => `<div>${i + 1}. ${fett(p[0])}</div>`).join("")}</td><td>${rechts.map((r, i) => `<div>${GR[i]} ${fett(r)}</div>`).join("")}</td></tr></table>`;
      h += `<p>Lösung: ${a.paare.map((_, i) => `${i + 1} → <span class="kasten"></span>`).join(" &nbsp; ")}</p>`;
    } else {
      h += `<div class="wbox">Wähle aus: ${rechts.join(" · ")}</div><div class="zweisp">` + a.paare.map((p, i) => `<div class="ank">${i + 1}. ${fett(p[0])} → <span class="gap lang"></span></div>`).join("") + `</div>`;
    }
  }
  if (a.typ === "reihe") h += `<p class="hinw">Schreibe die richtige Nummer in das Kästchen.</p>` + C8.mischen(a.schritte, a.id).map(s => `<div class="ank"><span class="kasten"></span> ${fett(s)}</div>`).join("");
  if (a.typ === "frei") h += a.zeichnen ? `<div class="zeichen"></div>` : linien(a.zeilen || 3);
  return h + `</div>`;
}
/* ---------- Aufgabe -> Markdown ---------- */
function aufgabeMD(a) {
  let m = `**Aufgabe ${a.id}${a.stern ? " (★ Zusatz)" : ""}:** ${plain(a.frage)}\n\n`;
  if (a.typ === "mc") { if (Array.isArray(a.richtig)) m += `*(Mehrere Antworten können richtig sein.)*\n\n`; m += a.optionen.map((o, i) => `- [ ] ${BU[i]}) ${plain(o)}`).join("\n") + "\n"; }
  if (a.typ === "wf") m += `| Aussage | richtig | falsch |\n|---|:-:|:-:|\n` + a.aussagen.map(z => `| ${plain(z[0])} | ☐ | ☐ |`).join("\n") + "\n";
  if (a.typ === "luecke") { if (a.wortliste) m += `> Wörter: ${a.wortliste.join(" · ")}\n\n`; m += plain(a.text).split("___").join("__________") + "\n"; }
  if (a.typ === "zuordnen") {
    const rechts = C8.mischen([...new Set(a.paare.map(p => p[1]))], a.id);
    if (rechts.length === a.paare.length) m += `| Nr. | Begriff | | Buchst. | Zuordnung |\n|---|---|---|---|---|\n` + a.paare.map((p, i) => `| ${i + 1} | ${plain(p[0])} | → ___ | ${GR[i]} | ${plain(rechts[i])} |`).join("\n") + "\n";
    else m += `> Wähle aus: ${rechts.join(" · ")}\n\n` + a.paare.map((p, i) => `${i + 1}. ${plain(p[0])} → __________`).join("\n") + "\n";
  }
  if (a.typ === "reihe") m += `*Schreibe die richtige Nummer in das Kästchen.*\n\n` + C8.mischen(a.schritte, a.id).map(s => `- [ __ ] ${plain(s)}`).join("\n") + "\n";
  if (a.typ === "frei") m += a.zeichnen ? "\n```\n[ Zeichenfeld ]\n\n\n\n\n```\n" : "\n" + "_______________________________________________________________\n\n".repeat(a.zeilen || 3);
  return m + "\n";
}

/* ---------- Versuch vor Ort: Protokollseite ---------- */
function versuchHTML(id) {
  const v = LV[id];
  return `<section class="seite versuch"><h2>🔬 Versuch vor Ort: ${v.titel.replace(/^Versuch vor Ort: /, "")}</h2><p class="hinw">Versuchsprotokoll – gemeinsam mit der Lehrkraft</p>
  <div class="warn"><b>⚠️ Sicherheit:</b> ${v.sicherheit}</div>
  <h4>1. Frage</h4><p>${v.frage}</p><h4>2. Meine Vermutung</h4>${linien(1)}
  <h4>3. Material</h4><p>${v.material.join(" · ")}</p>
  <h4>4. Durchführung</h4><ol class="eng">${v.schritte.map(s => `<li>${s}</li>`).join("")}</ol><p class="hinw">Skizze:</p><div class="zeichen klein"></div>
  <h4>5. Beobachtung</h4><p class="hinw">Achte auf: ${v.beobachtung.join(" · ")}</p>${linien(2)}
  <h4>6. Auswertung</h4>${v.auswertung.map((q, i) => `<p class="ausw"><b>${i + 1}.</b> ${q}</p>${linien(1)}`).join("")}</section>`;
}
function versuchMD(id) {
  const v = LV[id];
  return `### 🔬 Versuch vor Ort: ${v.titel.replace(/^Versuch vor Ort: /, "")}\n\n> ⚠️ **Sicherheit:** ${v.sicherheit}\n\n**1. Frage:** ${v.frage}\n\n**2. Meine Vermutung:**\n\n_______________________________________________________________\n\n**3. Material:** ${v.material.join(" · ")}\n\n**4. Durchführung:**\n\n${v.schritte.map((s, i) => `${i + 1}. ${s}`).join("\n")}\n\n**5. Beobachtung** (achte auf: ${v.beobachtung.join(" · ")}):\n\n_______________________________________________________________\n\n_______________________________________________________________\n\n**6. Auswertung:**\n\n${v.auswertung.map((q, i) => `${i + 1}. ${q}\n\n   _______________________________________________________________\n`).join("\n")}\n`;
}

/* ---------- Gestaltung des Heftes ---------- */
const CSS = `@page{size:A4;margin:14mm 14mm 16mm}
*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Atkinson Hyperlegible",Arial,sans-serif;font-size:11pt;line-height:1.4;color:#1d2a3a;margin:0}
h1{font-size:26pt;margin:0 0 6mm} h2{font-size:15pt;margin:0 0 2mm;border-bottom:3px solid var(--k,#2e86ab);padding-bottom:1mm} h3{font-size:12.5pt;margin:4mm 0 1.5mm;color:var(--k,#2e86ab);break-after:avoid} h4{margin:3mm 0 1mm;break-after:avoid}
p{margin:1.2mm 0} ul,ol{margin:1mm 0;padding-left:6mm} li{margin:.4mm 0}
.seite{break-before:page} .deck{text-align:center;padding-top:8mm}.deck h1{font-size:24pt;margin:2mm 0 3mm}.deck .gross{font-size:48pt}.inhalt{margin:6mm 0 4mm;text-align:left}.namenfeld{margin:6mm auto 0!important}
.deck .gross{font-size:72pt}.namenfeld{margin:16mm auto 0;width:120mm;text-align:left;font-size:13pt}.namenfeld div{border-bottom:1px solid #333;height:11mm;margin-bottom:3mm}
.kapkopf{background:var(--k);color:#fff;padding:2mm 5mm;border-radius:3mm;margin-bottom:1.5mm;display:flex;align-items:center;gap:4mm}.kapkopf h2{border:0;color:#fff;margin:0;font-size:17pt}.kn{font-size:10pt;opacity:.9;white-space:nowrap}.merke ul{margin:.5mm 0}.merke li{margin:.8mm 0}.einst p{margin:1mm 0}
.box{border:1.5px solid #c9d1da;border-radius:3mm;padding:2mm 3.5mm;margin:2.5mm 0;break-inside:avoid}
.box::after{content:"";display:block;clear:both}
.lern{break-inside:auto}.merke{border:2px dashed var(--k);background:#f7f9fb}.einst{background:#fff8e1;border-color:#f4b400}
.aufg{margin:3mm 0 4mm;break-inside:avoid}.afr{font-weight:700;margin-bottom:1.5mm}.nr{background:var(--k);color:#fff;border-radius:2mm;padding:0 2mm;margin-right:1mm}
.st{border:1px solid #f4b400;background:#fff4d6;color:#7a5800;border-radius:1.5mm;padding:0 1.5mm;font-size:9.5pt}
.linien div{border-bottom:1px solid #8a96a3;height:8mm}.zeichen{border:1.5px solid #8a96a3;height:45mm;border-radius:2mm}.zeichen.klein{height:22mm}
.gap{display:inline-block;border-bottom:1px solid #333;width:30mm;height:5mm;margin:0 1mm}.gap.lang{width:48mm}
.kasten{display:inline-block;width:8mm;height:6.5mm;border:1.5px solid #333;vertical-align:middle;margin-right:1mm}
.ank{margin:1.2mm 0;display:block}.mcopt .ank{display:inline-block;margin-right:6mm}.lt{line-height:2.2}.hinw{font-size:9.5pt;color:#5b6573;font-style:italic;margin:1mm 0}
.zweisp{columns:2;column-gap:6mm}
.wbox{border:1px solid #999;background:#f1f4f8;padding:1.2mm 3mm;border-radius:2mm;margin:1.5mm 0;font-size:10.5pt}
table{border-collapse:collapse;width:100%;margin:1.5mm 0;font-size:10.5pt}td,th{border:1px solid #b8c1cc;padding:1.2mm 2mm;vertical-align:top;text-align:left}th{background:#eef2f6}
.wf td:nth-child(2),.wf td:nth-child(3){width:15mm;text-align:center}.zu td div{margin:1.2mm 0}
.warn{background:#fdecea;border-left:4px solid #d62828;padding:1.5mm 3mm;margin:1.5mm 0}
.formel{font-family:Consolas,monospace;font-weight:700;background:#f1f4f8;padding:.8mm 2mm;display:inline-block;margin:.8mm 0}
.smiley td,.smiley th{font-size:11pt;text-align:center;width:11mm;padding:.5mm 1.5mm}.smiley td:first-child,.smiley th:first-child{font-size:10pt;text-align:left;width:auto}.rueck .linien div{height:7mm}.schluss h3{margin-top:2.5mm}
.web{font-size:9.5pt;color:#5b6573;margin:0 0 1mm} .glo p{margin:.6mm 0;font-size:9.5pt;line-height:1.3;break-inside:avoid} .glo{columns:3;column-gap:5mm}
.hbild{float:right;width:52mm;margin:0 0 2mm 4mm;font-size:8.5pt;line-height:1.25;break-inside:avoid}
.hbild img{display:block;width:100%;max-height:42mm;object-fit:contain;border-radius:1.5mm;background:#f1f4f8}
.hbild small{display:block;color:#6b7480;font-size:7pt;margin-top:.5mm}
.piktoreihe{display:flex;flex-wrap:wrap;gap:1.5mm 2mm;margin:2mm 0}.piktoreihe div{width:17mm;text-align:center;font-size:7.5pt;line-height:1.15}.piktoreihe img{width:14mm;height:14mm;display:block;margin:0 auto 0.5mm}
.zustaende{display:flex;gap:3mm}.zustaende>div{flex:1;border:1px solid #ddd;border-radius:2mm;padding:1.5mm;font-size:9.5pt;text-align:center}.tmsvg{display:block;margin:1mm auto}
.hbalken{display:flex;height:7mm;border-radius:1.5mm;overflow:hidden;font-size:9pt;color:#fff;font-weight:700}.hbalken span{display:flex;align-items:center;justify-content:center;white-space:nowrap;overflow:hidden}
.ph td{text-align:center;padding:1mm;font-size:9.5pt}.ph tr:last-child td{border:0;font-size:9pt}
.atomkasten{display:flex;gap:3mm}.atomkasten>div{flex:1;border:1px solid #ccc;border-radius:2mm;padding:1.5mm 2.5mm}
.eng li{margin:0}.ausw{margin-top:2mm}
.rueck{border:2px solid var(--k);border-radius:3mm;padding:1.5mm 3.5mm;margin-top:2mm;break-inside:avoid}.smiley{margin-bottom:0}
.schluss{margin-top:4mm;border-top:2px solid var(--k);padding-top:1mm}.schluss .aufg{break-inside:avoid}.testgitter{columns:2;column-gap:6mm}.testgitter .aufg{margin:0 0 2mm}.testgitter .afr{margin-bottom:.5mm}.testgitter .ank{margin:.3mm 0}
.versuch h4{margin:2mm 0 .5mm}.versuch p{margin:.6mm 0}.versuch .linien div{height:7.5mm}
.bn td,.bn th{font-size:8.5pt;padding:.8mm 1.5mm}
#leiste{display:none}
@media screen{body{background:#ccc}.blatt{background:#fff;max-width:210mm;margin:8mm auto;padding:14mm}.seite{border-top:2px dashed #aaa;margin-top:12mm;padding-top:8mm}
#leiste{display:flex;gap:8px;align-items:center;flex-wrap:wrap;position:sticky;top:0;z-index:5;background:#13202e;color:#fff;padding:8px 14px;font:14px Arial,sans-serif}
#leiste button,#leiste select,#leiste a{font:inherit;padding:6px 10px;border-radius:6px;border:0}#leiste a{background:#2a3b4e;color:#fff;text-decoration:none}#leiste button{background:#f4b400;font-weight:700;cursor:pointer}}`;

const SKRIPT = `<script>(function(){var q=new URLSearchParams(location.search).get("kapitel")||"";var s=document.getElementById("kapwahl");s.value=q;
function zeig(k){document.querySelectorAll("[data-kap]").forEach(function(e){e.style.display=(!k||e.getAttribute("data-kap")===k)?"":"none";});
document.querySelectorAll("[data-kap='"+k+"']").forEach(function(e,i){e.style.breakBefore=i===0?"auto":"";});}
zeig(q);s.onchange=function(){var u=new URL(location.href);if(s.value)u.searchParams.set("kapitel",s.value);else u.searchParams.delete("kapitel");history.replaceState(null,"",u);zeig(s.value);};})();</script>`;
const LEISTE = `<div id="leiste">📒 Arbeitsheft Chemie 8 &nbsp; <select id="kapwahl" aria-label="Kapitel wählen"><option value="">Ganzes Heft</option>${KAP.map(k => `<option value="${k.nr}">Kapitel ${k.nr}: ${k.titel}</option>`).join("")}<option value="anhang">Anhang</option></select>
<button onclick="window.print()">🖨 Drucken / als PDF speichern</button><a href="../index.html#/heft">← zur Lernseite</a><span style="opacity:.75">Tipp: Im Druckfenster „Hintergrundgrafiken“ einschalten.</span></div>
`;

// Kurzfassung (Dezember 2026): pro Kapitel eine Doppelseite – Einstieg, Das Wichtigste (Merke), Aufgaben, Das kann ich, Rückblick.
// Lerntext, Beispiel, Selbsttest, Labor-Aufgaben und Wörterbuch stehen auf der Lernseite (und im Schulbuch).
const EXTRA = { 1: () => piktoReihe(), 6: () => `<div class="hbalken"><span style="width:78%;background:#5fa8d3">Stickstoff 78 %</span><span style="width:21%;background:#e4572e">Sauerstoff 21 %</span><span style="width:1%;background:#888"></span></div><p class="hinw">Rest (ca. 1 %): Edelgase, Kohlenstoffdioxid</p>`, 9: () => phTabelle() };
function kapitelHTML(k) {
  const kopf = `--k:${k.farbe}`;
  const auf = [...k.aufgaben, ...k.labor.aufgaben].filter(imHeft);
  let h = `<section class="seite kap" style="${kopf}" data-kap="${k.nr}"><div class="kapkopf" style="background:${k.farbe}"><span class="kn">Kapitel ${k.nr}</span><h2>${k.icon} ${k.titel}</h2></div>
  <p class="web">📖 Lerntext, Beispiel, Labor und Selbsttest: Lernseite Kapitel ${k.nr} · 📘 Schulbuch: „${k.buch.thema}“${k.buch.seiten ? `, S. ${k.buch.seiten}` : ", S. ______"}</p>
  <div class="box einst"><b>🚪 Einstieg: ${k.einstieg.titel}.</b> ${plain(k.einstieg.text)}<p><b>🤔 ${plain(k.einstieg.frage)}</b></p>${linien(2)}</div>
  <div class="box merke"><h3 style="margin-top:0">💡 Das Wichtigste</h3><ul>${k.merke.map(m => `<li>${plain(m)}</li>`).join("")}</ul>${EXTRA[k.nr] ? EXTRA[k.nr]() : ""}</div>
  <h3>✍️ Aufgaben</h3>${auf.map(aufgabeHTML).join("")}
  <div class="schluss"><table class="smiley"><tr><th>✅ Das kann ich jetzt …</th><th>😃</th><th>😐</th><th>😟</th></tr>${k.ziele.map(z => `<tr><td>${z.replace(/^Ich /, "")}</td><td>☐</td><td>☐</td><td>☐</td></tr>`).join("")}</table>
  <div class="rueck"><b>🔁 Zurück zum Einstieg:</b> Stimmt deine Vermutung? Was weißt du jetzt?${linien(1)}</div></div></section>`;
  if (k.lehrerversuch) h += `<div style="${kopf}" data-kap="${k.nr}">${versuchHTML(k.lehrerversuch)}</div>`;
  return h;
}
function kapitelMD(k) {
  const auf = [...k.aufgaben, ...k.labor.aufgaben].filter(imHeft);
  let m = `## Kapitel ${k.nr}: ${k.icon} ${k.titel}\n\n*Lerntext, Beispiel, Labor und Selbsttest: Lernseite Kapitel ${k.nr} · Schulbuch: „${k.buch.thema}“*\n\n### 🚪 Einstieg: ${k.einstieg.titel}\n\n${plain(k.einstieg.text)}\n\n**🤔 ${plain(k.einstieg.frage)}**\n\n_______________________________________________________________\n\n### 💡 Das Wichtigste\n\n${k.merke.map(x => "- " + plain(x)).join("\n")}\n\n### ✍️ Aufgaben\n\n${auf.map(aufgabeMD).join("")}`;
  if (k.lehrerversuch) m += versuchMD(k.lehrerversuch);
  m += `### ✅ Das kann ich jetzt\n\n| Ich kann … | 😃 | 😐 | 😟 |\n|---|:-:|:-:|:-:|\n${k.ziele.map(z => `| ${z} | ☐ | ☐ | ☐ |`).join("\n")}\n\n**🔁 Zurück zum Einstieg:** Stimmt deine Vermutung? Was weißt du jetzt?\n\n_______________________________________________________________\n\n---\n\n`;
  return m;
}
let html = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Arbeitsheft Chemie Klasse 8</title><style>${CSS}</style></head><body>${LEISTE}<div class="blatt">
<section class="deck" data-kap="start"><div class="gross">⚗️</div><h1>Arbeitsheft Chemie · Klasse 8</h1><p>Werkrealschule Baden-Württemberg · passend zur Lernseite <b>Chemie-Labor 8</b> (jubitwo.github.io/chemie-labor-8) und zum Schulbuch „Fachwerk Chemie BW“ (Cornelsen)</p>
<div class="namenfeld">Name:<div></div>Klasse:<div></div></div>
<table class="inhalt"><tr><th>Kapitel</th><th>Thema</th><th>Erledigt</th></tr>${KAP.map(k => `<tr><td>${k.nr}</td><td>${k.icon} ${k.titel}</td><td>☐</td></tr>`).join("")}</table>
<div class="box" style="text-align:left"><b>So arbeitest du:</b> 🚪 Schreibe zuerst deine Vermutung auf. 📖 Lies dann den Lerntext auf der Lernseite oder im Schulbuch. 💡 „Das Wichtigste“ lernst du auswendig. ✍️ Die Aufgaben haben dieselben Nummern wie auf der Lernseite – dort prüfst du deine Lösung und holst dir einen 💡 Tipp. <span class="st">★ Zusatz</span> = für Profis. 🔁 Am Ende prüfst du deine Vermutung.</div></section>`;
let mdAll = `# Arbeitsheft Chemie – Klasse 8 (Werkrealschule, Baden-Württemberg)\n\nPassend zur Lernseite **Chemie-Labor 8** und zum Schulbuch „Fachwerk Chemie Baden-Württemberg, Gesamtband“ (Cornelsen).\n\nName: ____________________  Klasse: ______\n\n| Kapitel | Thema |\n|---|---|\n${KAP.map(k => `| ${k.nr} | ${k.icon} ${k.titel} |`).join("\n")}\n\n---\n\n`;
const KAPHTML = {};
KAP.forEach(k => {
  KAPHTML[k.nr] = kapitelHTML(k); html += KAPHTML[k.nr];
  const m = kapitelMD(k);
  fs.writeFileSync(path.join(ROOT, "arbeitsheft", `kapitel-${String(k.nr).padStart(2, "0")}.md`), `# Arbeitsheft Chemie 8\n\n` + m);
  mdAll += m;
});

// Anhang: Periodensystem + Gefahrensymbole + pH-Skala (Wörterbuch nur online)
let pse = `<table class="pse"><tr><th></th>${[1, 2, 3, 4, 5, 6, 7, 8].map(g => `<th>${C8.ROEM[g]}</th>`).join("")}</tr>`;
for (let p = 1; p <= 4; p++) { pse += `<tr><th>${p}</th>`; for (let g = 1; g <= 8; g++) { const e = C8.ELEMENTE.find(x => x.periode === p && x.gruppe === g); pse += e ? `<td style="text-align:center;background:${e.art === "m" ? "#dbeafe" : e.art === "e" ? "#ede4ff" : "#fdf1c7"}"><small>${e.oz}</small><br><b>${e.sym}</b><br><small>${e.name}</small></td>` : "<td></td>"; } pse += "</tr>"; }
pse += `</table><p class="hinw">Blau = Metalle · Gelb = Nichtmetalle (und Halbmetalle) · Lila = Edelgase · Zeile = Periode (Anzahl Schalen) · Spalte = Hauptgruppe (Anzahl Außenelektronen)</p>`;
const ANH = `<section class="seite" data-kap="anhang"><h2>📎 Anhang</h2><h3>Periodensystem (Elemente 1–20)</h3>${pse}<h3>Gefahrenpiktogramme</h3>${piktoReihe()}<h3>pH-Skala</h3>${phTabelle()}
<p class="hinw">📖 Das Wörterbuch mit allen Fachwörtern findest du auf der Lernseite. Gefahrenpiktogramme: Vereinte Nationen (UNECE), gemeinfrei, über Wikimedia Commons.</p></section>`;
html += ANH + `</div>${SKRIPT}</body></html>`;
// Einzelne Kapitel als eigene Druckdateien (für PDF je Kapitel)
const kopfHTML = html.slice(0, html.indexOf('<div class="blatt">') + '<div class="blatt">'.length).replace(LEISTE, "");
const EINZELN = {};
KAP.forEach(k => { EINZELN[k.nr] = kopfHTML + KAPHTML[k.nr].replace('class="seite kap"', 'class="kap"') + `</div></body></html>`; });
mdAll += `## 📎 Anhang: Periodensystem (Elemente 1–20)\n\n| | I | II | III | IV | V | VI | VII | VIII |\n|---|---|---|---|---|---|---|---|---|\n${[1, 2, 3, 4].map(p => `| **${p}** | ${[1, 2, 3, 4, 5, 6, 7, 8].map(g => { const e = C8.ELEMENTE.find(x => x.periode === p && x.gruppe === g); return e ? `${e.oz} **${e.sym}** ${e.name}` : ""; }).join(" | ")} |`).join("\n")}\n`;

/* ---------- Lösungsblatt + didaktische Hinweise ---------- */
const LCSS = `@page{size:A4;margin:12mm 13mm 14mm}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:Arial,sans-serif;font-size:10.5pt;line-height:1.35;color:#1d2a3a;margin:0}
h1{font-size:18pt;margin:0 0 2mm}h2{font-size:13pt;margin:4mm 0 1.5mm;padding:1mm 3mm;border-radius:2mm;color:#fff;background:var(--k);break-after:avoid}h3{font-size:11pt;margin:3mm 0 1mm;break-after:avoid}
table{border-collapse:collapse;width:100%;margin:1mm 0}td,th{border:1px solid #c4ccd6;padding:1mm 1.8mm;vertical-align:top;text-align:left}th{background:#eef2f6}
td.id{white-space:nowrap;font-weight:700;width:14mm}.kap{break-inside:auto}.hinw{font-size:9pt;color:#5b6573}.box{border:1px solid #c4ccd6;border-radius:2mm;padding:1.5mm 3mm;margin:1.5mm 0;break-inside:avoid}
.warn{background:#fdecea;border-left:4px solid #d62828;padding:1.2mm 3mm}ul,ol{margin:1mm 0;padding-left:6mm}
@media screen{body{background:#ccc}.blatt{background:#fff;max-width:210mm;margin:8mm auto;padding:12mm}.leiste{position:sticky;top:0;background:#13202e;color:#fff;padding:8px 14px;font:14px Arial}.leiste button{font:inherit;background:#f4b400;border:0;border-radius:6px;padding:6px 10px;font-weight:700;cursor:pointer}}
@media print{.leiste{display:none}}`;
const leiste2 = t => `<div class="leiste">${t} &nbsp; <button onclick="window.print()">🖨 Drucken / als PDF speichern</button></div>`;
const zeileL = a => `<tr><td class="id">${a.id}${a.stern ? " ★" : ""}</td><td>${esc(C8.loesung(a))}${a.online ? ' <span class="hinw">(nur online)</span>' : ""}</td></tr>`;
let lb = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Lösungsblatt Arbeitsheft Chemie 8</title><style>${LCSS}</style></head><body>${leiste2("🔑 Lösungsblatt – nur für Lehrkräfte")}<div class="blatt">
<h1>🔑 Lösungsblatt zum Arbeitsheft Chemie Klasse 8</h1><p class="hinw">Nur für Lehrkräfte. Automatisch erzeugt aus js/inhalte-*.js – identisch mit Heft und Lernseite (auch die Reihenfolge bei Zuordnungen und Selbsttests). ★ = Zusatzaufgabe. „nur online“ = steht nicht im gedruckten Heft.</p>`;
let loesMD = `# Lösungen zum Arbeitsheft Chemie Klasse 8\n\n*Nur für die Lehrkraft. Automatisch erzeugt aus \`js/inhalte-*.js\` – identisch mit den Lösungen der Lernseite. ★ = Zusatzaufgabe, (online) = nur auf der Lernseite.*\n\n`;
KAP.forEach(k => {
  const d = LK.kapitel[k.nr] || {};
  lb += `<div class="kap" style="--k:${k.farbe}"><h2>Kapitel ${k.nr}: ${k.titel}</h2><p><b>Einstieg „${k.einstieg.titel}“ – Erwartungshorizont:</b> ${d.einstieg || ""}</p>
  <table><tr><th>Nr.</th><th>Lösung</th></tr>${k.aufgaben.map(zeileL).join("")}${k.labor.aufgaben.map(zeileL).join("")}<tr><td class="id">Test</td><td>Selbsttest: ${C8.testLoesung(k)}</td></tr></table>
  ${k.lehrerversuch && LK.versuche[k.lehrerversuch] ? `<div class="box"><b>🔬 ${LV[k.lehrerversuch].titel} – erwartete Ergebnisse:</b> ${LK.versuche[k.lehrerversuch].erwartung}</div>` : ""}</div>`;
  loesMD += `## Kapitel ${k.nr}: ${k.titel}\n\n**Einstieg – Erwartungshorizont:** ${d.einstieg || ""}\n\n`;
  [...k.aufgaben, ...k.labor.aufgaben].forEach(a => { loesMD += `- **${a.id}${a.stern ? " ★" : ""}${a.online ? " (online)" : ""}:** ${C8.loesung(a)}\n`; });
  loesMD += `- **Selbsttest:** ${C8.testLoesung(k)}\n`;
  if (k.lehrerversuch && LK.versuche[k.lehrerversuch]) loesMD += `- **Versuch vor Ort – erwartete Ergebnisse:** ${LK.versuche[k.lehrerversuch].erwartung}\n`;
  loesMD += "\n";
});
lb += `</div></body></html>`;

const A = LK.allgemein;
let di = `<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><title>Didaktische Hinweise Chemie-Labor 8</title><style>${LCSS}</style></head><body>${leiste2("👩‍🏫 Didaktische Hinweise – für Lehrkräfte")}<div class="blatt">
<h1>👩‍🏫 Didaktische Hinweise: Chemie-Labor 8 und Arbeitsheft</h1><p>${A.einordnung}</p><h3>Aufbau</h3><ul>${A.aufbau.map(x => `<li>${x}</li>`).join("")}</ul>
<h3>Methoden – und warum</h3><table><tr><th>Methode</th><th>Warum sinnvoll?</th></tr>${A.methoden.map(m => `<tr><td><b>${m.was}</b></td><td>${m.warum}</td></tr>`).join("")}</table><p class="warn"><b>Sicherheit:</b> ${A.sicherheit}</p>`;
let diMD = `# Didaktische Hinweise – Chemie-Labor 8\n\n*Automatisch erzeugt aus \`js/lehrkraft.js\`.*\n\n${A.einordnung}\n\n## Aufbau\n\n${A.aufbau.map(x => "- " + x).join("\n")}\n\n## Methoden\n\n| Methode | Warum sinnvoll? |\n|---|---|\n${A.methoden.map(m => `| ${m.was} | ${m.warum} |`).join("\n")}\n\n**Sicherheit:** ${A.sicherheit}\n\n`;
KAP.forEach(k => {
  const d = LK.kapitel[k.nr] || {}; const v = k.lehrerversuch && LK.versuche[k.lehrerversuch];
  di += `<div class="kap" style="--k:${k.farbe}"><h2>Kapitel ${k.nr}: ${k.titel} (ca. ${k.wochen} Wochen)</h2><p><b>Inhaltlicher Bereich:</b> ${d.bereich} <span class="hinw">(mit Bildungsplan abgleichen)</span></p>
  <h3>Ablauf (Vorschlag)</h3><ol>${d.ablauf.map(x => `<li>${x}</li>`).join("")}</ol><h3>Typische Fehlvorstellungen</h3><ul>${d.fehlvorstellungen.map(x => `<li>${x}</li>`).join("")}</ul>
  <p><b>Differenzierung:</b> ${d.differenzierung}</p><p class="warn"><b>Sicherheit:</b> ${d.sicherheit}</p>${v ? `<p><b>🔬 Versuch vor Ort – Praxistipp:</b> ${v.tipps}</p>` : ""}</div>`;
  diMD += `## Kapitel ${k.nr}: ${k.titel}\n\n**Bereich:** ${d.bereich}\n\n**Ablauf:**\n\n${d.ablauf.map((x, i) => `${i + 1}. ${x}`).join("\n")}\n\n**Typische Fehlvorstellungen:**\n\n${d.fehlvorstellungen.map(x => "- " + x).join("\n")}\n\n**Differenzierung:** ${d.differenzierung}\n\n**Sicherheit:** ${d.sicherheit}\n\n${v ? `**Versuch vor Ort – Praxistipp:** ${v.tipps}\n\n` : ""}`;
});
di += `</div></body></html>`;

fs.writeFileSync(path.join(ROOT, "arbeitsheft", "arbeitsheft.html"), html);
fs.mkdirSync(path.join(ROOT, "arbeitsheft", "kapitel"), { recursive: true });
KAP.forEach(k => fs.writeFileSync(path.join(ROOT, "arbeitsheft", "kapitel", `kapitel-${String(k.nr).padStart(2, "0")}.html`), EINZELN[k.nr]));
fs.writeFileSync(path.join(ROOT, "arbeitsheft", "ARBEITSHEFT.md"), mdAll);
fs.writeFileSync(path.join(ROOT, "lehrkraft", "LOESUNGEN.md"), loesMD);
fs.writeFileSync(path.join(ROOT, "lehrkraft", "loesungsblatt.html"), lb);
fs.writeFileSync(path.join(ROOT, "lehrkraft", "didaktik.html"), di);
fs.writeFileSync(path.join(ROOT, "lehrkraft", "DIDAKTIK.md"), diMD);
const alle = KAP.reduce((s, k) => s + k.aufgaben.length + k.labor.aufgaben.length, 0);
const heft = KAP.reduce((s, k) => s + k.aufgaben.filter(imHeft).length + k.labor.aufgaben.filter(imHeft).length, 0);
const stern = KAP.reduce((s, k) => s + [...k.aufgaben, ...k.labor.aufgaben].filter(a => a.stern && imHeft(a)).length, 0);
console.log(`Fertig: ${KAP.length} Kapitel, ${alle} Aufgaben (davon ${heft} im Heft, ${stern} mit ★). Selbsttest und Wörterbuch nur online.`);
