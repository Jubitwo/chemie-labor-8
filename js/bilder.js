/* Chemie-Labor 8 – Bilder von Wikimedia Commons (mit Lizenzangabe)
   Die Bilder werden direkt von Wikimedia geladen (Internet nötig).
   Ein Eintrag hier + Schlüssel in js/inhalte-*.js (bild: "schluessel") genügt.
   heft: false  -> Bild nur auf der Lernseite, nicht im gedruckten Arbeitsheft.
   Geprüft am 10.12.2026 über die Wikimedia-Commons-Schnittstelle (Datei vorhanden, Lizenz, Urheber). */
(function (g) {
  const B = {
    gasbrenner: { datei: "Bunsen burner flame types.jpg", alt: "Vier Flammen eines Gasbrenners: links gelb, rechts blau",
      text: "Gasbrenner-Flammen: Bei 1 ist die Luftzufuhr zu (gelbe, leuchtende Flamme). Bei 4 ist sie ganz offen (blaue, rauschende Flamme).",
      autor: "Arthur Jan Fijałkowski", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    halit: { datei: "Halite crystal.jpg", alt: "Durchsichtiger Kochsalz-Kristall", heft: false,
      text: "Ein Kochsalz-Kristall (Mineral Halit). Salze bilden Kristalle mit geraden Kanten.",
      autor: "Aram Dulyan", lizenz: "gemeinfrei (Public Domain)", lizenzUrl: "" },
    teilchenmodell: { datei: "Teilchenmodell - Aggregatzustände.svg", alt: "Teilchenmodell: fest, flüssig und gasförmig im Becherglas",
      text: "Die drei Aggregatzustände im Teilchenmodell. Die Pfeile zeigen die Zustandsänderungen.",
      autor: "A. Spielhoff", lizenz: "CC BY 4.0", lizenzUrl: "https://creativecommons.org/licenses/by/4.0/" },
    raureif: { datei: "Dülmen, Hausdülmen, eisbedeckte Pflanze -- 2021 -- 5015.jpg", alt: "Pflanze mit Raureif im Winter", heft: false,
      text: "Raureif: Wasserdampf aus der Luft wird an kalten Pflanzen direkt zu Eis (Resublimieren).",
      autor: "Dietmar Rabich", lizenz: "CC BY-SA 4.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    trockeneis: { datei: "Dry Ice Sublimation 1.jpg", alt: "Trockeneis in einer Schale mit weißem Nebel", heft: false,
      text: "Trockeneis (festes Kohlenstoffdioxid) wird direkt gasförmig (Sublimieren). Der weiße Nebel sind winzige Wassertröpfchen aus der kalten Luft.",
      autor: "Christopher from Salem, OR, USA", lizenz: "CC BY-SA 2.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/2.0/" },
    saline: { datei: "Salinas del Carmen 01.jpg", alt: "Salzbecken am Meer mit weißen Salzhaufen",
      text: "Salzgewinnung am Meer (Fuerteventura): In flachen Becken verdunstet das Wasser, das Salz bleibt liegen.",
      autor: "H. Zell", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    chromatografie: { datei: "BlackInkChromatography.jpg", alt: "Filterpapier im Wasserglas, schwarze Tinte trennt sich in Farben",
      text: "Chromatografie: Schwarze Tinte trennt sich auf dem Papier in mehrere Farben.",
      autor: "Oscar", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    karamell: { datei: "Caramel-2.jpg", alt: "Brauner Karamell auf einem Teller",
      text: "Karamell: ein neuer Stoff mit neuen Eigenschaften.",
      autor: "Rainer Zenz", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    rost: { datei: "Rust screw.jpg", alt: "Stark verrostete Schraube", heft: false,
      text: "Rost ist ein neuer Stoff. Er entsteht langsam aus Eisen, Sauerstoff und Wasser.",
      autor: "Paulnasca", lizenz: "CC BY 2.0", lizenzUrl: "https://creativecommons.org/licenses/by/2.0/" },
    lavoisier: { datei: "Lavoisier's balance for weighing.jpg", alt: "Historische Zeichnung einer Waage von Lavoisier", heft: false,
      text: "Mit solchen Waagen wog Lavoisier die Stoffe vor und nach einer Reaktion.",
      autor: "Marie Anne Paulze Lavoisier", lizenz: "gemeinfrei (Public Domain)", lizenzUrl: "" },
    magnesium: { datei: "Magnesium ribbon burning.jpg", alt: "Brennendes Magnesiumband mit grellweißem Licht", heft: false,
      text: "Magnesium verbrennt mit grellem, weißem Licht. Es entsteht weißes Magnesiumoxid.",
      autor: "Capt. John Yossarian", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    dreieck: { datei: "Verbrennungsdreieck.svg", alt: "Verbrennungsdreieck mit Sauerstoff, Wärme und brennbarem Stoff",
      text: "Das Verbrennungsdreieck: Fehlt eine Seite, geht das Feuer aus.",
      autor: "Stefan-Xp", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    fettbrand: { datei: "TDFw 135a.jpg", alt: "Riesige Stichflamme bei einer Vorführung der Feuerwehr", heft: false,
      text: "Vorführung der Feuerwehr: So gefährlich ist Wasser auf brennendem Fett (Fettexplosion).",
      autor: "Der Sascha", lizenz: "CC BY-SA 3.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/3.0/" },
    rutherford: { datei: "Rutherford gold foil experiment results.svg", alt: "Zeichnung: Teilchen fliegen fast alle durch Atome, eines prallt am Kern ab",
      text: "Oben: So hatte man es erwartet. Unten: Das Ergebnis – fast alle Teilchen fliegen durch, nur wenige prallen am winzigen Kern ab.",
      autor: "Fastfission", lizenz: "gemeinfrei (Public Domain)", lizenzUrl: "" },
    natrium: { datei: "Electron shell 011 Sodium - no label.svg", alt: "Schalenmodell von Natrium mit 2, 8 und 1 Elektron",
      text: "Schalenmodell von Natrium (Na): 2 – 8 – 1.",
      autor: "Pumbaa (nach Greg Robson)", lizenz: "CC BY-SA 2.0 UK", lizenzUrl: "https://creativecommons.org/licenses/by-sa/2.0/uk/" },
    nacl: { datei: "Sodium-chloride-3D-ionic.png", alt: "Ionengitter: grüne und violette Kugeln abwechselnd",
      text: "Ionengitter von Kochsalz: Grün = Chlorid-Ionen Cl⁻, Violett = Natrium-Ionen Na⁺.",
      autor: "Benjah-bmm27", lizenz: "gemeinfrei (Public Domain)", lizenzUrl: "" },
    rotkohl: { datei: "The same light, different pH.jpg", alt: "Sieben Flaschen mit Rotkohlsaft von rot über violett und blau bis gelb",
      text: "Rotkohlsaft bei verschiedenen pH-Werten: von rot (sauer) über violett (neutral) bis grün und gelb (stark alkalisch).",
      autor: "J6vier", lizenz: "CC BY-SA 4.0", lizenzUrl: "https://creativecommons.org/licenses/by-sa/4.0/" },
    universal: { datei: "Universal indicator paper.jpg", alt: "Rolle Universalindikator-Papier mit Farbskala", heft: false,
      text: "Universalindikator-Papier mit Farbskala zum Ablesen des pH-Werts.",
      autor: "Bordercolliez", lizenz: "CC0 (gemeinfrei)", lizenzUrl: "https://creativecommons.org/publicdomain/zero/1.0/" }
  };
  // GHS-Gefahrenpiktogramme (Vereinte Nationen, UNECE) – amtliche Werke, gemeinfrei
  const GHS = { explosiv: "GHS-pictogram-explos.svg", entzuendbar: "GHS-pictogram-flamme.svg", brandfoerdernd: "GHS-pictogram-rondflam.svg",
    gas: "GHS-pictogram-bottle.svg", aetzend: "GHS-pictogram-acid.svg", giftig: "GHS-pictogram-skull.svg",
    reizend: "GHS-pictogram-exclam.svg", gesundheit: "GHS-pictogram-silhouette.svg", umwelt: "GHS-pictogram-pollu.svg" };

  function url(datei, breite) { return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(datei) + (breite ? "?width=" + breite : ""); }
  function seite(datei) { return "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(datei.replace(/ /g, "_")); }
  function nachweis(b) { return `Bild: ${b.autor} · ${b.lizenz} · Wikimedia Commons`; }
  g.BILDER = B; g.GHS_BILDER = GHS;
  g.BILD = { url, seite, nachweis };
})(typeof window !== "undefined" ? window : globalThis);
