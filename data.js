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


  HINWEIS: Der Zeitstrahl zeigt immer nur die 10 jüngsten Ereignisse.
  Kommen beim Wochen-Update neue hinzu, werden die ältesten samt ihren
  Quellen entfernt. Werte sind gerundet und gegen die Berichte in
  window.SOURCES (unten) abgeglichen. Neue Einträge bitte ebenfalls mit Quelle ergänzen.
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
    id: "groenland-zoelle",
    date: "2026-01-17",
    region: "USA / Europa",
    category: "handel",
    title: "Zolldrohung im Streit um Grönland",
    decision: "Präsident Trump kündigt 10 % Zoll auf Waren aus acht europäischen Ländern an, darunter Dänemark, Deutschland, Frankreich und Großbritannien – bis Grönland an die USA verkauft wird.",
    channel: "Ein Handelskonflikt mit engen Verbündeten trifft Exporteure und weckt Zweifel an den USA als verlässlichem Partner – Anleger flüchten in Gold.",
    reactions: [
      { asset: "S&P 500", class: "aktien", move: -2.1, unit: "%", window: "20. Januar", note: "stärkster Rückgang seit Oktober; erster US-Handelstag nach der Ankündigung" },
      { asset: "Dow Jones", class: "aktien", move: -1.8, unit: "%", window: "20. Januar", note: "−871 Punkte" },
      { asset: "Nasdaq Composite", class: "aktien", move: -2.4, unit: "%", window: "20. Januar" },
      { asset: "Gold", class: "rohstoffe", move: 3.7, unit: "%", window: "20. Januar" },
      { asset: "US 10J-Rendite", class: "anleihen", move: 6, unit: "Bp", window: "20. Januar", note: "von 4,23 % auf 4,29 %" }
    ],
    aftermath: "Die Zölle sollten ab 1. Februar gelten und ab 1. Juni auf 25 % steigen."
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
    id: "takaichi-wahl",
    date: "2026-02-08",
    region: "Japan",
    category: "wahl",
    title: "Erdrutschsieg für Takaichi bei der Unterhauswahl",
    decision: "Die LDP von Premierministerin Takaichi gewinnt 316 von 465 Sitzen und damit eine Zweidrittelmehrheit im Unterhaus.",
    channel: "Eine starke Regierung mit Wachstumsprogramm beflügelt japanische Aktien; Sorgen um die Staatsfinanzen belasten zeitweise Anleihen und Yen.",
    reactions: [
      { asset: "Nikkei 225", class: "aktien", move: 3.9, unit: "%", window: "9. Februar", note: "Rekordschluss bei 56.364; intraday bis +5,7 % auf 57.337" },
      { asset: "Topix", class: "aktien", move: 2.3, unit: "%", window: "9. Februar", note: "Rekordschluss bei 3.783" },
      { asset: "Yen", class: "waehrung", move: null, unit: "%", window: "9. Februar", note: "zunächst Rekordtief zum Franken, nach Warnung vor Interventionen fester; zum Dollar zeitweise +0,6 % auf 156,22" }
    ],
    aftermath: "Lange japanische Anleihen erholen sich nach anfänglichen Verlusten rasch."
  },
  {
    id: "iran-krieg",
    date: "2026-02-28",
    region: "USA / Israel / Iran",
    category: "geo",
    title: "Angriffe auf Iran – Straße von Hormus praktisch gesperrt",
    decision: "USA und Israel greifen Iran an; Iran antwortet mit Raketen auf Ziele in der Region, der Tankerverkehr durch die Straße von Hormus kommt praktisch zum Erliegen.",
    channel: "Durch die Meerenge fließt rund ein Fünftel des weltweiten Öls – fällt sie aus, drohen Angebotsengpass und Inflationsschub, besonders für Importeure wie Japan.",
    reactions: [
      { asset: "Brent", class: "rohstoffe", move: 9, unit: "%", window: "2. März (früher Handel)", note: "auf rund 79 $ je Barrel (intraday)" },
      { asset: "Brent", class: "rohstoffe", move: null, unit: "%", window: "März", note: "am 9. März über 114 $, Hoch rund 119,50 $ am 18. März (intraday) – höchster Stand seit Juni 2022" },
      { asset: "Nikkei 225", class: "aktien", move: -5.2, unit: "%", window: "9. März", note: "intraday mehr als −7 %" },
      { asset: "KOSPI", class: "aktien", move: null, unit: "%", window: "9. März", note: "rund −6 %, zeitweise −8 %" }
    ],
    aftermath: "Erst die Waffenruhe Anfang April bringt Entlastung."
  },
  {
    id: "iran-waffenruhe",
    date: "2026-04-07",
    region: "USA / Iran",
    category: "geo",
    title: "Zweiwöchige Waffenruhe mit Iran",
    decision: "Kurz vor Ablauf eines Ultimatums verkündet Präsident Trump eine zweiwöchige Waffenruhe; Iran sagt zu, die Straße von Hormus wieder zu öffnen.",
    channel: "Die Aussicht auf freie Öltransporte nimmt den Inflations- und Rezessionsdruck – Öl fällt, Aktien weltweit steigen.",
    reactions: [
      { asset: "Brent", class: "rohstoffe", move: -13.3, unit: "%", window: "8. April", note: "auf 94,75 $ je Barrel" },
      { asset: "WTI", class: "rohstoffe", move: -16.4, unit: "%", window: "8. April", note: "Settlement 94,41 $" },
      { asset: "Dow Jones", class: "aktien", move: 2.8, unit: "%", window: "8. April", note: "+1.325 Punkte" },
      { asset: "S&P 500", class: "aktien", move: 2.5, unit: "%", window: "8. April" },
      { asset: "DAX", class: "aktien", move: 5.1, unit: "%", window: "8. April" },
      { asset: "KOSPI", class: "aktien", move: 6.9, unit: "%", window: "8. April" }
    ],
    aftermath: "Vier Tage später kündigt Trump eine Seeblockade iranischer Häfen an."
  },
  {
    id: "iran-seeblockade",
    date: "2026-04-12",
    region: "USA / Iran",
    category: "geo",
    title: "USA verhängen Seeblockade gegen Iran",
    decision: "Präsident Trump kündigt an, dass die US-Marine ab 13. April Schiffe von und zu iranischen Häfen blockiert.",
    channel: "Die Blockade nimmt weiteres iranisches Öl vom Markt und stellt die gerade vereinbarte Waffenruhe infrage.",
    reactions: [
      { asset: "WTI", class: "rohstoffe", move: 8, unit: "%", window: "12. April (früher Handel)", note: "auf 104,24 $ je Barrel (intraday)" },
      { asset: "Brent", class: "rohstoffe", move: 7, unit: "%", window: "12. April (früher Handel)", note: "auf 102,29 $, zeitweise über 103 $ (intraday)" },
      { asset: "S&P-500-Futures", class: "aktien", move: -0.8, unit: "%", window: "13. April (vorbörslich)" },
      { asset: "Nikkei 225", class: "aktien", move: -0.9, unit: "%", window: "13. April (vormittags)" }
    ],
    aftermath: "Das US-Zentralkommando beschränkt die Blockade auf Schiffe von und nach Iran."
  },
  {
    id: "iran-waffenruhe-ende",
    date: "2026-07-08",
    region: "USA / Iran",
    category: "geo",
    title: "Trump erklärt Waffenruhe mit Iran für beendet",
    decision: "Nach Angriffen auf Schiffe in der Straße von Hormus greifen die USA Iran erneut an; Trump erklärt die Waffenruhe für „vorbei“.",
    channel: "Der Ölpreis war gerade auf Vorkriegsniveau zurückgefallen – nun kehrt das Risiko für die Öltransporte zurück. Europa ist als Energieimporteur stärker betroffen.",
    reactions: [
      { asset: "Brent", class: "rohstoffe", move: 5.2, unit: "%", window: "1 Tag (intraday)", note: "auf 78,02 $, kurz über 80 $" },
      { asset: "DAX", class: "aktien", move: -2.2, unit: "%", window: "1 Tag" },
      { asset: "CAC 40", class: "aktien", move: -2.2, unit: "%", window: "1 Tag" },
      { asset: "Dow Jones", class: "aktien", move: -1.1, unit: "%", window: "1 Tag", note: "−577 Punkte" },
      { asset: "S&P 500", class: "aktien", move: -0.3, unit: "%", window: "1 Tag", note: "intraday bis −1,1 %" }
    ],
    aftermath: "Mitte Juli verhängen die USA erneut eine Seeblockade gegen Iran."
  },
  {
    id: "burnham-premier",
    date: "2026-07-20",
    region: "Großbritannien",
    category: "wahl",
    title: "Andy Burnham wird Premierminister",
    decision: "Andy Burnham löst Keir Starmer als Premierminister ab und will die Haushaltsregeln einhalten, ihren Spielraum aber nutzen.",
    channel: "Mehr Ausgaben bei ohnehin hohen Schulden – Anleger verlangen höhere Renditen für britische Staatsanleihen.",
    reactions: [
      { asset: "UK 10J-Rendite", class: "anleihen", move: 8, unit: "Bp", window: "1 Tag", note: "auf 5,04 %" },
      { asset: "UK 30J-Rendite", class: "anleihen", move: 9, unit: "Bp", window: "1 Tag", note: "auf 5,75 %, höchster Stand seit zwei Monaten" },
      { asset: "GBP/USD", class: "waehrung", move: -0.2, unit: "%", window: "1 Tag", note: "auf 1,3429" }
    ],
    aftermath: "Burnham ernennt John Healey zum Schatzkanzler; das Pfund erholt sich leicht."
  },
  {
    id: "fed-zinserhoehung-2026",
    date: "2026-09-16",
    region: "USA",
    category: "geld",
    title: "Fed erhöht erstmals seit 2023 die Zinsen",
    decision: "Die Fed hebt den Leitzins einstimmig um 0,25 Prozentpunkte auf 3,75–4,00 % an und signalisiert weitere Erhöhungen.",
    channel: "Höhere Zinsen verteuern Kredite und senken den Wert künftiger Gewinne – vor allem kurz laufende Anleihen reagieren.",
    reactions: [
      { asset: "Dow Jones", class: "aktien", move: -1.2, unit: "%", window: "1 Tag", note: "−631 Punkte" },
      { asset: "S&P 500", class: "aktien", move: -0.4, unit: "%", window: "1 Tag" },
      { asset: "US 2J-Rendite", class: "anleihen", move: 7, unit: "Bp", window: "1 Tag", note: "von 4,67 % auf 4,74 %" },
      { asset: "US 10J-Rendite", class: "anleihen", move: 1, unit: "Bp", window: "1 Tag", note: "auf 5,01 %" }
    ],
    aftermath: "Die Notenbanker erwarten im Mittel 4,1 % Leitzins Ende 2026 – also noch eine Erhöhung."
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
  Berichte abgeglichen.
*/
window.SOURCES = {
  "groenland-zoelle": [
    "https://globalnews.ca/news/11621063/trump-tariffs-greenland-stock-markets",
    "https://abc7.com/post/dow-closes-down-870-points-trump-threatens-tariffs-greenland/18439611/"
  ],
  "warsh-nominierung": [
    "https://fortune.com/2026/01/31/what-happened-gold-silver-dollar-markets-kevin-warsh-fed-reaction/",
    "https://www.thenationalnews.com/business/markets/2026/01/31/gold-price-today-silver-rate-down-fed-chair-kevin-marsh-trump"
  ],
  "takaichi-wahl": [
    "https://www.rte.ie/news/business/2026/0209/1557437-japans-nikkei-index-surges",
    "https://www.taipeitimes.com/News/biz/archives/2026/02/10/2003852052"
  ],
  "iran-krieg": [
    "https://www.aljazeera.com/economy/2026/3/2/oil-prices-rise-sharply-after-us-israeli-attacks-on-iran",
    "https://www.aljazeera.com/economy/2026/3/9/oil-soars-past-100-a-barrel-amid-iran-war",
    "https://www.malaymail.com/news/money/2026/03/09/oil-spike-sends-asian-equities-tumbling-amid-gulf-conflict-fears/211900"
  ],
  "iran-waffenruhe": [
    "https://www.bnnbloomberg.ca/markets/2026/04/08/the-dow-surges-1300-in-a-worldwide-rally-as-oil-plunges-toward-us90-following-a-ceasefire-with-iran",
    "https://www.pbs.org/newshour/amp/economy/oil-plunges-below-95-as-dow-surges-1100-following-iran-ceasefire-deal"
  ],
  "iran-seeblockade": [
    "https://www.adn.com/nation-world/2026/04/12/oil-prices-rise-after-the-us-says-it-would-block-iranian-ports-starting-monday/",
    "https://www.aljazeera.com/economy/2026/4/13/oil-prices-surge-past-103-a-barrel-after-us-announces-blockade-of-iran"
  ],
  "iran-waffenruhe-ende": [
    "https://abc7.com/post/oil-prices-jump-more-6-trump-says-ceasefire-iran-is-over/19468900/",
    "https://www.aljazeera.com/economy/2026/7/8/trumps-iran-strike-comments-shake-markets-brent-crude-hits-two-week-high"
  ],
  "burnham-premier": [
    "https://live.euronext.com/en/financial-news/british-gilt-yields-rise-sterling-dips-burnham-becomes-uk-prime-minister",
    "https://www.xtb.com/en/market-analysis/markets-give-a-thumbs-down-to-burnham-as-bond-yields-rise"
  ],
  "fed-zinserhoehung-2026": [
    "https://www.pbs.org/newshour/economy/u-s-stocks-slip-after-the-fed-raises-interest-rate-hints-more-hikes-may-be-on-the-way",
    "https://www.home.saxo/en-gb/content/articles/macro/fed-review-the-hike-was-expected-the-message-was-more-hawkish-17092026"
  ],
  "midterms-2026": [
    "https://www.newschannel5.com/politics/economy/us-stocks-rally-toward-their-best-day-in-3-months-and-the-dow-soars-more-than-1-000-points",
    "https://abc30.com/post/dow-surges-1000-points-democrats-take-control-congress/20015354/",
    "https://cbsnews.com/news/stock-market-soar-democrats-take-control-of-congress/"
  ]
};
