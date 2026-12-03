# Politik bewegt Märkte

Ein Zeitstrahl, der politische Entscheidungen (Zölle, Zinsentscheide, Haushaltspolitik,
Wahlen, Sanktionen, Rettungspakete) und die darauf folgenden Marktreaktionen zeigt –
samt dem Wirkungskanal, über den die Entscheidung auf den Markt durchschlägt.

Reines HTML/CSS/JS, ohne Build-Schritt.

## Dateien

| Datei        | Inhalt                                           |
|--------------|--------------------------------------------------|
| `index.html` | Seitengerüst                                     |
| `style.css`  | Gestaltung (hell/dunkel)                         |
| `app.js`     | Filter, Suche, Übersichtsachse, Karten           |
| `data.js`    | **Alle Ereignisse** – hier neue Einträge ergänzen |
| `gesundheit.html` | Zweite Seite „Gesund leben“: Tipps zu Nahrungsergänzung, glutenfreier Ernährung und Bewegung |

## Lokal ansehen

`data.js` und `app.js` werden als Skripte geladen; am zuverlässigsten über einen kleinen Server:

```powershell
python -m http.server 8765
```

Dann <http://localhost:8765> öffnen.

## Auf GitHub Pages veröffentlichen

1. Repository auf GitHub anlegen und diesen Ordner pushen.
2. Im Repository: **Settings → Pages → Build and deployment → Source: „Deploy from a branch“**,
   Branch `main`, Ordner `/ (root)`.
3. Nach ein bis zwei Minuten ist die Seite unter `https://<benutzername>.github.io/<repo>/` erreichbar.

## Hinweis zu den Daten

Der Zeitstrahl zeigt immer die **10 jüngsten** politischen Entscheidungen mit belegter Marktreaktion.
Ein geplanter Auftrag prüft jeden Montag, ob es neue gibt. Für jedes neue Ereignis wird das älteste entfernt.
Gibt es nichts Neues, bleibt alles unverändert.

Die Werte sind gerundet und aus öffentlicher Berichterstattung zusammengetragen.
Vor der Veröffentlichung gegen Primärquellen prüfen. Keine Anlageberatung.
