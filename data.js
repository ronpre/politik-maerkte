/*
  Datenbasis für den Zeitstrahl.
  Jedes Ereignis = eine politische (oder geld-/fiskalpolitische) Entscheidung
  plus die beobachtete Marktreaktion.

  Felder:
    id        eindeutiger Schlüssel
    date      ISO-Datum der Entscheidung / Verkündung
    region    Herkunft der Entscheidung
    category  eine der Kategorien aus CATEGORIES
    title     Kurztitel
    decision  Was wurde entschieden?
    channel   Wirkungskanal: Warum reagiert der Markt? (Abhängigkeit)
    reactions Liste von Marktbewegungen:
                asset   Markt / Instrument
                class   eine der Klassen aus ASSET_CLASSES
                move    Veränderung als Zahl (Prozent oder Basispunkte), null = nur qualitativ
                unit    "%" oder "Bp"
                window  Zeitraum der Messung
                note    optionale Präzisierung
    aftermath Was folgte daraus?

  HINWEIS: Werte sind gerundet und gegen die Berichte in window.SOURCES (unten)
  abgeglichen. Neue Einträge bitte ebenfalls mit Quelle ergänzen.
*/

window.CATEGORIES = {
  handel:    { label: "Handel & Zölle" },
  geld:      { label: "Geldpolitik" },
  fiskal:    { label: "Fiskalpolitik" },
  wahl:      { label: "Wahlen & Referenden" },
  geo:       { label: "Geopolitik & Sanktionen" },
  regulierung: { label: "Regulierung & Rettung" }
};

window.ASSET_CLASSES = {
  aktien:    "Aktien",
  anleihen:  "Anleihen",
  waehrung:  "Währungen",
  rohstoffe: "Rohstoffe",
  krypto:    "Krypto"
};

