/* Chemie-Labor 8 – Bereich für Lehrkräfte: didaktische Hinweise je Kapitel
   Der Bereich wird auf der Seite mit einem Code geöffnet (#/lehrkraft).
   ACHTUNG: Das ist nur ein Sichtschutz, kein echter Passwortschutz! Das Repository ist öffentlich.
   Code ändern: Wert von "code" unten anpassen. */
window.LEHRKRAFT = {
  code: "chemie8",

  allgemein: {
    einordnung: "Bildungsplan 2016 Baden-Württemberg, Sekundarstufe I, Chemie Klassen 7/8/9. An der Werkrealschule wird auf Niveau G unterrichtet (laut Beispielcurriculum des Landesinstituts 3 Kontingentstunden für die Klassen 7–9). Das Material deckt große Teile dieses Doppeljahrgangs ab. Die Kapitel 7 und 8 (Atombau, Bindung) sind für eine W8 anspruchsvoll: Bitte mit dem Bildungsplan und dem Schulcurriculum abgleichen und ggf. in Klasse 9 verschieben oder nur die Basisaufgaben bearbeiten.",
    aufbau: [
      "Jedes Kapitel hat immer denselben Ablauf: Lernziele → Einstieg mit Vermutung → Lerntext → Merke → Beispiel (Schritt für Schritt) → virtuelles Labor → Aufgaben → Selbsttest → „Das kann ich“ → Rückblick auf die Vermutung. Die feste Struktur entlastet leseschwache Schülerinnen und Schüler.",
      "Aufgaben ohne Stern sind Basisaufgaben (Pflicht). Aufgaben mit ★ sind Zusatzaufgaben für schnelle Lernende (eher M-Niveau).",
      "Auf der Lernseite gibt es zu fast jeder Aufgabe einen Knopf „💡 Tipp“ (gestufte Hilfe), eine Vorlesefunktion und Klick-Erklärungen für Fachwörter.",
      "Das gedruckte Arbeitsheft ist bewusst kurz (ca. 23 Seiten): Pro Kapitel eine Doppelseite mit Einstieg, „Das Wichtigste“ (Merke), 4 Basisaufgaben + 1 ★-Aufgabe, „Das kann ich“ und Rückblick. Dazu die drei Versuchsprotokolle und ein Anhang (Periodensystem, Gefahrenpiktogramme, pH-Skala). Lerntext, Beispiel, Labor-Aufgaben, Selbsttest und Wörterbuch stehen auf der Lernseite. Jedes Kapitel gibt es auch einzeln als PDF (Seite „Arbeitsheft“).",
      "Spiel „Labor-Chaos“ (Menü „🎮 Spiel“): Quiz-Spiel zum Wiederholen. Die rund 170 Fragen entstehen automatisch aus den Kapiteln (Selbsttests, Richtig/Falsch, Zuordnungen, Elementsymbole, Gefahrensymbole). Kapitel und Tempo sind wählbar (auch ohne Zeitdruck). Am Ende empfiehlt das Spiel die Kapitel mit den meisten Fehlern. Gut geeignet als Wiederholung vor Tests oder für schnelle Schüler.",
      "Aufgaben mit „nur online“ stehen nicht im Heft. Sie eignen sich als Übung, Hausaufgabe oder für schnelle Schüler.",
      "Die Antworten der Schüler werden nur im Browser des jeweiligen Geräts gespeichert (kein Konto, keine Übertragung). Auf geteilten iPads sehen andere Schüler die Einträge – ggf. Gastmodus nutzen oder Browserdaten löschen."
    ],
    methoden: [
      { was: "Vermutung zuerst (Einstieg)", warum: "Schüler legen sich fest, bevor sie lesen. Das weckt Neugier und macht Vorwissen und Fehlvorstellungen sichtbar. Am Ende des Kapitels wird die Vermutung überprüft (Rückblick)." },
      { was: "Beispielaufgabe Schritt für Schritt", warum: "Lösungsbeispiele (worked examples) entlasten das Arbeitsgedächtnis. Erst danach folgen ähnliche Aufgaben." },
      { was: "Virtuelles Labor in Partnerarbeit", warum: "Zu zweit am Tablet wird mehr gesprochen und begründet. Die Labore ersetzen echte Versuche nicht, sie bereiten sie vor oder ergänzen sie, wo ein Versuch zu gefährlich oder aufwendig ist." },
      { was: "Selbsttest mit sofortiger Rückmeldung", warum: "Schüler sehen selbst, was sie schon können. Bei weniger als 4 von 5 Punkten führt die Seite zurück zum Merke-Kasten." },
      { was: "„Das kann ich“ mit Smileys", warum: "Selbsteinschätzung zu den Lernzielen. Gut geeignet für ein kurzes Lehrkraft-Gespräch oder für die Planung von Wiederholung." }
    ],
    sicherheit: "Vor dem ersten Experimentieren: Sicherheitsbelehrung durchführen und dokumentieren. Für jeden Versuch eine Gefährdungsbeurteilung nach den Vorgaben der RiSU (Richtlinie zur Sicherheit im Unterricht) erstellen. Die Hinweise auf dieser Seite ersetzen die Gefährdungsbeurteilung nicht."
  },

  kapitel: {
    1: {
      bereich: "Arbeitsweisen: Sicherheit, Laborgeräte, Versuchsprotokoll",
      einstieg: "Erwartet: z. B. Feuer/Verbrennung, ätzende oder giftige Stoffe, Glasbruch, heiße Geräte, Spritzer in die Augen.",
      ablauf: ["Einstieg: Bilder von Gefahren im Chemieraum oder Rundgang durch den Fachraum (Notaus, Augendusche, Feuerlöscher, Löschdecke zeigen).", "Regeln erarbeiten, Sicherheitsbelehrung durchführen und unterschreiben lassen.", "Gefahrensymbole: Putzmittel-Verpackungen (leer!) von zu Hause mitbringen lassen und Symbole suchen.", "Gasbrenner: Lehrerdemonstration, danach Schüler einzeln unter Aufsicht.", "Versuchsprotokoll an einem einfachen Versuch üben."],
      fehlvorstellungen: ["„Riechen ist ungefährlich.“ → Zufächeln immer üben.", "Gelbe Flamme ist heißer, weil sie größer ist. → Die blaue, rauschende Flamme ist heißer.", "Beobachtung und Erklärung werden vermischt. → Beim Protokoll konsequent trennen lassen."],
      differenzierung: "Basis: 1.1–1.5. Zusatz: ★ 1.6. Hilfe: Bildkarten der Gefahrensymbole am Tisch.",
      sicherheit: "Gasbrenner nur nach Belehrung. Lange Haare, Schals, weite Ärmel sichern. Schutzbrillen in ausreichender Zahl bereithalten."
    },
    2: {
      bereich: "Stoffe und ihre Eigenschaften",
      einstieg: "Erwartet: z. B. erhitzen (Zucker karamellisiert, Salz nicht), in Wasser lösen und Strom testen, Kristallform unter der Lupe vergleichen. Probieren ist ausgeschlossen.",
      ablauf: ["Einstieg mit zwei echten Schälchen (Zucker, Salz) – Ideen sammeln.", "Stoff/Gegenstand: Gegenstände aus der Federmappe sortieren.", "Stoffeigenschaften mit einfachen Tests (Lupe, Magnet, Stromkreis mit Lämpchen, Löslichkeit).", "Labor „Stoff-Detektiv“ in Partnerarbeit.", "Dichte: Beispiel gemeinsam rechnen, Schwimmt-sinkt-Versuch mit Holz, Öl, Eisennagel."],
      fehlvorstellungen: ["„Schwere Dinge gehen unter.“ → Entscheidend ist die Dichte, nicht die Masse (großer Baumstamm schwimmt).", "„Alle Metalle sind magnetisch.“ → Nur Eisen, Nickel, Cobalt.", "Salz leitet Strom immer. → Nur gelöst oder geschmolzen."],
      differenzierung: "Basis: 2.1–2.5. Zusatz: ★ 2.6. Hilfe: Formeldreieck für die Dichte an die Tafel.",
      sicherheit: "Beim Erhitzen von Zucker: Schutzbrille, Reagenzglas schräg und von Personen weg halten."
    },
    3: {
      bereich: "Stoffe und ihre Teilchen (Teilchenmodell, Aggregatzustände)",
      einstieg: "Erwartet: Der Duft „wandert“/verteilt sich von selbst. Fachlich: Die Duftteilchen bewegen sich ständig und verteilen sich zwischen den Luftteilchen (Diffusion).",
      ablauf: ["Einstieg: Parfüm oder Duftöl vorne öffnen, Schüler melden sich, wenn sie es riechen.", "Drei Regeln des Teilchenmodells; Modell bewusst als Modell thematisieren.", "Aggregatzustände mit Schülern als „Teilchen“ im Raum nachspielen (eng stehen – sich bewegen – frei laufen).", "Labor „Teilchen-Simulator“.", "Zustandsänderungen und Alltagsbeispiele (Pfütze, Spiegel)."],
      fehlvorstellungen: ["„Zwischen den Teilchen ist Luft.“ → Leerer Raum.", "„Die Teilchen schmelzen / werden beim Erwärmen größer.“ → Die Teilchen bleiben gleich, nur Bewegung und Abstand ändern sich.", "„Beim Verdunsten verschwindet das Wasser.“ → Es wird gasförmig und ist in der Luft."],
      differenzierung: "Basis: 3.1–3.5. Zusatz: ★ 3.6. Hilfe: Zeichenvorlage mit drei leeren Kästen.",
      sicherheit: "Kein Trockeneis von Schülern anfassen lassen (Kälteverbrennungen, nicht in geschlossene Gefäße füllen)."
    },
    4: {
      bereich: "Stoffe und ihre Eigenschaften (Reinstoffe, Gemische, Trennverfahren)",
      einstieg: "Erwartet: Das Wasser ist verdunstet, das Salz bleibt zurück. Sonne liefert Wärme, die Teilchen werden schneller, das Wasser verdunstet schneller.",
      ablauf: ["Einstieg mit dem Saline-Foto.", "Reinstoff/Gemisch, dann Gemischarten (Alltagsgegenstände mitbringen: Milch, Müsli, Saft, Sprudel).", "Trennverfahren: Stationen (Sieben, Magnet, Filtrieren, Eindampfen als Lehrerdemo).", "Labor „Trenn-Werkstatt“.", "Versuch vor Ort: Chromatografie (Schülerversuch, ca. 20 Minuten).", "Sand-Salz-Trennung als Anwendung."],
      fehlvorstellungen: ["„Beim Lösen verschwindet der Zucker.“ → Er verteilt sich in kleinsten Teilchen, die Masse bleibt.", "„Filtrieren trennt alles.“ → Gelöste Stoffe gehen durch den Filter (Aufgabe 4.6).", "Milch wird oft für eine Lösung gehalten. → Emulsion."],
      differenzierung: "Basis: 4.1–4.5. Zusatz: ★ 4.6 und online ★ 4.L1. Hilfe: Tabelle der Trennverfahren als Kärtchen zum Zuordnen.",
      sicherheit: "Eindampfen nur mit Schutzbrille; Salzlösung spritzt gegen Ende."
    },
    5: {
      bereich: "Chemische Reaktion (Kennzeichen, Energie, Masse)",
      einstieg: "Erwartet: Nein, es ist ein neuer Stoff – andere Farbe, anderer Geruch, anderer Geschmack, wird nicht wieder zu Zucker. (Hinweis: Viele Schüler halten Karamell für „geschmolzenen Zucker“ – das gezielt aufgreifen.)",
      ablauf: ["Einstieg mit dem Karamell-Foto oder direkt mit dem Versuch vor Ort.", "Physikalischer Vorgang vs. chemische Reaktion an Alltagsbeispielen sortieren.", "Versuch vor Ort: Karamell (Lehrerversuch oder Schüler unter Aufsicht).", "Labor „Karamell-Küche“, dann Kennzeichen und Wortgleichung.", "Exotherm/endotherm, Aktivierungsenergie (Streichholz).", "Erhaltung der Masse: Beispiel Eisen + Schwefel, ggf. Demo mit Teelicht auf der Waage (offen) im Vergleich."],
      fehlvorstellungen: ["„Schmelzen ist eine Reaktion.“ → Nur Zustandsänderung.", "„Beim Verbrennen verschwindet Masse.“ → Gase entweichen (Aufgabe 5.6).", "Der Pfeil wird wie ein Gleichheitszeichen gelesen. → „reagiert zu“."],
      differenzierung: "Basis: 5.1–5.4. Zusatz: ★ 5.5, ★ 5.6. Hilfe: Satzanfänge für die Begründung („Es entsteht ein neuer Stoff, weil …“).",
      sicherheit: "Heißer Zucker (über 180 °C) verursacht schwere Verbrennungen. Im Chemieraum wird nicht gegessen. Soll probiert werden, muss der Versuch in der Schulküche mit Küchengeräten stattfinden."
    },
    6: {
      bereich: "Chemische Reaktion (Verbrennung, Oxidation, Brandschutz)",
      einstieg: "Erwartet: Die Kerze braucht Luft bzw. Sauerstoff. Fachlich genauer: Die Flamme erlischt, wenn der Sauerstoffanteil zu klein geworden ist – nicht erst, wenn gar kein Sauerstoff mehr da ist.",
      ablauf: ["Einstieg als Demo: Teelicht unter zwei unterschiedlich großen Gläsern, Zeit messen.", "Zusammensetzung der Luft (Balken), Verbrennung als Oxidation, Beispiel Magnesium (Lehrerdemo, nicht direkt in die Flamme schauen).", "Nachweise: Glimmspanprobe, Kalkwasserprobe (Lehrerdemo).", "Verbrennungsdreieck, Löschen; Labor „Feuer-Labor“.", "Brandschutz an der Schule: Fluchtweg, Feuerlöscher, Löschdecke."],
      fehlvorstellungen: ["„Die Kerze verbraucht den gesamten Sauerstoff.“ → Es bleibt Sauerstoff übrig.", "„Feuer ist ein Stoff.“ → Feuer/Flamme ist ein Vorgang (leuchtende, heiße Gase).", "„Wasser löscht jedes Feuer.“ → Fettbrand!"],
      differenzierung: "Basis: 6.1–6.5. Zusatz: ★ 6.6. Hilfe: Verbrennungsdreieck als Bild zum Beschriften.",
      sicherheit: "Magnesium: Schutzbrille, nicht in die Flamme schauen (sehr helles Licht). Keine Fettbrand-Demo im Klassenraum – das Foto bzw. ein Video der Feuerwehr nutzen."
    },
    7: {
      bereich: "Stoffe und ihre Teilchen (Atombau, Periodensystem)",
      einstieg: "Erwartet: z. B. durch Experimente, Mikroskope, Beschießen mit Teilchen. Darauf aufbauend: Rutherfords Streuversuch.",
      ablauf: ["Einstieg mit Größenvergleich (Apfel/Erde).", "Elemente und Symbole: Memory oder Elementsymbol-Bingo.", "Rutherford: Streuversuch als Modellversuch nachspielen (Murmeln auf wenige verdeckte Hindernisse rollen).", "Kern-Hülle-Modell, Ordnungszahl/Massenzahl; Labor „Atom-Baukasten“.", "Schalenmodell zeichnen (Elemente 1–20), Periodensystem lesen."],
      fehlvorstellungen: ["„Elektronen kreisen auf festen Bahnen wie Planeten.“ → Das Schalenmodell ist ein vereinfachtes Modell.", "„Die Atome eines Stoffes haben seine Farbe.“ → Einzelne Atome haben keine Farbe.", "Ordnungszahl und Massenzahl werden verwechselt."],
      differenzierung: "Basis: 7.1–7.6. Zusatz: ★ 7.7, online ★ 7.L2. Hilfe: Schalen-Schablone (Kreise vorgedruckt).",
      sicherheit: "Keine besonderen Gefahren."
    },
    8: {
      bereich: "Stoffe und ihre Teilchen (Ionen, Moleküle, Metallbindung)",
      einstieg: "Erwartet: z. B. die Atome „verbinden sich“, „tauschen etwas aus“. Fachlich: Natrium gibt ein Elektron an Chlor ab, es entstehen Ionen, die sich anziehen.",
      ablauf: ["Einstieg: Kochsalz zeigen; Natrium und Chlor nur als Foto/Video (keine Durchführung!).", "Edelgasregel am Schalenmodell.", "Ionenbindung mit Elektronen als Plättchen am Tisch legen.", "Elektronenpaarbindung (H₂, H₂O) mit Molekülbaukasten.", "Metallbindung, Labor „Bindungs-Werkstatt“, Vergleichstabelle."],
      fehlvorstellungen: ["„Atome wollen …“ – vermenschlichende Sprache ist eine Lernhilfe, sollte aber als Bild benannt werden.", "„Ein Na⁺-Ion hat ein Elektron mehr.“ → Es hat eins weniger (Aufgabe 8.5).", "„Salzkristalle bestehen aus NaCl-Molekülen.“ → Ionengitter."],
      differenzierung: "Anspruchsvolles Kapitel für G-Niveau. Basis: 8.1–8.3, 8.5. Zusatz: ★ 8.4, ★ 8.6. Ggf. nur Ionenbindung behandeln und den Rest in Klasse 9.",
      sicherheit: "Die Reaktion von Natrium mit Chlor wird nicht durchgeführt."
    },
    9: {
      bereich: "Chemische Reaktion / Stoffe (Säuren, Laugen, Neutralisation)",
      einstieg: "Erwartet: rot, weil Essig sauer ist wie Zitronensaft.",
      ablauf: ["Einstieg: Rotkohlsaft-Demo (Zitronensaft, Waschpulver).", "Sauer – neutral – alkalisch, pH-Skala, Universalindikator.", "Versuch vor Ort: Rotkohlsaft als Indikator (Schülerversuch).", "Säuren und Laugen im Alltag, Gefahren (Etiketten von Abflussreiniger zeigen, Gefahrensymbol ätzend wiederholen).", "Neutralisation: Labor „pH-Labor“, Anwendung Sodbrennen."],
      fehlvorstellungen: ["„Nur Säuren sind gefährlich, Laugen nicht.“ → Laugen sind für die Augen besonders gefährlich.", "„pH 7 heißt: Es ist Wasser.“ → pH 7 heißt neutral.", "„Je höher der pH, desto saurer.“ → umgekehrt."],
      differenzierung: "Basis: 9.1–9.6. Zusatz: ★ 9.7. Hilfe: farbige pH-Skala am Platz.",
      sicherheit: "Keine Abfluss- oder Backofenreiniger von Schülern verwenden lassen. Schutzbrille. Rotkohlsaft vorher herstellen (Rotkohl klein schneiden, mit heißem Wasser übergießen, abfiltrieren)."
    }
  },

  versuche: {
    chromatografie: {
      erwartung: "Das Wasser steigt im Papier nach oben. Schwarze Farbe trennt sich meist in mehrere Farben (oft blau, violett, gelb oder rot). Verschiedene Stifte ergeben unterschiedliche Muster. Auswertung: Schwarze Filzstiftfarbe ist ein Gemisch aus mehreren Farbstoffen. Genutzt wird, dass die Farbstoffe unterschiedlich gut am Papier haften und sich unterschiedlich gut im Wasser lösen.",
      tipps: "Stifte vorher testen – nicht jeder schwarze Stift trennt sich gut. Wasserlösliche Fineliner funktionieren meist. Der Farbpunkt darf nicht ins Wasser tauchen."
    },
    karamell: {
      erwartung: "Zucker schmilzt (bei etwa 185 °C) und wird klar, dann goldgelb, braun; Karamellgeruch. Nach dem Abkühlen bleibt er braun, hart und glasig, schmeckt anders, wird nicht wieder weiß. Bei starkem Erhitzen wird er schwarz (Zuckerkohle). Auswertung: neuer Stoff (Stoffumwandlung) und ständige Wärmezufuhr nötig (Energieumwandlung, endotherm). Wortgleichung: Zucker → Karamell + Wasser.",
      tipps: "Kleine Menge verwenden. Den heißen Karamell gießt nur die Lehrkraft. Für Verbrennungen kaltes Wasser bereithalten."
    },
    rotkohl: {
      erwartung: "Zitronensaft und Essig: rot (sauer). Leitungswasser: violett bis blauviolett (etwa neutral). Mineralwasser mit Kohlensäure: rötlich-violett (leicht sauer). Natron-Lösung: blau (leicht alkalisch). Seifenlauge: blaugrün bis grün (alkalisch). Bonus: Essig in Natron-Lösung schäumt (Kohlenstoffdioxid), die Farbe wechselt Richtung violett/rot – die Säure reagiert mit der alkalischen Lösung (Neutralisation).",
      tipps: "Die genauen Farbtöne hängen vom Rotkohl und vom Leitungswasser ab. Vorher selbst testen."
    }
  }
};
