# How To Gamble

Ein kleines Spielgeld-Casino für den Browser: sechs Spiele, ein Guthaben aus Luft und offene Quoten.
**Es geht ausschließlich um Spielgeld** – keine Einzahlung, keine Käufe, keine Auszahlung, keine Anmeldung.

Das Spiel erzählt nebenbei, warum die Bank am Ende gewinnt: Der Einsatz verschwindet zuerst, jeder Dreh ist
unabhängig, und Verluste jagen kostet am meisten.

## Spielen

`index.html` im Browser öffnen – fertig. Es gibt keinen Build, keine Installation und keine Abhängigkeiten.

Für einen lokalen Server (z. B. um es im Handy-Test anzuschauen):

```bash
python3 -m http.server 8000
# danach http://localhost:8000 öffnen
```

Für GitHub Pages: **Settings → Pages → Branch `main`, Ordner `/ (root)`**. Alle Pfade sind relativ,
das Spiel läuft also auch unter `https://<name>.github.io/<repo>/`.

## Spiele und Quoten

| Spiel | Auszahlungsquote | Besonderheit |
|---|---|---|
| Slots | 87,5 % | Jackpot `7 7 7` zahlt 25×, Chance **1 : 108**; zwei gleiche zahlen 1,1× |
| Roulette | 97,3 % | 37 Fächer, einfache Chancen 2×, einzelne Zahl 36× |
| Blackjack | – | Bank zieht bis 17, Blackjack zahlt 3:2 |
| Poker (Five Card Draw) | – | Ab einem Paar Buben gibt es den Einsatz zurück |
| Pferderennen | 90 % | Feste Quoten und Siegchance je Pferd; die Auszahlung steht vor dem Start da |
| Russisch Roulette | ~80 % | Sechs Fächer, eine Kugel; in 30 % der Runden liegt sie schon im ersten Fach, jeder sichere Klick erhöht die Auszahlung |

Die Zahlen sind kein Zufall: Slots, Roulette und Pferderennen sind so gebaut, dass die Quote der Anzeige
entspricht. Wer lange genug spielt, verliert – genau das ist der Punkt des Spiels.

## Pets

Pets gibt es nur am Glücksrad im Tab **Pets**: ein Dreh kostet 250 Chips. Es gibt acht Pets in vier
Seltenheiten (Häufig 60 %, Selten 25 %, Episch 12 %, Legendär 3 %). Jedes Pet hat einen Bonus, den du
ausrüsten kannst – entweder **Gewinn** (Prozent auf jede Auszahlung) oder **Glück** (zweite Chance bei
Slots, Roulette und Pferderennen). Je stärker der Bonus, desto seltener das Pet. Ein Pet, das du schon
besitzt, bringt beim nächsten Dreh 100 Chips zurück. Reset löscht die Sammlung.

## Cheat-Codes

Auf dem Startbildschirm oder in der Cheat-Leiste unten eingeben (Groß-/Kleinschreibung egal):

| Code | Wirkung |
|---|---|
| `GELD` | +1.000 Chips |
| `REICH` | +10.000 Chips |
| `ALLES` | +100.000 Chips |
| `NULL` | Guthaben auf 0 |
| `LUCKYME` | 75 % Glück für 2 Minuten |

Es gibt außerdem drei geheime Codes. Sie stehen bewusst nirgends – sonst wären sie nicht geheim.
Einer davon schaltet den Titel **Ehrengamer** frei: goldenes Banner über dem Inhalt, Abzeichen im
Header und die Schwierigkeitsstufe **Hyper** im Statistik-Tab. Der Titel bleibt auch nach einem Reset.
Mit **Ehrengamer ablegen** verschwinden Banner, Abzeichen und Hyper (die Stufe springt auf Normal
zurück); der Code schaltet alles erneut frei. Anzeigen lässt sich der Titel wie alle anderen im Reiter
**Titel**.

## Schwierigkeitsgrad

Der Kasten im Statistik-Tab ist für alle da: **Leicht** ×1,15, **Normal** ×1 und **Schwer** ×0,85 auf
jede Auszahlung. Mit dem Titel Ehrengamer kommt **Hyper** ×0,7 dazu; ohne Titel ist die Stufe gesperrt
und fällt beim Ablegen automatisch auf Normal zurück.

## Titel

Titel schaltet man mit Guthaben und Siegesserien frei. Sie bleiben danach dauerhaft erhalten, auch
wenn das Guthaben wieder fällt. Im Reiter **Titel** wählt man aus, welcher Titel im Header und im
Banner steht – „Kein Titel“ blendet beides aus.