window.EVENTS = [
  {
    id: "tarp-ablehnung",
    date: "2008-09-29",
    region: "USA",
    category: "regulierung",
    title: "Repräsentantenhaus lehnt Bankenrettung (TARP) ab",
    decision: "Das US-Repräsentantenhaus stimmt gegen das 700-Mrd.-$-Rettungspaket für den Finanzsektor.",
    channel: "Ohne staatliche Absicherung preisen Anleger Bankpleiten und eine Kreditklemme ein – Vertrauen in das Finanzsystem bricht weg.",
    reactions: [
      { asset: "Dow Jones", class: "aktien", move: -7.0, unit: "%", window: "1 Tag", note: "−778 Punkte, damals größter Punktverlust" },
      { asset: "S&P 500", class: "aktien", move: -8.8, unit: "%", window: "1 Tag" }
    ],
    aftermath: "Eine überarbeitete Fassung wird am 3. Oktober 2008 verabschiedet."
  },
  {
    id: "draghi",
    date: "2012-07-26",
    region: "Eurozone",
    category: "geld",
    title: "Draghi: „Whatever it takes“",
    decision: "EZB-Präsident Draghi kündigt an, alles Nötige zu tun, um den Euro zu erhalten; im September folgt das OMT-Anleihekaufprogramm.",
    channel: "Die Zusage einer unbegrenzten Notenbank-Absicherung senkt das Ausfall- und Austrittsrisiko für Staatsanleihen der Peripherie.",
    reactions: [
      { asset: "Spanien 10J-Rendite", class: "anleihen", move: null, unit: "%", window: "ca. 6 Wochen", note: "von über 7,5 % (Ende Juli) auf rund 6 % (Anfang September)" },
      { asset: "Euro-Peripherie-Aktien", class: "aktien", move: null, unit: "%", window: "Wochen", note: "deutliche Erholung" }
    ],
    aftermath: "Gilt als Wendepunkt der Euro-Schuldenkrise – ohne dass OMT je eingesetzt wurde."
  },
  {
    id: "snb-mindestkurs",
    date: "2015-01-15",
    region: "Schweiz",
    category: "geld",
    title: "SNB hebt Euro-Mindestkurs auf",
    decision: "Die Schweizerische Nationalbank gibt die Untergrenze von 1,20 Franken je Euro überraschend auf und senkt den Leitzins auf −0,75 %.",
    channel: "Der künstlich gedeckelte Franken wird schlagartig frei – Exporteure verlieren Preisvorteile, Fremdwährungskredite verteuern sich.",
    reactions: [
      { asset: "EUR/CHF", class: "waehrung", move: -29, unit: "%", window: "intraday", note: "kurzzeitig bis 0,85; Schluss nahe 1,00" },
      { asset: "SMI", class: "aktien", move: -8.7, unit: "%", window: "1 Tag", note: "stärkster Tagesverlust seit 1989" }
    ],
    aftermath: "Mehrere Devisenbroker geraten in Schieflage; Lehrstück über das Ende glaubwürdiger Zusagen."
  },
  {
    id: "brexit",
    date: "2016-06-24",
    region: "Großbritannien",
    category: "wahl",
    title: "Brexit-Referendum",
    decision: "Eine Mehrheit der Briten stimmt am 23. Juni für den Austritt aus der EU; das Ergebnis steht am Morgen des 24. fest.",
    channel: "Unsicherheit über Handelszugang, Investitionen und Finanzplatz London – das Pfund wird zum Ventil.",
    reactions: [
      { asset: "GBP/USD", class: "waehrung", move: -8, unit: "%", window: "1 Tag", note: "intraday mehr als −10 %, bis 1,32 – tiefster Stand seit 1985" },
      { asset: "DAX", class: "aktien", move: -6.8, unit: "%", window: "1 Tag" },
      { asset: "FTSE 100", class: "aktien", move: -3.2, unit: "%", window: "1 Tag", note: "schwaches Pfund stützt Exporteure" },
      { asset: "Gold", class: "rohstoffe", move: 4.7, unit: "%", window: "1 Tag" }
    ],
    aftermath: "Austritt am 31. Januar 2020; das Pfund erreicht das Vor-Referendums-Niveau nicht wieder."
  },
  {
    id: "trump-2016",
    date: "2016-11-09",
    region: "USA",
    category: "wahl",
    title: "Trump gewinnt US-Wahl 2016",
    decision: "Wahlsieg mit Programm aus Steuersenkungen, Infrastrukturausgaben und Deregulierung.",
    channel: "Erwartung höherer Defizite und Inflation treibt Renditen; Banken und Industrie gelten als Gewinner („Trump Trade“).",
    reactions: [
      { asset: "S&P-500-Futures", class: "aktien", move: -5, unit: "%", window: "Wahlnacht", note: "Limit-down, dann Umkehr" },
      { asset: "Dow Jones", class: "aktien", move: 1.4, unit: "%", window: "1 Tag" },
      { asset: "US 10J-Rendite", class: "anleihen", move: 36, unit: "Bp", window: "1 Woche", note: "von 1,86 % auf 2,22 %" }
    ],
    aftermath: "Die Steuerreform folgt Ende 2017."
  },
  {
    id: "stahlzoelle",
    date: "2018-03-01",
    region: "USA",
    category: "handel",
    title: "Zölle auf Stahl und Aluminium",
    decision: "Ankündigung von 25 % Zoll auf Stahl- und 10 % auf Aluminiumimporte (Section 232).",
    channel: "Höhere Inputkosten für Verarbeiter und Angst vor Vergeltung – Beginn der Handelskriegs-Ära.",
    reactions: [
      { asset: "Dow Jones", class: "aktien", move: -1.7, unit: "%", window: "1 Tag" },
      { asset: "S&P 500", class: "aktien", move: -1.3, unit: "%", window: "1 Tag" }
    ],
    aftermath: "EU, Kanada, Mexiko und China kündigen Gegenzölle an."
  },
  {
    id: "yuan-7",
    date: "2019-08-05",
    region: "USA / China",
    category: "handel",
    title: "Zolleskalation – Yuan fällt über 7",
    decision: "Nach neuer US-Zollankündigung lässt China den Yuan über 7 je Dollar fallen; die USA stufen China als Währungsmanipulator ein.",
    channel: "Abwertung als Gegenwaffe signalisiert einen langen Handelskonflikt – Lieferketten und Gewinne global unter Druck.",
    reactions: [
      { asset: "USD/CNY", class: "waehrung", move: null, unit: "%", window: "1 Tag", note: "erstmals seit 2008 über 7" },
      { asset: "Dow Jones", class: "aktien", move: -2.9, unit: "%", window: "1 Tag", note: "−767 Punkte" },
      { asset: "S&P 500", class: "aktien", move: -3.0, unit: "%", window: "1 Tag" }
    ],
    aftermath: "„Phase-1-Abkommen“ im Januar 2020."
  },
  {
    id: "fed-notsenkung",
    date: "2020-03-15",
    region: "USA",
    category: "geld",
    title: "Fed senkt Zinsen auf null",
    decision: "Notfallsitzung am Sonntag: Leitzins auf 0–0,25 %, dazu 700 Mrd. $ Anleihekäufe.",
    channel: "Statt zu beruhigen, signalisiert der Schritt das Ausmaß der Krise – Panikverkäufe.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: -12, unit: "%", window: "1 Tag", note: "schwächster Tag seit 1987" }
    ],
    aftermath: "Erst die unbegrenzten Käufe eine Woche später drehen die Stimmung."
  },
  {
    id: "corona-bazooka",
    date: "2020-03-23",
    region: "USA",
    category: "fiskal",
    title: "Unbegrenztes QE und CARES Act",
    decision: "Fed kündigt unbegrenzte Anleihekäufe inkl. Unternehmensanleihen an; der Kongress beschließt am 27. März ein Hilfspaket über 2,2 Bio. $.",
    channel: "Staat und Notenbank übernehmen das Extremrisiko – Liquidität und Einkommen werden abgesichert.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: 9.4, unit: "%", window: "Folgetag" },
      { asset: "S&P 500", class: "aktien", move: 30, unit: "%", window: "bis Ende April", note: "vom Tief am 23. März" }
    ],
    aftermath: "Markttief der Pandemie ist am Tag der Fed-Ankündigung erreicht."
  },
  {
    id: "russland-sanktionen",
    date: "2022-02-24",
    region: "EU / USA",
    category: "geo",
    title: "Invasion der Ukraine und Sanktionen",
    decision: "Nach Russlands Angriff beschließen EU und USA Sanktionen, SWIFT-Ausschlüsse (26.2.) und das US-Ölembargo (8.3.).",
    channel: "Russland ist zentraler Lieferant von Gas, Öl und Weizen – Angebotsausfälle treiben Energie- und Lebensmittelpreise.",
    reactions: [
      { asset: "Brent", class: "rohstoffe", move: null, unit: "%", window: "bis 7. März", note: "Hoch nahe 139 $ je Barrel" },
      { asset: "Erdgas TTF", class: "rohstoffe", move: null, unit: "%", window: "bis 7. März", note: "intraday rund 345 €/MWh" },
      { asset: "Weizen (CBOT)", class: "rohstoffe", move: null, unit: "%", window: "bis 8. März", note: "Rekordhoch rund 13,63 $ je Bushel (intraday)" },
      { asset: "DAX", class: "aktien", move: null, unit: "%", window: "bis 7. März", note: "deutliche Verluste" }
    ],
    aftermath: "Energiepreisschock befeuert Inflation – und damit die Zinswende."
  },
  {
    id: "zinswende-2022",
    date: "2022-03-16",
    region: "USA / Eurozone",
    category: "geld",
    title: "Zinswende: Fed und EZB erhöhen",
    decision: "Erste Fed-Zinserhöhung seit 2018; die EZB folgt am 21. Juli mit +50 Bp, der ersten Erhöhung seit 2011.",
    channel: "Höhere Diskontierung trifft lang laufende Anleihen und wachstumsstarke Aktien am stärksten; Zinsdifferenz stärkt den Dollar.",
    reactions: [
      { asset: "Nasdaq Composite", class: "aktien", move: -33, unit: "%", window: "Jahr 2022" },
      { asset: "S&P 500", class: "aktien", move: -19.4, unit: "%", window: "Jahr 2022" },
      { asset: "US 10J-Rendite", class: "anleihen", move: null, unit: "Bp", window: "bis Oktober", note: "von rund 1,5 % auf über 4 %" },
      { asset: "EUR/USD", class: "waehrung", move: null, unit: "%", window: "Juli–Sept.", note: "fällt unter Parität" }
    ],
    aftermath: "Schwächstes Jahr für klassische 60/40-Portfolios seit Jahrzehnten."
  },
  {
    id: "ira",
    date: "2022-08-16",
    region: "USA",
    category: "fiskal",
    title: "Inflation Reduction Act",
    decision: "Gesetz mit Steuergutschriften für Solar, Wind, Batterien und E-Autos bei heimischer Produktion.",
    channel: "Subventionen verbessern die Ertragsaussichten ganzer Branchen und lenken Investitionen in die USA.",
    reactions: [
      { asset: "Solar- und Clean-Energy-Aktien", class: "aktien", move: null, unit: "%", window: "Juli–Aug.", note: "deutliche Rally ab der Einigung Ende Juli" }
    ],
    aftermath: "EU debattiert Gegenmaßnahmen (Net-Zero Industry Act)."
  },
  {
    id: "mini-budget",
    date: "2022-09-23",
    region: "Großbritannien",
    category: "fiskal",
    title: "„Mini-Budget“ der Regierung Truss",
    decision: "Ungegenfinanzierte Steuersenkungen von rund 45 Mrd. £.",
    channel: "Märkte zweifeln an der Schuldentragfähigkeit; Pensionsfonds mit Hebel (LDI) müssen Anleihen verkaufen – eine Abwärtsspirale.",
    reactions: [
      { asset: "GBP/USD", class: "waehrung", move: null, unit: "%", window: "26. Sept.", note: "Rekordtief 1,0327 (intraday)" },
      { asset: "UK 30J-Rendite", class: "anleihen", move: 130, unit: "Bp", window: "3 Handelstage", note: "bis 5,09 % am 28. Sept., höchster Stand seit 2002" }
    ],
    aftermath: "Notkäufe der Bank of England (28.9.), Rücktritt von Truss am 20. Oktober."
  },
  {
    id: "svb",
    date: "2023-03-12",
    region: "USA",
    category: "regulierung",
    title: "Einlagengarantie nach SVB-Pleite",
    decision: "Fed, FDIC und Finanzministerium garantieren alle Einlagen der Silicon Valley Bank und schaffen eine Liquiditätsfazilität (BTFP).",
    channel: "Die Garantie verhindert einen Bank-Run, Anleger flüchten aber in sichere Anleihen und rechnen mit weniger Zinserhöhungen.",
    reactions: [
      { asset: "US-Regionalbanken (KRE)", class: "aktien", move: -12, unit: "%", window: "1 Tag" },
      { asset: "US 2J-Rendite", class: "anleihen", move: null, unit: "Bp", window: "1 Tag", note: "stärkster Tagesrückgang seit den frühen 1980er-Jahren" }
    ],
    aftermath: "Credit Suisse wird eine Woche später von der UBS übernommen."
  },
  {
    id: "trump-2024",
    date: "2024-11-06",
    region: "USA",
    category: "wahl",
    title: "Trump gewinnt US-Wahl 2024",
    decision: "Wahlsieg mit Programm aus Zöllen, Steuersenkungen und Deregulierung.",
    channel: "Kleinere, binnenorientierte Firmen profitieren von Steuer- und Zollpolitik; Krypto von erwarteter lockerer Regulierung.",
    reactions: [
      { asset: "Russell 2000", class: "aktien", move: 5.8, unit: "%", window: "1 Tag" },
      { asset: "S&P 500", class: "aktien", move: 2.5, unit: "%", window: "1 Tag" },
      { asset: "Bitcoin", class: "krypto", move: null, unit: "%", window: "1 Tag", note: "Rekordhoch über 75.000 $" },
      { asset: "Dollar-Index", class: "waehrung", move: null, unit: "%", window: "1 Tag", note: "rund +1,5 bis +1,7 %, einer der stärksten Tagesanstiege seit 2016" }
    ],
    aftermath: "Zollpolitik wird 2025 zum dominanten Marktthema."
  },
  {
    id: "schuldenbremse",
    date: "2025-03-04",
    region: "Deutschland",
    category: "fiskal",
    title: "Sondervermögen und Reform der Schuldenbremse",
    decision: "Union und SPD einigen sich auf ein 500-Mrd.-€-Infrastrukturpaket und eine Ausnahme der Verteidigungsausgaben von der Schuldenbremse.",
    channel: "Mehr Staatsanleihen und höhere Wachstumserwartungen treiben Renditen; Rüstung, Bau und Industrie gelten als Profiteure.",
    reactions: [
      { asset: "Bund 10J-Rendite", class: "anleihen", move: 30, unit: "Bp", window: "1 Tag", note: "größter Tagesanstieg seit 1990" },
      { asset: "DAX", class: "aktien", move: 3.4, unit: "%", window: "1 Tag" },
      { asset: "EUR/USD", class: "waehrung", move: null, unit: "%", window: "1 Woche", note: "deutlich fester" }
    ],
    aftermath: "Bundestag beschließt die Grundgesetzänderung am 18. März 2025."
  },
  {
    id: "liberation-day",
    date: "2025-04-02",
    region: "USA",
    category: "handel",
    title: "„Liberation Day“-Zölle",
    decision: "Pauschaler Zoll von 10 % auf fast alle Importe plus deutlich höhere „reziproke“ Länderzölle.",
    channel: "Höchstes Zollniveau seit rund 100 Jahren – Rezessionsangst, Margendruck und Zweifel am US-Standort.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: -4.8, unit: "%", window: "3. April" },
      { asset: "S&P 500", class: "aktien", move: -6.0, unit: "%", window: "4. April" },
      { asset: "US 10J-Rendite", class: "anleihen", move: null, unit: "Bp", window: "Folgewoche", note: "ungewöhnlicher Anstieg trotz Aktienverkauf" }
    ],
    aftermath: "Ungewöhnlich: Aktien, Anleihen und Dollar fallen zeitweise gemeinsam."
  },
  {
    id: "zollpause",
    date: "2025-04-09",
    region: "USA",
    category: "handel",
    title: "90-Tage-Pause der Länderzölle",
    decision: "Die reziproken Zölle werden für 90 Tage ausgesetzt (außer gegenüber China).",
    channel: "Das Extremszenario wird vom Tisch genommen – Leerverkäufer decken sich ein.",
    reactions: [
      { asset: "Nasdaq Composite", class: "aktien", move: 12.2, unit: "%", window: "1 Tag", note: "stärkster Tag seit Januar 2001" },
      { asset: "S&P 500", class: "aktien", move: 9.5, unit: "%", window: "1 Tag", note: "stärkster Tag seit 2008" }
    ],
    aftermath: "Zeigt, wie stark Kurse an einzelnen politischen Ankündigungen hängen."
  },
  {
    id: "genf",
    date: "2025-05-12",
    region: "USA / China",
    category: "handel",
    title: "Zollsenkung USA–China (Genf)",
    decision: "Beide Seiten senken ihre gegenseitigen Zölle für 90 Tage deutlich.",
    channel: "Entspannung im größten Handelskonflikt reduziert Lieferketten- und Gewinnrisiken.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: 3.3, unit: "%", window: "1 Tag" },
      { asset: "Nasdaq Composite", class: "aktien", move: 4.4, unit: "%", window: "1 Tag" }
    ],
    aftermath: "Der S&P 500 hat damit die Verluste seit dem 2. April weitgehend aufgeholt."
  },
  {
    id: "euro-rettungsschirm",
    date: "2010-05-10",
    region: "Eurozone",
    category: "regulierung",
    title: "Euro-Rettungsschirm und EZB-Anleihekäufe",
    decision: "EU und IWF spannen am Wochenende einen Rettungsschirm von rund 750 Mrd. € auf; die EZB beginnt Staatsanleihen zu kaufen (SMP).",
    channel: "Die Gemeinschaft haftet faktisch für angeschlagene Mitglieder – das Risiko eines ungeordneten Staatsbankrotts sinkt.",
    reactions: [
      { asset: "IBEX 35", class: "aktien", move: 14.4, unit: "%", window: "1 Tag" },
      { asset: "CAC 40", class: "aktien", move: 9.7, unit: "%", window: "1 Tag" },
      { asset: "DAX", class: "aktien", move: 5.3, unit: "%", window: "1 Tag" },
      { asset: "Griechische Staatsanleihen", class: "anleihen", move: null, unit: "Bp", window: "1 Tag", note: "Renditen fallen stark" }
    ],
    aftermath: "Die Entlastung hält nur kurz – 2011 eskaliert die Krise in Italien und Spanien."
  },
  {
    id: "us-schuldenstreit-2011",
    date: "2011-08-02",
    region: "USA",
    category: "fiskal",
    title: "Schuldenobergrenze in letzter Minute – dann Herabstufung",
    decision: "Der Kongress erhöht die Schuldenobergrenze erst kurz vor der Zahlungsunfähigkeit; am 5. August entzieht S&P den USA das AAA-Rating.",
    channel: "Politischer Stillstand wird selbst zum Risiko; paradoxerweise flüchten Anleger trotzdem in US-Staatsanleihen und Gold.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: -6.7, unit: "%", window: "8. August" },
      { asset: "Gold", class: "rohstoffe", move: null, unit: "%", window: "bis 23. August", note: "Rekord rund 1.911 $ je Unze (intraday)" },
      { asset: "US 10J-Rendite", class: "anleihen", move: null, unit: "Bp", window: "August", note: "fällt trotz Herabstufung" }
    ],
    aftermath: "Schuldenobergrenzen-Streits wiederholen sich 2013 und 2023."
  },
  {
    id: "taper-tantrum",
    date: "2013-05-22",
    region: "USA",
    category: "geld",
    title: "„Taper Tantrum“",
    decision: "Fed-Chef Bernanke deutet an, die Anleihekäufe bald zu drosseln.",
    channel: "Schon das Signal weniger Notenbank-Liquidität verteuert Kapital – besonders für Schwellenländer mit Leistungsbilanzdefizit.",
    reactions: [
      { asset: "US 10J-Rendite", class: "anleihen", move: 100, unit: "Bp", window: "Mai–Dez.", note: "von rund 2 % (22. Mai) auf etwa 3 % (September und Jahresende)" },
      { asset: "Schwellenländer-Währungen", class: "waehrung", move: null, unit: "%", window: "Sommer", note: "„Fragile Five“ geraten unter Druck, Rupie auf Rekordtief" }
    ],
    aftermath: "Seitdem kündigen Notenbanken Kurswechsel deutlich vorsichtiger an."
  },
  {
    id: "ezb-qe",
    date: "2015-01-22",
    region: "Eurozone",
    category: "geld",
    title: "EZB startet breites Anleihekaufprogramm",
    decision: "Die EZB kündigt Käufe von 60 Mrd. € pro Monat an, überwiegend Staatsanleihen.",
    channel: "Mehr Notenbankgeld drückt Renditen und Euro – Exporteure und Aktien profitieren.",
    reactions: [
      { asset: "EUR/USD", class: "waehrung", move: null, unit: "%", window: "1 Tag", note: "tiefster Stand seit rund 11 Jahren" },
      { asset: "DAX", class: "aktien", move: null, unit: "%", window: "1 Tag", note: "Rekordhoch" }
    ],
    aftermath: "Im April 2015 rentieren zehnjährige Bundesanleihen nahe null."
  },
  {
    id: "yuan-abwertung",
    date: "2015-08-11",
    region: "China",
    category: "geld",
    title: "China wertet den Yuan ab",
    decision: "Die Volksbank Chinas ändert die Festsetzung des Referenzkurses und lässt den Yuan an einem Tag um knapp 2 % fallen.",
    channel: "Signal schwächeren Wachstums und Angst vor einem Abwertungswettlauf – Rohstoffe und Schwellenländer geraten unter Druck.",
    reactions: [
      { asset: "USD/CNY", class: "waehrung", move: null, unit: "%", window: "1 Tag", note: "stärkste Abwertung seit 1994" },
      { asset: "Shanghai Composite", class: "aktien", move: -8.5, unit: "%", window: "24. August" },
      { asset: "Dow Jones", class: "aktien", move: null, unit: "%", window: "24. August", note: "zur Eröffnung über 1.000 Punkte im Minus, Schluss −588 Punkte" }
    ],
    aftermath: "Der Crash im August 2015 trifft weltweit die Aktienmärkte."
  },
  {
    id: "italien-2018",
    date: "2018-05-29",
    region: "Italien",
    category: "wahl",
    title: "Regierungskrise in Italien",
    decision: "Nach dem Veto des Präsidenten gegen einen euroskeptischen Finanzminister droht eine Neuwahl als Abstimmung über den Euro.",
    channel: "Das Euro-Austrittsrisiko wird wieder eingepreist – zuerst bei kurzlaufenden italienischen Anleihen.",
    reactions: [
      { asset: "Italien 2J-Rendite", class: "anleihen", move: 150, unit: "Bp", window: "1 Tag", note: "mehr als 150 Bp, größter Tagesanstieg seit 1992" },
      { asset: "FTSE MIB", class: "aktien", move: -2.1, unit: "%", window: "1 Tag", note: "intraday rund −3 %" }
    ],
    aftermath: "Wenige Tage später steht eine Koalitionsregierung, die Märkte beruhigen sich."
  },
  {
    id: "next-generation-eu",
    date: "2020-07-21",
    region: "EU",
    category: "fiskal",
    title: "Wiederaufbaufonds „Next Generation EU“",
    decision: "Der EU-Gipfel beschließt einen 750-Mrd.-€-Fonds, finanziert über gemeinsame EU-Anleihen.",
    channel: "Erstmals gemeinsame Schulden in großem Stil – Risikoaufschläge für Südeuropa sinken, der Euro gewinnt Vertrauen.",
    reactions: [
      { asset: "Italien–Bund-Spread", class: "anleihen", move: null, unit: "Bp", window: "Wochen", note: "deutlich enger" },
      { asset: "EUR/USD", class: "waehrung", move: null, unit: "%", window: "bis Ende Juli", note: "spürbar fester" }
    ],
    aftermath: "Die EU wird zu einem der größten Anleiheemittenten in Euro."
  },
  {
    id: "macron-neuwahl",
    date: "2024-06-09",
    region: "Frankreich",
    category: "wahl",
    title: "Macron löst die Nationalversammlung auf",
    decision: "Nach der Europawahl ruft Präsident Macron überraschend Neuwahlen aus.",
    channel: "Mögliche Regierungen von Rand-Parteien mit teuren Programmen wecken Zweifel an Frankreichs Haushaltsdisziplin.",
    reactions: [
      { asset: "CAC 40", class: "aktien", move: -6.2, unit: "%", window: "1 Woche", note: "schwächste Woche seit März 2022" },
      { asset: "Frankreich–Bund-Spread", class: "anleihen", move: null, unit: "Bp", window: "1 Woche", note: "zeitweise rund 80 Bp, höchster Stand seit Jahren" },
      { asset: "Französische Bankaktien", class: "aktien", move: null, unit: "%", window: "1 Woche", note: "überdurchschnittliche Verluste" }
    ],
    aftermath: "Ein Parlament ohne Mehrheit; die Haushaltsfrage bleibt ein Dauerthema."
  },
  {
    id: "boj-carry",
    date: "2024-07-31",
    region: "Japan",
    category: "geld",
    title: "Bank of Japan erhöht den Leitzins",
    decision: "Die BoJ hebt den Leitzins auf 0,25 % an und kündigt weniger Anleihekäufe an.",
    channel: "Kredite in billigen Yen zur Finanzierung anderer Anlagen („Carry Trade“) werden aufgelöst – verstärkt durch schwache US-Arbeitsmarktdaten.",
    reactions: [
      { asset: "Nikkei 225", class: "aktien", move: -12.4, unit: "%", window: "5. August", note: "größter Tagesverlust seit 1987" },
      { asset: "Yen", class: "waehrung", move: null, unit: "%", window: "10. Juli – 5. Aug.", note: "USD/JPY von rund 162 auf intraday 141,7" }
    ],
    aftermath: "Der Nikkei holt einen Großteil der Verluste in den Folgetagen wieder auf."
  },
  {
    id: "warsh-nominierung",
    date: "2026-01-30",
    region: "USA",
    category: "geld",
    title: "Trump nominiert Warsh als Fed-Chef",
    decision: "Präsident Trump benennt Kevin Warsh als Nachfolger von Fed-Chef Powell.",
    channel: "Warsh gilt als Verfechter einer unabhängigen, eher straffen Geldpolitik – die Angst vor einer politisch gelenkten Fed und Geldentwertung lässt nach.",
    reactions: [
      { asset: "Silber (Futures)", class: "rohstoffe", move: -31.4, unit: "%", window: "1 Tag", note: "schwächster Tag seit 1980" },
      { asset: "Gold (COMEX-Futures)", class: "rohstoffe", move: -11.4, unit: "%", window: "1 Tag", note: "Settlement 4.745 $ je Unze; Spot rund −9,5 % nach Rekord von 5.595 $ am Vortag" },
      { asset: "Dollar-Index", class: "waehrung", move: 0.8, unit: "%", window: "1 Tag", note: "auf 97,09" },
      { asset: "S&P 500", class: "aktien", move: -0.4, unit: "%", window: "1 Tag", note: "intraday bis −1,1 %" }
    ],
    aftermath: "Der Senat bestätigt Warsh im Mai 2026."
  },
  {
    id: "iran-krieg",
    date: "2026-02-28",
    region: "USA / Israel / Iran",
    category: "geo",
    title: "Angriffe auf Iran und Blockade der Straße von Hormus",
    decision: "USA und Israel greifen Iran an; Iran antwortet mit Raketen auf Ziele in der Region, der Tankerverkehr durch die Straße von Hormus kommt praktisch zum Erliegen.",
    channel: "Durch die Meerenge fließt rund ein Fünftel des weltweiten Öls – fällt sie aus, drohen Angebotsengpass und Inflationsschub, besonders für Importeure wie Japan.",
    reactions: [
      { asset: "Brent", class: "rohstoffe", move: 9, unit: "%", window: "2. März (früher Handel)", note: "auf rund 79 $ je Barrel (intraday)" },
      { asset: "Brent", class: "rohstoffe", move: null, unit: "%", window: "März", note: "am 9. März über 114 $, Hoch rund 119,50 $ am 18. März (intraday) – höchster Stand seit Juni 2022" },
      { asset: "Nikkei 225", class: "aktien", move: -5.2, unit: "%", window: "9. März", note: "intraday mehr als −7 %" },
      { asset: "KOSPI", class: "aktien", move: null, unit: "%", window: "9. März", note: "rund −6 %, zeitweise −8 %" }
    ],
    aftermath: "Anfang April folgt eine Waffenruhe; der Konflikt flammt im Sommer erneut auf."
  },
  {
    id: "midterms-2026",
    date: "2026-11-04",
    region: "USA",
    category: "wahl",
    title: "Demokraten gewinnen beide Kammern bei den Midterms",
    decision: "Bei den Zwischenwahlen am 3. November erobern die Demokraten Repräsentantenhaus und Senat.",
    channel: "Eine geteilte Regierung bremst neue Schulden und Zollpläne – Anleger erwarten weniger Überraschungen und weniger Defizit.",
    reactions: [
      { asset: "Dow Jones", class: "aktien", move: 3.0, unit: "%", window: "1 Tag", note: "+1.569 Punkte, bester Tag seit 9. April 2025" },
      { asset: "S&P 500", class: "aktien", move: 1.6, unit: "%", window: "1 Tag", note: "bester Tag seit drei Monaten" },
      { asset: "Nasdaq Composite", class: "aktien", move: 1.4, unit: "%", window: "1 Tag" },
      { asset: "US 10J-Rendite", class: "anleihen", move: -7, unit: "Bp", window: "1 Tag", note: "von 4,95 % auf 4,88 %" }
    ],
    aftermath: "Für Trumps zweite Amtshälfte wird Gesetzgebung nur noch mit Kompromissen möglich."
  }
];

