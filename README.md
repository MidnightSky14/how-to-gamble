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
| Pferderennen | 90 % | Feste Quoten, fünf Pferde mit unterschiedlicher Form |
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
Header und der Kasten „Schwierigkeitsgrad“ im Statistik-Tab – Leicht ×1,15, Normal ×1, Schwer ×0,85
auf jede Auszahlung. Der Titel bleibt auch nach einem Reset.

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