| Titel | Bedingung |
|---|---|
| Anfänger | 2.000 Chips auf dem Konto |
| Erfahrener | 10 Siege in Folge |
| Profi | 5.000 Chips auf dem Konto |
| Hustler | 10 Siege in Folge und 5.000 Chips |
| Gott | 10.000 Chips auf dem Konto |
| Ehrengamer | geheimer Code (zusätzlich Stufe Hyper) |

Eine Runde zählt als Sieg, wenn die Auszahlung über dem Einsatz liegt. Ein Push (Einsatz genau
zurück) lässt die Serie stehen, ein Verlust setzt sie auf 0. Die aktuelle Serie steht in der Statistik
unter **Siege in Folge**.

## Versionsverlauf

Die Liste steht auch im Spiel unter **Statistik → Versionsverlauf**.

### v14.2.1

- Pferderennen überarbeitet: Jedes Pferd zeigt Chance und Quote, unter dem Einsatz steht die Auszahlung
  für das gewählte Pferd, die Bahn hat Start- und Ziellinie und markiert Wahl wie Sieger.
- Slots: Der Hebel zieht auch bei aktivierter Einstellung „Bewegung reduzieren“ sichtbar.
- Assets über `?v=14.2.1` versioniert.

### v14.2

- Neuer Knopf **Ehrengamer ablegen** im Kasten „Schwierigkeitsgrad“: Banner, Abzeichen und Stufe
  verschwinden, die Schwierigkeit geht zurück auf Normal.
- Versionsverlauf im Statistik-Tab, beginnend bei v14.1.
- Fünf neue Titel (Anfänger, Erfahrener, Profi, Hustler, Gott) mit Bedingungen über Guthaben und
  Siegesserien, dazu der Reiter **Titel** zur Auswahl der Anzeige.
- Schwierigkeitsgrad ohne Titel wählbar; Ehrengamer schaltet stattdessen die Stufe **Hyper** (×0,7) frei.

### v14.1

- Russisch Roulette: Die Kugel liegt in 30 % der Runden schon im ersten Fach, der Rest verteilt sich
  gleichmäßig auf die übrigen fünf (Auszahlungsquote rund 80 %).
- Titel **Ehrengamer** über einen geheimen Code: Banner, Abzeichen im Header und drei
  Schwierigkeitsstufen, die jede Auszahlung skalieren. Inzwischen sind Leicht/Normal/Schwer für alle
  frei, Ehrengamer schaltet Hyper frei.
- Alle neuen Texte in Deutsch, Englisch, Französisch und Russisch; Assets über `?v=14.1` versioniert.

## Sprachen

Deutsch, Englisch, Französisch und Russisch, umschaltbar auf dem Startbildschirm. Die Wahl wird in
`localStorage` gespeichert (`how-to-gamble/lang`), Zahlen und Quoten werden mit dem passenden
`Intl.NumberFormat` formatiert. Alle Texte liegen in `i18n.js`; ein neuer Text braucht einen Schlüssel in
allen vier Tabellen.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Struktur, Startbildschirm, Panels, Cheat-Leiste |
| `styles.css` | Design (dunkel/hell), Layout, Animationen |
| `game.js` | Spiellogik, Guthaben, Spielstände, Quoten |
| `i18n.js` | Übersetzungen und Sprachumschaltung |

Spielstand, Design und Sprache liegen im `localStorage` des Browsers – nichts wird irgendwohin gesendet.
„Alles zurücksetzen" auf dem Statistik-Tab löscht den Spielstand.

## Bedienung

- `Enter`, `Leertaste` oder `Esc` startet vom Startbildschirm aus das Spiel.
- Auf dem Slots-Tab dreht die Leertaste, solange kein Button den Fokus hat.
- `Esc` schließt die Cheat-Leiste.
- Hell/Dunkel-Schalter unten rechts; die Wahl bleibt gespeichert.
- Ergebnisse werden per `aria-live` angesagt, und das Scrollen respektiert `prefers-reduced-motion`.

## Hinweis

Dieses Spiel hat keinen Echtgeld-Modus. Wenn Glücksspiel im echten Leben ein Thema ist, hilft die
Bundeszentrale für gesundheitliche Aufklärung unter **0800 137 27 00** (kostenlos, anonym).

## Lizenz

[MIT](LICENSE)
