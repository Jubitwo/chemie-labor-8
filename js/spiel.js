/* Chemie-Labor 8 – Spiel „Labor-Chaos“
   Fragen werden automatisch aus den Kapiteln erzeugt (Selbsttests, Richtig/Falsch, Zuordnungen,
   Elementsymbole, Gefahrensymbole). Neue Aufgaben in js/inhalte-*.js landen also automatisch im Spiel.
   Gespeichert wird nur der Rekord und die Ton-Einstellung im Browser (localStorage). */
(function (g) {
  const KEY = "chemielabor8_spiel";
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const plain = s => String(s).replace(/\{([^{}|]+)(?:\|([^{}]+))?\}/g, "$1");
  const zufall = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const lade = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const sichere = d => { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { } };

  const GHS_NAMEN = { explosiv: "explosiv", entzuendbar: "entzündbar", brandfoerdernd: "brandfördernd", gas: "Gas unter Druck", aetzend: "ätzend", giftig: "giftig (akut)", reizend: "reizend / gesundheitsschädlich", gesundheit: "gesundheitsgefährdend", umwelt: "umweltgefährlich" };

  /* ---------- Fragen aus den Inhalten erzeugen ---------- */
  function frage(kap, text, richtig, falsche, extra) {
    const opt = zufall([richtig, ...zufall([...new Set(falsche.filter(f => f !== richtig))]).slice(0, 3)]);
    return Object.assign({ kap, text, optionen: opt, richtig: opt.indexOf(richtig) }, extra || {});
  }
  function fragenPool(kapitelNr) {
    const pool = [];
    (g.KAPITEL || []).filter(k => kapitelNr.includes(k.nr)).forEach(k => {
      k.test.forEach(t => pool.push(frage(k.nr, plain(t.frage), plain(t.optionen[t.richtig]), t.optionen.map(plain))));
      [...k.aufgaben, ...k.labor.aufgaben].forEach(a => {
        if (a.typ === "mc" && !Array.isArray(a.richtig)) pool.push(frage(k.nr, plain(a.frage), plain(a.optionen[a.richtig]), a.optionen.map(plain)));
        if (a.typ === "wf") a.aussagen.forEach(z => { const o = ["✔ richtig", "✘ falsch"]; pool.push({ kap: k.nr, kontext: "Richtig oder falsch?", text: plain(z[0]), optionen: o, richtig: z[1] ? 0 : 1 }); });
        if (a.typ === "zuordnen") {
          const rechts = [...new Set(a.paare.map(p => plain(p[1])))];
          if (rechts.length < 2) return;
          a.paare.forEach(p => pool.push(frage(k.nr, plain(p[0]), plain(p[1]), rechts, { kontext: plain(a.frage).replace(/\s*(Ordne|Verbinde)[^.?]*[.?]?\s*$/, "") || "Was passt?" })));
        }
      });
      if (k.nr === 1 && g.GHS_BILDER && g.BILD) Object.keys(GHS_NAMEN).forEach(key => pool.push(frage(1, "Was bedeutet dieses Gefahrensymbol?", GHS_NAMEN[key], Object.values(GHS_NAMEN), { bild: g.BILD.url(g.GHS_BILDER[key], 200) })));
      if (k.nr === 7 && g.C8) g.C8.ELEMENTE.filter(e => e.oz <= 20).forEach(e => {
        if (Math.random() < .5) pool.push(frage(7, `Welches Element hat das Symbol <b>${e.sym}</b>?`, e.name, g.C8.ELEMENTE.map(x => x.name)));
        else pool.push(frage(7, `Welches Symbol hat <b>${e.name}</b>?`, e.sym, g.C8.ELEMENTE.map(x => x.sym)));
      });
    });
    return pool.filter(q => q.optionen.length >= 2 && q.richtig >= 0);
  }

  /* ---------- Maskottchen „Kolbi“ (eigene Zeichnung) ---------- */
  const KOLBI = `<svg class="kolbi" viewBox="0 0 200 230" aria-hidden="true">
    <defs><clipPath id="kolbenform"><path d="M78 20 H122 V78 L176 186 Q182 212 156 212 H44 Q18 212 24 186 L78 78 Z"/></clipPath></defs>
    <g class="rauch"><circle cx="70" cy="30" r="22"/><circle cx="100" cy="14" r="26"/><circle cx="132" cy="30" r="22"/><circle cx="100" cy="40" r="20"/></g>
    <g clip-path="url(#kolbenform)"><rect class="fluessig" x="0" y="120" width="200" height="120"/>
      <g class="blasen"><circle cx="70" cy="200" r="6"/><circle cx="110" cy="205" r="4"/><circle cx="135" cy="198" r="7"/><circle cx="90" cy="208" r="3"/></g></g>
    <path d="M78 20 H122 V78 L176 186 Q182 212 156 212 H44 Q18 212 24 186 L78 78 Z" fill="none" stroke="#1d2a3a" stroke-width="6" stroke-linejoin="round"/>
    <rect x="70" y="10" width="60" height="14" rx="6" fill="#fff" stroke="#1d2a3a" stroke-width="5"/>
    <g class="gesicht"><g class="augen"><circle cx="82" cy="150" r="9" fill="#1d2a3a"/><circle cx="118" cy="150" r="9" fill="#1d2a3a"/><circle cx="85" cy="147" r="3" fill="#fff"/><circle cx="121" cy="147" r="3" fill="#fff"/></g>
      <g class="xaugen"><path d="M74 142 l16 16 M90 142 l-16 16 M110 142 l16 16 M126 142 l-16 16" stroke="#1d2a3a" stroke-width="5" stroke-linecap="round"/></g>
      <path class="mund froh" d="M86 172 Q100 186 114 172" fill="none" stroke="#1d2a3a" stroke-width="5" stroke-linecap="round"/>
      <ellipse class="mund oh" cx="100" cy="178" rx="8" ry="10" fill="#1d2a3a"/>
      <circle cx="68" cy="168" r="6" fill="#ff8fa3" opacity=".6"/><circle cx="132" cy="168" r="6" fill="#ff8fa3" opacity=".6"/></g>
  </svg>`;

  /* ---------- Töne (WebAudio, standardmäßig aus) ---------- */
  let ac = null;
  function ton(art, an) {
    if (!an) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime, o = ac.createOscillator(), v = ac.createGain();
      o.connect(v); v.connect(ac.destination);
      if (art === "gut") { o.type = "sine"; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(1040, t + .15); }
      else if (art === "schlecht") { o.type = "sawtooth"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(70, t + .35); }
      else { o.type = "triangle"; o.frequency.setValueAtTime(660, t); o.frequency.setValueAtTime(880, t + .1); o.frequency.setValueAtTime(1320, t + .2); }
      v.gain.setValueAtTime(.15, t); v.gain.exponentialRampToValueAtTime(.001, t + .4);
      o.start(t); o.stop(t + .42);
    } catch (e) { }
  }

  const JUBEL = ["BLUBB!", "ZISCH!", "Genial!", "Volltreffer!", "Nobelpreis-verdächtig!", "Reaktion gelungen!", "Exotherm gut!", "Stark!"];
  const PANNE = ["PUFF!", "KAWUMM!", "Oje, Qualm!", "Rauchzeichen!", "Fast!", "Upps!"];
  const TEMPO = { entspannt: 0, normal: 25, turbo: 12 };

  /* ---------- Spiel ---------- */
  function zeige(app) {
    const d = lade(); const kapitel = g.KAPITEL.slice().sort((a, b) => a.nr - b.nr);
    let wahl = d.kapitel || kapitel.map(k => k.nr), tempo = d.tempo || "normal", tonAn = !!d.ton;

    function startseite() {
      app.innerHTML = `<section class="spiel-start karte">
        <div class="spiel-kopf"><div>${KOLBI}</div><div>
          <span class="marke">Spiel</span><h1>🧪 Labor-Chaos</h1>
          <p>Hilf <b>Kolbi</b>, dem Erlenmeyerkolben! Beantworte Fragen aus allen Chemie-Themen der Klasse 8. Jede richtige Antwort bringt Punkte – bei falschen Antworten gibt es Qualm und Kolbi verliert eine Schutzbrille 🥽.</p>
          <p><b>Dein Rekord:</b> ${d.rekord ? d.rekord + " Punkte" : "noch keiner – leg los!"}</p></div></div>
        <h3>Welche Kapitel?</h3><div class="chips">${kapitel.map(k => `<label class="chip"><input type="checkbox" value="${k.nr}" ${wahl.includes(k.nr) ? "checked" : ""}> ${k.icon} ${k.nr} ${esc(k.titel)}</label>`).join("")}</div>
        <p class="knopfreihe"><button class="knopf klein hell" data-alle="1">alle</button><button class="knopf klein hell" data-alle="0">keins</button></p>
        <h3>Tempo</h3><div class="chips">${Object.keys(TEMPO).map(t => `<label class="chip"><input type="radio" name="tempo" value="${t}" ${t === tempo ? "checked" : ""}> ${t === "entspannt" ? "🐢 entspannt (ohne Zeit)" : t === "normal" ? "🚶 normal (25 s)" : "🚀 Turbo (12 s)"}</label>`).join("")}</div>
        <p class="knopfreihe" style="margin-top:1rem"><button class="knopf gross-knopf" id="los">▶ Spiel starten</button><label class="chip"><input type="checkbox" id="tonAn" ${tonAn ? "checked" : ""}> 🔊 Töne</label></p>
        <details class="spielregeln"><summary>So funktioniert's</summary><ul>
          <li>Du hast <b>3 Schutzbrillen</b> 🥽. Bei jeder falschen Antwort (oder wenn die Zeit abläuft) verlierst du eine.</li>
          <li>Richtige Antworten bringen <b>100 Punkte</b> + Zeitbonus. Mit einer <b>Serie</b> 🔥 bekommst du mehr Punkte.</li>
          <li>Alle 5 richtigen Antworten in Folge findest du eine neue Schutzbrille (höchstens 3).</li>
          <li>Einmal pro Spiel darfst du den <b>50:50-Joker</b> 🧤 benutzen.</li>
          <li>Tastatur: Antworten mit 1, 2, 3, 4 · Weiter mit Leertaste.</li></ul></details></section>`;
      app.querySelectorAll("[data-alle]").forEach(b => b.onclick = () => app.querySelectorAll(".chips input[type=checkbox]").forEach(c => c.checked = b.dataset.alle === "1"));
      app.querySelector("#los").onclick = () => {
        wahl = [...app.querySelectorAll(".chips input[type=checkbox]:checked")].map(c => +c.value);
        tempo = app.querySelector("input[name=tempo]:checked").value; tonAn = app.querySelector("#tonAn").checked;
        if (!wahl.length) { alert("Wähle mindestens ein Kapitel aus."); return; }
        Object.assign(d, { kapitel: wahl, tempo, ton: tonAn }); sichere(d); spielen();
      };
    }

    function spielen() {
      const pool = fragenPool(wahl); let stapel = zufall(pool);
      const s = { punkte: 0, leben: 3, serie: 0, besteSerie: 0, richtig: 0, gestellt: 0, joker: true, fehler: {}, stufe: 1 };
      let q = null, timer = null, rest = 0, beantwortet = false;
      app.innerHTML = `<section class="spiel">
        <div class="spiel-leiste"><span id="sLeben"></span><span>⭐ <b id="sPunkte">0</b></span><span>🔥 <b id="sSerie">0</b></span><span>Stufe <b id="sStufe">1</b></span>
          <button class="knopf klein hell" id="sJoker" title="50:50-Joker">🧤 50:50</button><button class="knopf klein hell" id="sEnde" title="Spiel beenden">✖</button></div>
        <div class="spiel-feld"><div class="kolbi-box" id="kolbiBox">${KOLBI}<div class="ruf" id="ruf"></div></div>
          <div class="spiel-frage karte"><div class="zeitbalken"><span id="zeit"></span></div><p class="kontext" id="qKontext"></p><div id="qBild"></div><h2 id="qText"></h2>
          <div class="antworten" id="antworten"></div><div id="qInfo" class="qinfo"></div></div></div></section>`;
      const $ = id => app.querySelector("#" + id), kb = $("kolbiBox");
      const anzeige = () => {
        $("sLeben").innerHTML = "🥽".repeat(s.leben) + '<span class="weg">🥽</span>'.repeat(3 - s.leben);
        $("sPunkte").textContent = s.punkte; $("sSerie").textContent = s.serie; $("sStufe").textContent = s.stufe;
        $("sJoker").disabled = !s.joker || beantwortet;
        kb.style.setProperty("--fuell", Math.min(1, s.serie / 10));
        kb.style.setProperty("--farbe", ["#4cc9f0", "#43aa8b", "#f9c74f", "#f3722c", "#c77dff"][(s.stufe - 1) % 5]);
      };
      const ruf = (txt, art) => { const r = $("ruf"); r.textContent = txt; r.className = "ruf " + art; void r.offsetWidth; r.classList.add("an"); };
      function naechste() {
        clearInterval(timer); beantwortet = false; kb.className = "kolbi-box";
        if (!stapel.length) stapel = zufall(pool);
        q = stapel.pop(); s.gestellt++;
        const k = g.KAPITEL.find(x => x.nr === q.kap);
        $("qKontext").innerHTML = `<span class="kapmarke" style="background:${k.farbe}">${k.icon} Kapitel ${k.nr}</span> ${q.kontext ? esc(q.kontext) : ""}`;
        $("qBild").innerHTML = q.bild ? `<img class="ghs-gross" src="${q.bild}" alt="Gefahrensymbol" width="110" height="110">` : "";
        $("qText").innerHTML = q.text; $("qInfo").innerHTML = "";
        $("antworten").innerHTML = q.optionen.map((o, i) => `<button class="antwort-knopf" data-i="${i}"><span class="taste">${i + 1}</span>${esc(o)}</button>`).join("");
        $("antworten").querySelectorAll("button").forEach(b => b.onclick = () => antworten(+b.dataset.i));
        const sek = TEMPO[tempo] ? Math.max(6, TEMPO[tempo] - (s.stufe - 1)) : 0; rest = sek;
        $("zeit").parentNode.style.visibility = sek ? "visible" : "hidden";
        $("zeit").style.width = "100%";
        if (sek) timer = setInterval(() => { rest -= .1; $("zeit").style.width = Math.max(0, rest / sek * 100) + "%"; $("zeit").classList.toggle("knapp", rest < 4); if (rest <= 0) antworten(-1); }, 100);
        anzeige();
      }
      function antworten(i) {
        if (beantwortet) return; beantwortet = true; clearInterval(timer);
        const knoepfe = [...$("antworten").querySelectorAll("button")];
        knoepfe.forEach(b => b.disabled = true); knoepfe[q.richtig].classList.add("richtig");
        if (i === q.richtig) {
          s.serie++; s.richtig++; s.besteSerie = Math.max(s.besteSerie, s.serie);
          const bonus = TEMPO[tempo] ? Math.round(rest * 4) : 0, mult = 1 + Math.floor(s.serie / 3) * .5;
          const p = Math.round((100 + bonus) * mult); s.punkte += p;
          kb.className = "kolbi-box froh"; ruf(JUBEL[Math.floor(Math.random() * JUBEL.length)] + ` +${p}`, "gut"); ton("gut", tonAn);
          if (s.serie % 5 === 0) { s.stufe++; if (s.leben < 3) { s.leben++; $("qInfo").innerHTML = "🥽 Schutzbrille gefunden! +1 Leben"; } else $("qInfo").innerHTML = "⬆️ Neue Stufe!"; ton("bonus", tonAn); }
          anzeige(); setTimeout(() => { if (beantwortet) naechste(); }, 1100);
        } else {
          if (i >= 0) knoepfe[i].classList.add("falsch");
          s.serie = 0; s.leben--; s.fehler[q.kap] = (s.fehler[q.kap] || 0) + 1;
          kb.className = "kolbi-box panne"; ruf(i < 0 ? "Zeit um! PUFF!" : PANNE[Math.floor(Math.random() * PANNE.length)], "schlecht"); ton("schlecht", tonAn);
          $("qInfo").innerHTML = `Richtig ist: <b>${esc(q.optionen[q.richtig])}</b> · <a href="#/kapitel/${q.kap}">Kapitel ${q.kap} ansehen</a><br><button class="knopf" id="weiter">Weiter ▶</button>`;
          anzeige();
          $("weiter").onclick = () => s.leben > 0 ? naechste() : ende();
          $("weiter").focus();
        }
      }
      function ende() {
        clearInterval(timer); document.removeEventListener("keydown", tasten);
        const neuerRekord = s.punkte > (d.rekord || 0); if (neuerRekord) { d.rekord = s.punkte; sichere(d); ton("bonus", tonAn); }
        const schwach = Object.entries(s.fehler).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([nr]) => g.KAPITEL.find(k => k.nr === +nr));
        app.innerHTML = `<section class="karte spiel-ende"><div class="kolbi-box ${s.richtig >= 10 ? "froh" : ""}">${KOLBI}</div>
          <h1>${neuerRekord ? "🏆 Neuer Rekord!" : "Spiel vorbei!"}</h1>
          <p class="gross-zahl">⭐ ${s.punkte} Punkte</p>
          <p>✔ ${s.richtig} richtig von ${s.gestellt} Fragen · 🔥 längste Serie: ${s.besteSerie} · Rekord: ${d.rekord || s.punkte}</p>
          ${schwach.length ? `<p><b>Tipp:</b> Schau dir noch einmal an: ${schwach.map(k => `<a href="#/kapitel/${k.nr}">${k.icon} Kapitel ${k.nr} ${esc(k.titel)}</a>`).join(" · ")}</p>` : "<p>Keine Fehler – du bist ein Chemie-Profi! 🎓</p>"}
          <p class="knopfreihe"><button class="knopf" id="nochmal">🔁 Nochmal</button><button class="knopf hell" id="menue">⚙️ Einstellungen</button></p></section>`;
        app.querySelector("#nochmal").onclick = spielen; app.querySelector("#menue").onclick = startseite;
      }
      function tasten(e) {
        if (!document.body.contains($("antworten") || document.createElement("i"))) { document.removeEventListener("keydown", tasten); return; }
        if (/^[1-4]$/.test(e.key) && !beantwortet) { const b = $("antworten").querySelectorAll("button")[+e.key - 1]; if (b) b.click(); }
        if ((e.key === " " || e.key === "Enter") && beantwortet && $("weiter")) { e.preventDefault(); $("weiter").click(); }
      }
      document.addEventListener("keydown", tasten);
      window.addEventListener("hashchange", () => { clearInterval(timer); document.removeEventListener("keydown", tasten); }, { once: true });
      $("sJoker").onclick = () => {
        if (!s.joker || beantwortet || q.optionen.length < 3) return; s.joker = false;
        const falsch = zufall([...$("antworten").querySelectorAll("button")].filter(b => +b.dataset.i !== q.richtig));
        falsch.slice(0, Math.max(1, falsch.length - 1)).forEach(b => { b.disabled = true; b.classList.add("weg"); }); anzeige();
      };
      $("sEnde").onclick = () => { if (confirm("Spiel beenden?")) ende(); };
      naechste();
    }
    startseite();
  }
  g.SPIEL = { zeige, fragenPool };
})(window);