/*
  Belege je Ereignis (Schlüssel = id). Werte im Dezember 2026 gegen diese
  Berichte abgeglichen. Ereignisse ohne Eintrag sind nur qualitativ beschrieben.
*/
window.SOURCES = {
  "tarp-ablehnung": [
    "https://money.cnn.com/2008/09/29/markets/markets_newyork/"
  ],
  "euro-rettungsschirm": [
    "https://www.cnbc.com/2010/05/10/topwrap-7shock-and-awe-euro-rescue-lifts-global-markets.html"
  ],
  "us-schuldenstreit-2011": [
    "https://money.cnn.com/2011/08/08/markets/markets_newyork/index.htm",
    "https://en.mercopress.com/2011/08/23/gold-glitters-on-fear-to-an-all-time-high-of-1.910-dollars-on-tuesday"
  ],
  "draghi": [
    "https://www.bloomberg.com/news/articles/2012-07-26/spanish-italian-bonds-climb-as-draghi-pledges-to-preserve-euro",
    "https://www.bruegel.org/blog-post/chart-week-ecbs-power-spanish-and-italian-bond-yields"
  ],
  "taper-tantrum": [
    "https://fredblog.stlouisfed.org/2021/08/no-taper-tantrum-this-time"
  ],
  "snb-mindestkurs": [
    "https://www.swissinfo.ch/eng/bloomberg/stocks-in-switzerland-slump-after-snb-abandons-exchange-rate-cap/41217630"
  ],
  "ezb-qe": [
    "https://fortune.com/2015/01/23/european-markets-in-carnival-mood-after-ecbs-qe-promise/"
  ],
  "yuan-abwertung": [
    "https://fortune.com/2015/08/24/dow-plunges-1000-points-stocks-markets/"
  ],
  "brexit": [
    "https://www.bloomberg.com/news/articles/2016-06-24/brexit-aftershocks-buffet-markets-cameron-quits-as-u-k-premier"
  ],
  "trump-2016": [
    "https://www.bloomberg.com/news/articles/2016-11-09/tumble-in-u-s-stock-futures-push-losses-to-limit-down-trigger",
    "https://www.stlouisfed.org/publications/regional-economist/first_quarter_2017/after-years-of-decline-yields-on-us-treasuries-rise"
  ],
  "stahlzoelle": [
    "https://money.cnn.com/2018/03/01/investing/dow-jones-trump-tariffs"
  ],
  "italien-2018": [
    "https://www.bloomberg.com/news/articles/2018-05-29/italian-two-year-bond-yields-climb-to-highest-level-since-2013"
  ],
  "yuan-7": [
    "https://www.npr.org/2019/08/05/748439036/treasury-declares-china-a-currency-manipulator-escalating-trade-war"
  ],
  "fed-notsenkung": [
    "https://www.axios.com/2020/03/16/coronavirus-stock-market-halted-again"
  ],
  "corona-bazooka": [
    "https://fortune.com/2020/03/24/dow-jones-today-djia-stock-market-news-sp-500-congress-stimulus-bill-coronavirus-aid/",
    "https://www.wealthmanagement.com/equities/that-was-fast-stock-rally-propels-s-p-500-20-past-march-lows"
  ],
  "russland-sanktionen": [
    "https://qz.com/2138680/natural-gas-prices-in-europe-hit-an-all-time-high",
    "https://www.bloomberg.com/news/articles/2022-03-08/wheat-soars-to-record-surpassing-high-during-global-food-crisis"
  ],
  "zinswende-2022": [
    "https://www.nasdaq.com/articles/2022-review-and-outlook"
  ],
  "mini-budget": [
    "https://www.bankofengland.co.uk/quarterly-bulletin/2023/2023/financial-stability-buy-sell-tools-a-gilt-market-case-study",
    "https://www.cnbc.com/2022/09/27/3-charts-show-the-uks-market-meltdown.html"
  ],
  "svb": [
    "https://www.etf.com/sections/news/regional-bank-etfs-battered-svb-fallout-spreads",
    "https://www.bloomberg.com/news/articles/2023-03-13/traders-see-fed-just-about-done-yields-plunge-most-since-1980s"
  ],
  "macron-neuwahl": [
    "https://bnnbloomberg.ca/macron-election-call-sends-french-markets-to-worst-week-in-years-1.2085269"
  ],
  "boj-carry": [
    "https://fortune.com/asia/2024/08/06/japan-nikkei-index-recovers-from-worst-plunge-since-1987"
  ],
  "trump-2024": [
    "https://abcnews.go.com/amp/Business/wireStory/major-us-stock-indexes-fared-wednesday-1162024-115579638"
  ],
  "schuldenbremse": [
    "https://boerse-frankfurt.de/news/bonds-strongest-rise-in-yields-since-1990",
    "https://www.swissinfo.ch/eng/european-stocks-rebound-on-germany-spending-plans,-tariff-hopes/88966576"
  ],
  "liberation-day": [
    "https://spglobal.com/spdji/en/commentary/article/us-equities-market-attributes",
    "https://www.barchart.com/story/news/31744386/stock-plunge-as-trade-war-escalates"
  ],
  "zollpause": [
    "https://finance.yahoo.com/news/p-500-recovered-losses-215247252.html"
  ],
  "genf": [
    "https://www.pbs.org/newshour/economy/dow-leaps-1100-points-following-a-90-day-truce-in-the-u-s-china-trade-war"
  ],
  "warsh-nominierung": [
    "https://fortune.com/2026/01/31/what-happened-gold-silver-dollar-markets-kevin-warsh-fed-reaction/",
    "https://www.thenationalnews.com/business/markets/2026/01/31/gold-price-today-silver-rate-down-fed-chair-kevin-marsh-trump"
  ],
  "iran-krieg": [
    "https://www.aljazeera.com/economy/2026/3/2/oil-prices-rise-sharply-after-us-israeli-attacks-on-iran",
    "https://www.aljazeera.com/economy/2026/3/9/oil-soars-past-100-a-barrel-amid-iran-war",
    "https://www.malaymail.com/news/money/2026/03/09/oil-spike-sends-asian-equities-tumbling-amid-gulf-conflict-fears/211900"
  ],
  "midterms-2026": [
    "https://www.newschannel5.com/politics/economy/us-stocks-rally-toward-their-best-day-in-3-months-and-the-dow-soars-more-than-1-000-points",
    "https://abc30.com/post/dow-surges-1000-points-democrats-take-control-congress/20015354/",
    "https://cbsnews.com/news/stock-market-soar-democrats-take-control-of-congress/"
  ]
};
