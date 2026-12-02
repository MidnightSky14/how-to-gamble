"use strict";

/* ============================================================
   How To Gamble – Sprachen
   Deutsch, Englisch, Französisch, Russisch.
   Reines Browser-JavaScript, kein Build, keine Abhängigkeiten.
   ============================================================ */

const LANG_KEY = "how-to-gamble/lang";

const LANG_LOCALES = {
  de: "de-DE",
  en: "en-US",
  fr: "fr-FR",
  ru: "ru-RU",
};

const TRANSLATIONS = {
  de: {
    "page.title": "How To Gamble – Spielgeld-Casino",
    "page.description":
      "How To Gamble: Slots und Roulette im Browser, gespielt mit Chips aus Luft. Kein Echtgeld, keine Einzahlung, keine Auszahlung.",

    "intro.eyebrow": "Spielgeld-Casino · kein Echtgeld",
    "intro.tagline":
      "Sechs Spiele, ein Guthaben aus Luft. Die Bank gewinnt am Ende immer – du darfst trotzdem mitspielen.",
    "intro.start": "Chips nehmen & spielen",
    "intro.note": "1.000 Start-Chips · keine Anmeldung · keine Einzahlung",
    "lang.label": "Sprache",

    "cheat.label": "Cheat-Code",
    "cheat.placeholder": "Code eingeben",
    "cheat.submit": "Einlösen",
    "cheat.hint": "Unbekannter Code? Probier GELD.",
    "cheat.title": "Cheat-Codes",
    "cheat.open": "Cheat-Codes einblenden",
    "cheat.close": "Cheat-Codes ausblenden",

    "brand.home": "Zurück zum Startbildschirm",
    "wallet.label": "Guthaben",
    "wallet.unit": "Chips",

    "hero.title": "Wie man <em>verliert</em> – und trotzdem Spaß hat.",
    "hero.lede":
      "Sechs Spiele, offene Quoten, ein Guthaben aus Luft. Setz Chips, die nichts wert sind, und finde heraus, wie lange sie halten. Die Bank gewinnt am Ende immer – das ist der Punkt.",

    "tabs.slots": "🎰 Slots",
    "tabs.roulette": "🎡 Roulette",
    "tabs.blackjack": "🃏 Blackjack",
    "tabs.poker": "♠ Poker",
    "tabs.horses": "🏇 Pferderennen",
    "tabs.rr": "💀 Russisch Roulette",
    "tabs.pets": "🐾 Pets",
    "tabs.stats": "📊 Statistik",

    "stake.label": "Einsatz",

    "slots.title": "Glückswalze",
    "slots.desc":
      "Drei gleiche Symbole zahlen aus. Zwei gleiche bringen 1,1× – ein kleiner Gewinn. Alles andere ist weg.",
    "slots.spin": "Drehen",
    "slots.ready": "Bereit. Einsatz wählen, dann drehen.",
    "slots.spinning": "Die Walzen drehen …",
    "slots.triple": "Dreimal {symbol} – {payout} Chips zurück! (+{net})",
    "slots.pairMsg": "Zwei gleiche – {payout} Chips (1,1×).",
    "slots.loss": "Nichts. −{amount} Chips.",
    "paytable.title": "Auszahlung pro Einsatz",
    "slots.pair": "zwei gleiche",
    "slots.pairValue": "1,1× (kleiner Gewinn)",

    "roulette.title": "Roulette",
    "roulette.desc":
      "37 Fächer, eine Kugel. Einfache Chancen zahlen 2×, eine einzelne Zahl 36×.",
    "roulette.recent": "Letzte Zahlen",
    "roulette.choose": "Wähle ein Feld für deine Wette.",
    "roulette.selectionHtml":
      "Deine Wette: <strong>{label}</strong> · {bet} Chips · Auszahlung {mult}×",
    "roulette.needBet": "Wähle zuerst ein Feld.",
    "roulette.rolling": "Die Kugel läuft …",
    "roulette.winHtml":
      "<strong>{n}</strong> ({color}) – {bet} gewinnt: <strong>+{net}</strong> Chips.",
    "roulette.lossHtml":
      "<strong>{n}</strong> ({color}) – {bet} verliert: −{amount} Chips.",
    "roulette.numberAria": "Zahl {n} {color}",

    "bet.red": "Rot",
    "bet.black": "Schwarz",
    "bet.even": "Gerade",
    "bet.odd": "Ungerade",
    "bet.low": "1 – 18",
    "bet.high": "19 – 36",
    "bet.number": "Zahl {n}",

    "color.red": "rot",
    "color.black": "schwarz",
    "color.green": "grün",

    "blackjack.title": "Blackjack",
    "blackjack.desc":
      "Näher an 21 als die Bank, ohne darüber zu gehen. Ein Blackjack zahlt 3:2, bei Gleichstand geht der Einsatz zurück.",
    "blackjack.dealer": "Bank",
    "blackjack.player": "Du",
    "blackjack.hit": "Karte",
    "blackjack.stand": "Halten",
    "blackjack.deal": "Geben",
    "blackjack.ready": "Bereit. Einsatz wählen und geben lassen.",
    "blackjack.turn": "Dein Zug: Karte nehmen oder halten?",
    "blackjack.bust": "Überkauft mit {points}. −{amount} Chips.",
    "blackjack.bothBlackjack":
      "Blackjack gegen Blackjack – Gleichstand, {bet} Chips zurück.",
    "blackjack.playerBlackjack": "Blackjack! +{net} Chips.",
    "blackjack.dealerBlackjack": "Die Bank hat Blackjack. −{amount} Chips.",
    "blackjack.dealerBust": "Die Bank überkauft sich mit {points}. +{bet} Chips.",
    "blackjack.win": "{player} gegen {dealer} – gewonnen. +{bet} Chips.",
    "blackjack.push": "{player} gegen {dealer} – Gleichstand, Einsatz zurück.",
    "blackjack.loss": "{player} gegen {dealer} – verloren. −{bet} Chips.",

    "poker.title": "Poker",
    "poker.desc":
      "Five-Card-Draw gegen die Auszahlungstabelle: Karten anklicken, die bleiben sollen, den Rest tauschen. Ab einem Paar Buben gibt es Geld.",
    "poker.draw": "Tauschen",
    "poker.deal": "Geben",
    "poker.ready": "Bereit. Einsatz wählen und geben lassen.",
    "poker.holdPrompt": "Karten anklicken, die bleiben sollen – dann tauschen.",
    "poker.winMsg": "{hand} – {mult}×, +{net} Chips.",
    "poker.loss": "Nichts dabei. −{bet} Chips.",
    "poker.held": "HALTEN",
    "poker.hold": "halten",
    "poker.discard": "tauschen",

    "poker.hand.royal": "Royal Flush",
    "poker.hand.straightFlush": "Straight Flush",
    "poker.hand.four": "Vierling",
    "poker.hand.fullHouse": "Full House",
    "poker.hand.flush": "Flush",
    "poker.hand.straight": "Straße",
    "poker.hand.three": "Drilling",
    "poker.hand.twoPair": "Zwei Paare",
    "poker.hand.jacks": "Paar Buben oder besser",

    "horses.title": "Pferderennen",
    "horses.desc":
      "Fünf Pferde mit festen Buchmacher-Quoten. Je unwahrscheinlicher ein Sieg, desto höher die Quote: 2,6× heißt, dass 25 Chips Einsatz 65 Chips zurückzahlen. Im Schnitt kommen 90 % aller Einsätze zurück.",
    "horses.step1": "Pferd wählen",
    "horses.step2": "Einsatz setzen",
    "horses.step3": "Rennen starten",
    "horses.start": "Rennen starten",
    "horses.pick": "Wähle ein Pferd.",
    "horses.needPick": "Wähle zuerst ein Pferd.",
    "horses.running": "Sie sind unterwegs …",
    "horses.chance": "{pct} % Chance",
    "horses.odds": "Quote {odds}×",
    "horses.startLine": "Start",
    "horses.finishLine": "Ziel",
    "horses.previewIdle":
      "Noch kein Pferd gewählt. Niedrige Quote heißt Favorit, hohe Quote heißt selten – aber mehr zurück.",
    "horses.preview":
      "{horse} · Einsatz {bet}: {payout} Chips zurück (Gewinn +{net}). Chance {pct} %.",
    "horses.winMsg": "{horse} gewinnt – dein Pferd. {payout} Chips zurück, +{net} Gewinn.",
    "horses.lossMsg": "{horse} gewinnt. {pick} war es nicht: −{bet} Chips.",

    "rr.title": "Russisch Roulette",
    "rr.desc":
      "Sechs Fächer, eine Kugel. Jeder Druck auf den Abzug zahlt mehr – solange es nur klickt. Ein Bumm kostet den ganzen Einsatz, auszahlen darfst du jederzeit.",
    "rr.pull": "Abdrücken",
    "rr.cashout": "Auszahlen",
    "rr.ready": "Bereit. Einsatz wählen, dann abdrücken.",
    "rr.safe": "Klick. Noch {left} Fächer – die Auszahlung steht bei {mult}×.",
    "rr.last": "Klick. Ein Fach ist noch übrig, und darin wartet die Kugel. Zahl jetzt aus.",
    "rr.death": "Bumm. −{bet} Chips. Neue Trommel, neues Glück.",
    "rr.deathToast": "Bumm. Der Einsatz ist weg.",
    "rr.cashMsg": "Ausgezahlt: {payout} Chips (+{net}).",
    "rr.offer": "Auszahlung: {amount} Chips",

    "honor.title": "Ehrengamer",
    "honor.aria": "Titel: Ehrengamer",
    "honor.bannerKicker": "Titel freigeschaltet",
    "honor.bannerNote": "Schwierigkeitsgrad im Statistik-Tab einstellbar.",
    "cheat.codes.eastcoaster": "Titel „Ehrengamer“ + Schwierigkeitsgrad",
    "cheat.honorDone": "Titel freigeschaltet: Ehrengamer. Die Stufe Hyper ist jetzt wählbar.",
    "cheat.honorToast": "🏅 Ehrengamer – Schwierigkeit freigeschaltet.",
    "difficulty.title": "Schwierigkeitsgrad",
    "difficulty.easy": "Leicht",
    "difficulty.normal": "Normal",
    "difficulty.hard": "Schwer",
    "difficulty.hint": "Jede Auszahlung ×{factor} – gilt für alle Spiele.",
    "difficulty.hyper": "Hyper",
    "difficulty.changed": "Schwierigkeit: {level} (×{factor}).",
    "honor.drop": "Ehrengamer ablegen",
    "honor.dropConfirm":
      "Ehrengamer ablegen? Banner, Abzeichen und Schwierigkeitsgrad verschwinden. Der geheime Code schaltet alles wieder frei.",
    "honor.dropped": "Ehrengamer abgelegt. Der geheime Code schaltet ihn wieder frei.",
    "changelog.title": "Versionsverlauf",
    "changelog.note": "Neueste zuerst",
    "changelog.current": "aktuell",
    "changelog.v14_3_0.notes":
      "Notizansicht aufgeräumt: ein Raster statt verschachtelter Rahmen, weniger Symbole in der Werkzeugleiste, gleiche Optik.",
    "changelog.v14_3_1.notes":
      "Panikbutton zeigt jetzt deinen Screenshot im Vollbild – roh und ohne Beschnitt, mit Zurück-Pfeil oben links.",
    "changelog.v14_2_2.secret":
      "Geheime Freischaltungen bleiben bis zur Eingabe ihres Codes vollständig verborgen.",
    "changelog.v14_2_1.horses":
      "Pferderennen überarbeitet: Chance und Quote je Pferd, Auszahlung vor dem Start, Start- und Ziellinie sowie markiertes Pferd.",
    "changelog.v14_2_1.lever": "Slots: Der Hebel zieht auch bei reduzierter Bewegung sichtbar.",
    "changelog.v14_2.drop": "Neuer Knopf „Ehrengamer ablegen“ im Statistik-Tab; danach gilt wieder Normal.",
    "changelog.v14_2.history": "Versionsverlauf im Statistik-Tab, beginnend bei v14.1.",
    "changelog.v14_2.titles":
      "Fünf neue Titel von Anfänger bis Gott und der Reiter „Titel“ zur Auswahl.",
    "changelog.v14_2.hyper":
      "Schwierigkeitsgrad ist jetzt ohne Titel wählbar; Ehrengamer schaltet die Stufe Hyper frei.",
    "tabs.titles": "🏅 Titel",
    "stats.streak": "Siege in Folge",
    "titles.title": "Deine Titel",
    "titles.desc":
      "Titel schaltest du über Guthaben und Siegesserien frei. Was du hier auswählst, steht im Header und im Banner.",
    "titles.note": "Einmal freigeschaltet bleibt ein Titel erhalten, auch wenn das Guthaben wieder sinkt.",
    "titles.none": "Kein Titel",
    "titles.equip": "Anzeigen",
    "titles.active": "Aktiv",
    "titles.locked": "Gesperrt",
    "titles.progress": "Serie: {n} Siege",
    "title.anfaenger": "Anfänger",
    "title.erfahrener": "Erfahrener",
    "title.profi": "Profi",
    "title.hustler": "Hustler",
    "title.gott": "Gott",
    "title.req.anfaenger": "2.000 Chips auf dem Konto",
    "title.req.erfahrener": "10 Siege in Folge",
    "title.req.profi": "5.000 Chips auf dem Konto",
    "title.req.hustler": "10 Siege in Folge und 5.000 Chips",
    "title.req.gott": "10.000 Chips auf dem Konto",
    "title.req.ehrengamer": "Geheimer Code",
    "title.unlocked": "Titel freigeschaltet: {titles}",
    "title.selected": "Titel aktiv: {title}",
    "title.cleared": "Kein Titel ausgewählt.",
    "title.activeKicker": "Aktiver Titel",
    "title.bannerNote": "Wechseln im Reiter „Titel“.",
    "title.aria": "Titel: {title}",
    "changelog.v14_1.rr": "Russisch Roulette: Die Kugel liegt in 30 % der Runden schon im ersten Fach.",
    "changelog.v14_1.honor": "Titel „Ehrengamer“ mit Banner, Abzeichen und drei Schwierigkeitsstufen.",
    "changelog.v14_1.i18n": "Alle neuen Texte in Deutsch, Englisch, Französisch und Russisch.",
    "pets.title": "Glücks-Pets",
    "pets.desc":
      "Ein Dreh am Glücksrad kostet Chips und bringt ein Pet. Jedes Pet gibt dir einen Bonus – je stärker der Bonus, desto seltener ist es.",
    "pets.spin": "Drehen ({cost} Chips)",
    "pets.costLabel": "Preis",
    "pets.ready": "Bereit. Dreh am Rad und hol dir ein Pet.",
    "pets.odds": "Häufig 60 % · Selten 25 % · Episch 12 % · Legendär 3 %",
    "pets.luckNote": "Glück gibt dir bei Slots, Roulette und Pferderennen eine zweite Chance.",
    "pets.spinning": "Das Rad dreht …",
    "pets.won": "{emoji} {name} ({rarity}) – {effect}",
    "pets.wonToast": "{name} ist jetzt dein!",
    "pets.duplicate": "{name} hattest du schon – {amount} Chips zurück.",
    "pets.notEnough": "Ein Dreh kostet {cost} Chips.",
    "pets.collection": "Sammlung",
    "pets.equip": "Ausrüsten",
    "pets.active": "Aktiv",
    "pets.equipped": "{name} ist jetzt aktiv.",
    "pets.boostLine": "Aktiv: {name} – {effect}",
    "pets.noPet": "Noch kein Pet aktiv.",
    "pets.open": "Pets öffnen",
    "pets.close": "Inventar schließen",
    "pets.inventory": "Deine Pets",
    "pets.inventoryHint": "Wähle das Pet, das dich begleiten soll.",
    "pets.inventoryCount": "{count} von {total} gesammelt",
    "pets.noPetYet": "Du hast noch kein Pet. Dreh am Glücksrad.",
    "pets.effect.win": "+{value} % auf jeden Gewinn",
    "pets.effect.luck": "+{value} % Glück (zweite Chance)",
    "pets.rarity.common": "Häufig",
    "pets.rarity.rare": "Selten",
    "pets.rarity.epic": "Episch",
    "pets.rarity.legendary": "Legendär",

    "horse.1": "Zuckerstück",
    "horse.2": "Nebelwind",
    "horse.3": "Grappa",
    "horse.4": "Hufeisen-Heinz",
    "horse.5": "Letzte Runde",

    "dealer.title": "Dealer’s Room",
    "dealer.desc":
      "Der Raum hinter dem Code: dieselben Walzen, aber jeder Gewinn zählt zehnfach. Gespielt wird mit dem Guthaben von oben.",
    "dealer.spin": "Drehen",
    "dealer.ready": "Bereit. Zehnfache Auszahlung, gleiche Walzen.",
    "dealer.spinning": "Die große Walze dreht …",
    "dealer.winMsg": "{reels} – {payout} Chips, zehnfach! (+{net})",
    "dealer.loss": "Nichts. −{amount} Chips.",
    "dealer.toast": "Dealer’s Room: +{net} Chips",
    "dealer.already": "Der Dealer wartet schon auf dich.",
    "dealer.unlocked": "Der Dealer öffnet seine Tür …",

    "stats.title": "Deine Bilanz",
    "stats.desc": "Alle Zahlen seit dem letzten Zurücksetzen – gespeichert in diesem Browser.",
    "stats.balance": "Guthaben",
    "stats.rounds": "Runden",
    "stats.wagered": "Gesetzt",
    "stats.won": "Gewonnen",
    "stats.net": "Bilanz",
    "stats.biggest": "Größter Einzelgewinn",
    "stats.topup": "Chips nachfüllen (+200)",
    "stats.reset": "Alles zurücksetzen",

    "howto.title": "Wie es funktioniert",
    "howto.1.title": "Der Einsatz verschwindet zuerst",
    "howto.1.body":
      "Jeder Dreh kostet deinen Einsatz – sofort, unwiderruflich. Erst danach entscheidet der Zufall, ob etwas zurückkommt.",
    "howto.2.title": "Die Quoten sind offen",
    "howto.2.body":
      "Die Slots zahlen im Schnitt rund 87,5 % der Einsätze aus, Roulette rund 97,3 %. Der Rest bleibt bei der Bank.",
    "howto.3.title": "Mehr Drehen hilft nicht",
    "howto.3.body":
      "Jeder Dreh ist unabhängig. Es gibt keinen heißen Automaten und keine Zahl, die „fällig“ ist – auch wenn es sich so anfühlt.",
    "howto.4.title": "Verluste jagen kostet am meisten",
    "howto.4.body":
      "Wer nach einem Verlust den Einsatz verdoppelt, ist schneller pleite als mit konstanten Einsätzen. Das ist Mathematik, kein Pech.",

    "footer.legal":
      "<strong>Nur Spielgeld.</strong> Dieses Spiel hat keinen Echtgeld-Modus: keine Einzahlungen, keine Käufe, keine Auszahlungen. Alle Chips sind erfunden.",
    "footer.help":
      "Wenn Glücksspiel im echten Leben ein Thema ist, hilft die Bundeszentrale für gesundheitliche Aufklärung unter <span class=\"nowrap\">0800 137 27 00</span> (kostenlos, anonym).",

    "theme.light": "Hell",
    "theme.dark": "Dunkel",
    "theme.toLight": "Zu hellem Design wechseln",
    "theme.toDark": "Zu dunklem Design wechseln",
    "theme.oledOn": "Reines Schwarz einschalten",
    "theme.oledOff": "Zurück zum dunklen Design",

    "rank.jack": "B",
    "rank.queen": "D",
    "unit.chips": "Chips",

    "toast.notEnough": "Nicht genug Chips. Setz weniger oder füll nach.",
    "toast.win": "Gewinn: +{amount} Chips",
    "topup.limit": "Nachfüllen geht erst unter {limit} Chips.",
    "topup.done": "+{amount} Chips. Bitte nicht für bare Münze nehmen.",
    "reset.confirm": "Guthaben, Statistik und Pets auf den Startwert zurücksetzen?",
    "reset.done": "Alles zurückgesetzt. Frisches Spielgeld.",

    "cheat.empty": "Erst einen Code eingeben.",
    "cheat.unknown": "„{code}“ ist kein Code.",
    "cheat.redeemed": "{label} – eingelöst.",
    "cheat.credited": "{label} gutgeschrieben.",
    "cheat.zeroDone": "Guthaben auf 0. Jetzt wird es ernst.",
    "cheat.zeroToast": "Guthaben geleert.",
    "cheat.luckDone": "Glück läuft – 2 Minuten lang.",
    "cheat.luckToast": "🍀 +75 % Glück für 2 Minuten.",
    "cheat.codes.geld": "+1.000 Chips",
    "cheat.codes.reich": "+10.000 Chips",
    "cheat.codes.alles": "+100.000 Chips",
    "cheat.codes.null": "Guthaben auf 0",
    "cheat.codes.luck": "+75 % Glück für 2 Minuten",
    "cheat.codes.dealer": "Geheimes Spiel",
    "cheat.codes.max": "Unendlich Chips",
    "cheat.maxDone": "Der Host heißt Max. Guthaben: ∞.",
    "cheat.maxToast": "∞ Chips – für immer.",
    "poker.push": "{hand} – Einsatz zurück ({bet} Chips).",
  },

  en: {
    "page.title": "How To Gamble – Play-money casino",
    "page.description":
      "How To Gamble: slots and roulette in your browser, played with chips out of thin air. No real money, no deposits, no payouts.",

    "intro.eyebrow": "Play-money casino · no real money",
    "intro.tagline":
      "Six games, one bankroll out of thin air. The house always wins in the end – you can still play along.",
    "intro.start": "Take chips & play",
    "intro.note": "1,000 starting chips · no sign-up · no deposit",
    "lang.label": "Language",

    "cheat.label": "Cheat code",
    "cheat.placeholder": "Enter code",
    "cheat.submit": "Redeem",
    "cheat.hint": "Don't know a code? Try GELD.",
    "cheat.title": "Cheat codes",
    "cheat.open": "Show cheat codes",
    "cheat.close": "Hide cheat codes",

    "brand.home": "Back to the start screen",
    "wallet.label": "Balance",
    "wallet.unit": "chips",

    "hero.title": "How to <em>lose</em> – and still have fun.",
    "hero.lede":
      "Six games, open odds, a bankroll out of thin air. Bet chips that are worth nothing and find out how long they last. The house always wins in the end – that's the point.",

    "tabs.slots": "🎰 Slots",
    "tabs.roulette": "🎡 Roulette",
    "tabs.blackjack": "🃏 Blackjack",
    "tabs.poker": "♠ Poker",
    "tabs.horses": "🏇 Horse racing",
    "tabs.rr": "💀 Russian roulette",
    "tabs.pets": "🐾 Pets",
    "tabs.stats": "📊 Stats",

    "stake.label": "Bet",

    "slots.title": "Lucky Reels",
    "slots.desc":
      "Three matching symbols pay out. Two matching symbols bring 1.1× – a small win. Everything else is gone.",
    "slots.spin": "Spin",
    "slots.ready": "Ready. Pick a bet, then spin.",
    "slots.spinning": "The reels are spinning …",
    "slots.triple": "Three {symbol} – {payout} chips back! (+{net})",
    "slots.pairMsg": "Two matching – {payout} chips (1.1×).",
    "slots.loss": "Nothing. −{amount} chips.",
    "paytable.title": "Payout per bet",
    "slots.pair": "two matching",
    "slots.pairValue": "1.1× (small win)",

    "roulette.title": "Roulette",
    "roulette.desc":
      "37 pockets, one ball. Even-money bets pay 2×, a single number 36×.",
    "roulette.recent": "Last numbers",
    "roulette.choose": "Pick a field for your bet.",
    "roulette.selectionHtml":
      "Your bet: <strong>{label}</strong> · {bet} chips · pays {mult}×",
    "roulette.needBet": "Pick a field first.",
    "roulette.rolling": "The ball is rolling …",
    "roulette.winHtml":
      "<strong>{n}</strong> ({color}) – {bet} wins: <strong>+{net}</strong> chips.",
    "roulette.lossHtml":
      "<strong>{n}</strong> ({color}) – {bet} loses: −{amount} chips.",
    "roulette.numberAria": "Number {n} {color}",

    "bet.red": "Red",
    "bet.black": "Black",
    "bet.even": "Even",
    "bet.odd": "Odd",
    "bet.low": "1 – 18",
    "bet.high": "19 – 36",
    "bet.number": "Number {n}",

    "color.red": "red",
    "color.black": "black",
    "color.green": "green",

    "blackjack.title": "Blackjack",
    "blackjack.desc":
      "Get closer to 21 than the bank without going over. A blackjack pays 3:2, a tie returns your bet.",
    "blackjack.dealer": "Bank",
    "blackjack.player": "You",
    "blackjack.hit": "Hit",
    "blackjack.stand": "Stand",
    "blackjack.deal": "Deal",
    "blackjack.ready": "Ready. Pick a bet and deal.",
    "blackjack.turn": "Your move: hit or stand?",
    "blackjack.bust": "Bust with {points}. −{amount} chips.",
    "blackjack.bothBlackjack":
      "Blackjack against blackjack – push, {bet} chips back.",
    "blackjack.playerBlackjack": "Blackjack! +{net} chips.",
    "blackjack.dealerBlackjack": "The bank has blackjack. −{amount} chips.",
    "blackjack.dealerBust": "The bank busts with {points}. +{bet} chips.",
    "blackjack.win": "{player} against {dealer} – you win. +{bet} chips.",
    "blackjack.push": "{player} against {dealer} – push, bet back.",
    "blackjack.loss": "{player} against {dealer} – you lose. −{bet} chips.",

    "poker.title": "Poker",
    "poker.desc":
      "Five-card draw against the paytable: click the cards you want to keep, then swap the rest. A pair of jacks or better pays.",
    "poker.draw": "Swap",
    "poker.deal": "Deal",
    "poker.ready": "Ready. Pick a bet and deal.",
    "poker.holdPrompt": "Click the cards you want to keep – then swap.",
    "poker.winMsg": "{hand} – {mult}×, +{net} chips.",
    "poker.loss": "Nothing there. −{bet} chips.",
    "poker.held": "HOLD",
    "poker.hold": "hold",
    "poker.discard": "swap",

    "poker.hand.royal": "Royal Flush",
    "poker.hand.straightFlush": "Straight Flush",
    "poker.hand.four": "Four of a Kind",
    "poker.hand.fullHouse": "Full House",
    "poker.hand.flush": "Flush",
    "poker.hand.straight": "Straight",
    "poker.hand.three": "Three of a Kind",
    "poker.hand.twoPair": "Two Pair",
    "poker.hand.jacks": "Pair of Jacks or better",

    "horses.title": "Horse racing",
    "horses.desc":
      "Five horses with fixed bookmaker odds. The less likely a win, the higher the odds: 2.6× means a 25-chip bet pays 65 chips back. On average, 90 % of all stakes come back.",
    "horses.step1": "Pick a horse",
    "horses.step2": "Set the stake",
    "horses.step3": "Start the race",
    "horses.start": "Start race",
    "horses.pick": "Pick a horse.",
    "horses.needPick": "Pick a horse first.",
    "horses.running": "And they're off …",
    "horses.chance": "{pct} % chance",
    "horses.odds": "odds {odds}×",
    "horses.startLine": "Start",
    "horses.finishLine": "Finish",
    "horses.previewIdle":
      "No horse picked yet. Low odds mean the favourite, high odds mean a rare win with more back.",
    "horses.preview":
      "{horse} · {bet} chips staked: {payout} chips back (profit +{net}). Chance {pct} %.",
    "horses.winMsg": "{horse} wins – that's your pick. {payout} chips back, +{net} profit.",
    "horses.lossMsg": "{horse} wins. {pick} wasn't it: −{bet} chips.",

    "rr.title": "Russian roulette",
    "rr.desc":
      "Six chambers, one bullet. Every pull of the trigger pays more – as long as it only clicks. A bang costs the whole bet, and you can cash out whenever you like.",
    "rr.pull": "Pull the trigger",
    "rr.cashout": "Cash out",
    "rr.ready": "Ready. Pick a bet, then pull.",
    "rr.safe": "Click. {left} chambers left – cash-out is at {mult}×.",
    "rr.last": "Click. One chamber left, and the bullet is in it. Cash out now.",
    "rr.death": "Bang. −{bet} chips. New cylinder, new luck.",
    "rr.deathToast": "Bang. The bet is gone.",
    "rr.cashMsg": "Cashed out: {payout} chips (+{net}).",
    "rr.offer": "Cash-out: {amount} chips",

    "honor.title": "Ehrengamer",
    "honor.aria": "Title: Ehrengamer",
    "honor.bannerKicker": "Title unlocked",
    "honor.bannerNote": "Set the difficulty in the stats tab.",
    "cheat.codes.eastcoaster": "Title “Ehrengamer” + difficulty",
    "cheat.honorDone": "Title unlocked: Ehrengamer. The Hyper difficulty is available now.",
    "cheat.honorToast": "🏅 Ehrengamer – difficulty unlocked.",
    "difficulty.title": "Difficulty",
    "difficulty.easy": "Easy",
    "difficulty.normal": "Normal",
    "difficulty.hard": "Hard",
    "difficulty.hint": "Every payout ×{factor} – applies to all games.",
    "difficulty.hyper": "Hyper",
    "difficulty.changed": "Difficulty: {level} (×{factor}).",
    "honor.drop": "Drop Ehrengamer",
    "honor.dropConfirm":
      "Drop Ehrengamer? Banner, badge and difficulty will disappear. The secret code unlocks all of it again.",
    "honor.dropped": "Ehrengamer dropped. The secret code unlocks it again.",
    "changelog.title": "Version history",
    "changelog.note": "Newest first",
    "changelog.current": "current",
    "changelog.v14_3_0.notes":
      "Notes view tidied up: one grid instead of nested frames, fewer toolbar icons, same look.",
    "changelog.v14_3_1.notes":
      "The panic button now shows your screenshot fullscreen – raw and uncropped, with a back arrow in the top left.",
    "changelog.v14_2_2.secret":
      "Secret unlocks stay completely hidden until their code is entered.",
    "changelog.v14_2_1.horses":
      "Horse racing reworked: chance and odds per horse, payout before the start, start and finish line, and a highlighted pick.",
    "changelog.v14_2_1.lever": "Slots: the lever now visibly pulls even with reduced motion.",
    "changelog.v14_2.drop": "New “Drop Ehrengamer” button in the stats tab; difficulty returns to normal.",
    "changelog.v14_2.history": "Version history in the stats tab, starting at v14.1.",
    "changelog.v14_2.titles": "Five new titles from Beginner to God plus the “Titles” tab to pick one.",
    "changelog.v14_2.hyper":
      "Difficulty is now free for everyone; Ehrengamer unlocks the Hyper level.",
    "tabs.titles": "🏅 Titles",
    "stats.streak": "Win streak",
    "titles.title": "Your titles",
    "titles.desc":
      "You unlock titles with chips and win streaks. Whatever you pick here shows in the header and the banner.",
    "titles.note": "Once unlocked, a title stays yours even if your balance drops again.",
    "titles.none": "No title",
    "titles.equip": "Show",
    "titles.active": "Active",
    "titles.locked": "Locked",
    "titles.progress": "Streak: {n} wins",
    "title.anfaenger": "Beginner",
    "title.erfahrener": "Experienced",
    "title.profi": "Pro",
    "title.hustler": "Hustler",
    "title.gott": "God",
    "title.req.anfaenger": "2,000 chips in your account",
    "title.req.erfahrener": "10 wins in a row",
    "title.req.profi": "5,000 chips in your account",
    "title.req.hustler": "10 wins in a row and 5,000 chips",
    "title.req.gott": "10,000 chips in your account",
    "title.req.ehrengamer": "Secret code",
    "title.unlocked": "Title unlocked: {titles}",
    "title.selected": "Title active: {title}",
    "title.cleared": "No title selected.",
    "title.activeKicker": "Active title",
    "title.bannerNote": "Change it in the “Titles” tab.",
    "title.aria": "Title: {title}",
    "changelog.v14_1.rr": "Russian roulette: the bullet already sits in the first chamber in 30 % of rounds.",
    "changelog.v14_1.honor": "“Ehrengamer” title with banner, badge and three difficulty levels.",
    "changelog.v14_1.i18n": "All new texts in German, English, French and Russian.",
    "pets.title": "Lucky pets",
    "pets.desc":
      "One spin of the wheel costs chips and brings a pet. Every pet gives you a bonus – the stronger the bonus, the rarer the pet.",
    "pets.spin": "Spin ({cost} chips)",
    "pets.costLabel": "Price",
    "pets.ready": "Ready. Spin the wheel and get a pet.",
    "pets.odds": "Common 60 % · Rare 25 % · Epic 12 % · Legendary 3 %",
    "pets.luckNote": "Luck gives you a second chance in slots, roulette and horse racing.",
    "pets.spinning": "The wheel is spinning …",
    "pets.won": "{emoji} {name} ({rarity}) – {effect}",
    "pets.wonToast": "{name} is yours!",
    "pets.duplicate": "You already had {name} – {amount} chips back.",
    "pets.notEnough": "A spin costs {cost} chips.",
    "pets.collection": "Collection",
    "pets.equip": "Equip",
    "pets.active": "Active",
    "pets.equipped": "{name} is now active.",
    "pets.boostLine": "Active: {name} – {effect}",
    "pets.noPet": "No pet active yet.",
    "pets.open": "Open pets",
    "pets.close": "Close inventory",
    "pets.inventory": "Your pets",
    "pets.inventoryHint": "Pick the pet that comes along with you.",
    "pets.inventoryCount": "{count} of {total} collected",
    "pets.noPetYet": "You have no pet yet. Spin the wheel.",
    "pets.effect.win": "+{value} % on every win",
    "pets.effect.luck": "+{value} % luck (second chance)",
    "pets.rarity.common": "Common",
    "pets.rarity.rare": "Rare",
    "pets.rarity.epic": "Epic",
    "pets.rarity.legendary": "Legendary",

    "horse.1": "Sugar Cube",
    "horse.2": "Misty Wind",
    "horse.3": "Grappa",
    "horse.4": "Horseshoe Harry",
    "horse.5": "Last Round",

    "dealer.title": "Dealer’s Room",
    "dealer.desc":
      "The room behind the code: same reels, but every win counts tenfold. Played with the balance up top.",
    "dealer.spin": "Spin",
    "dealer.ready": "Ready. Tenfold payout, same reels.",
    "dealer.spinning": "The big reel is spinning …",
    "dealer.winMsg": "{reels} – {payout} chips, tenfold! (+{net})",
    "dealer.loss": "Nothing. −{amount} chips.",
    "dealer.toast": "Dealer’s Room: +{net} chips",
    "dealer.already": "The dealer is already waiting for you.",
    "dealer.unlocked": "The dealer opens the door …",

    "stats.title": "Your record",
    "stats.desc": "All numbers since the last reset – saved in this browser.",
    "stats.balance": "Balance",
    "stats.rounds": "Rounds",
    "stats.wagered": "Wagered",
    "stats.won": "Won",
    "stats.net": "Net",
    "stats.biggest": "Biggest single win",
    "stats.topup": "Top up chips (+200)",
    "stats.reset": "Reset everything",

    "howto.title": "How it works",
    "howto.1.title": "The bet disappears first",
    "howto.1.body":
      "Every spin costs your bet – immediately, irrevocably. Only then does chance decide whether anything comes back.",
    "howto.2.title": "The odds are open",
    "howto.2.body":
      "The slots pay out about 87.5 % of bets on average, roulette about 97.3 %. The rest stays with the house.",
    "howto.3.title": "Spinning more doesn't help",
    "howto.3.body":
      "Every spin is independent. There is no hot machine and no number that is \u201Cdue\u201D – even if it feels that way.",
    "howto.4.title": "Chasing losses costs the most",
    "howto.4.body":
      "Doubling your bet after a loss gets you broke faster than flat betting. That's maths, not bad luck.",

    "footer.legal":
      "<strong>Play money only.</strong> This game has no real-money mode: no deposits, no purchases, no payouts. Every chip is made up.",
    "footer.help":
      "If gambling is a real-life issue for you, help is available – in Germany from the Federal Centre for Health Education on <span class=\"nowrap\">0800 137 27 00</span> (free, anonymous).",

    "theme.light": "Light",
    "theme.dark": "Dark",
    "theme.toLight": "Switch to light mode",
    "theme.toDark": "Switch to dark mode",
    "theme.oledOn": "Turn on true black",
    "theme.oledOff": "Back to the dark theme",

    "rank.jack": "J",
    "rank.queen": "Q",
    "unit.chips": "chips",

    "toast.notEnough": "Not enough chips. Bet less or top up.",
    "toast.win": "Win: +{amount} chips",
    "topup.limit": "Top-up only works below {limit} chips.",
    "topup.done": "+{amount} chips. Don't take it for real money.",
    "reset.confirm": "Reset balance, stats and pets to the starting values?",
    "reset.done": "All reset. Fresh play money.",

    "cheat.empty": "Enter a code first.",
    "cheat.unknown": "\u201C{code}\u201D is not a code.",
    "cheat.redeemed": "{label} – redeemed.",
    "cheat.credited": "{label} credited.",
    "cheat.zeroDone": "Balance at 0. Now it gets serious.",
    "cheat.zeroToast": "Balance emptied.",
    "cheat.luckDone": "Luck is running – for 2 minutes.",
    "cheat.luckToast": "🍀 +75 % luck for 2 minutes.",
    "cheat.codes.geld": "+1,000 chips",
    "cheat.codes.reich": "+10,000 chips",
    "cheat.codes.alles": "+100,000 chips",
    "cheat.codes.null": "Balance to 0",
    "cheat.codes.luck": "+75 % luck for 2 minutes",
    "cheat.codes.dealer": "Secret game",
    "cheat.codes.max": "Infinite chips",
    "cheat.maxDone": "The host is called Max. Balance: ∞.",
    "cheat.maxToast": "∞ chips – forever.",
    "poker.push": "{hand} – bet returned ({bet} chips).",
  },

  fr: {
    "page.title": "How To Gamble – Casino de jeu fictif",
    "page.description":
      "How To Gamble : machines à sous et roulette dans le navigateur, avec des jetons sortis de nulle part. Pas d'argent réel, pas de dépôt, pas de gain.",

    "intro.eyebrow": "Casino de jeu fictif · argent fictif uniquement",
    "intro.tagline":
      "Six jeux, une cagnotte sortie de nulle part. La banque gagne toujours à la fin – tu peux quand même jouer.",
    "intro.start": "Prendre des jetons & jouer",
    "intro.note": "1 000 jetons de départ · sans inscription · sans dépôt",
    "lang.label": "Langue",

    "cheat.label": "Code secret",
    "cheat.placeholder": "Saisir un code",
    "cheat.submit": "Valider",
    "cheat.hint": "Code inconnu ? Essaie GELD.",
    "cheat.title": "Codes secrets",
    "cheat.open": "Afficher les codes secrets",
    "cheat.close": "Masquer les codes secrets",

    "brand.home": "Retour à l'écran d'accueil",
    "wallet.label": "Solde",
    "wallet.unit": "jetons",

    "hero.title": "Comment <em>perdre</em> – et quand même s'amuser.",
    "hero.lede":
      "Six jeux, des cotes affichées, une cagnotte sortie de nulle part. Mise des jetons qui ne valent rien et découvre combien de temps ils tiennent. La banque gagne toujours à la fin – c'est le principe.",

    "tabs.slots": "🎰 Machines",
    "tabs.roulette": "🎡 Roulette",
    "tabs.blackjack": "🃏 Blackjack",
    "tabs.poker": "♠ Poker",
    "tabs.horses": "🏇 Courses",
    "tabs.rr": "💀 Roulette russe",
    "tabs.pets": "🐾 Pets",
    "tabs.stats": "📊 Stats",

    "stake.label": "Mise",

    "slots.title": "Rouleaux de la chance",
    "slots.desc":
      "Trois symboles identiques paient. Deux symboles identiques rapportent 1,1× – un petit gain. Tout le reste est perdu.",
    "slots.spin": "Tourner",
    "slots.ready": "Prêt. Choisis une mise, puis tourne.",
    "slots.spinning": "Les rouleaux tournent …",
    "slots.triple": "Trois {symbol} – {payout} jetons rendus ! (+{net})",
    "slots.pairMsg": "Deux identiques – {payout} jetons (1,1×).",
    "slots.loss": "Rien. −{amount} jetons.",
    "paytable.title": "Paiement par mise",
    "slots.pair": "deux identiques",
    "slots.pairValue": "1,1× (petit gain)",

    "roulette.title": "Roulette",
    "roulette.desc":
      "37 cases, une bille. Les chances simples paient 2×, un numéro plein 36×.",
    "roulette.recent": "Derniers numéros",
    "roulette.choose": "Choisis une case pour ta mise.",
    "roulette.selectionHtml":
      "Ta mise : <strong>{label}</strong> · {bet} jetons · paiement {mult}×",
    "roulette.needBet": "Choisis d'abord une case.",
    "roulette.rolling": "La bille tourne …",
    "roulette.winHtml":
      "<strong>{n}</strong> ({color}) – {bet} gagne : <strong>+{net}</strong> jetons.",
    "roulette.lossHtml":
      "<strong>{n}</strong> ({color}) – {bet} perd : −{amount} jetons.",
    "roulette.numberAria": "Numéro {n} {color}",

    "bet.red": "Rouge",
    "bet.black": "Noir",
    "bet.even": "Pair",
    "bet.odd": "Impair",
    "bet.low": "1 – 18",
    "bet.high": "19 – 36",
    "bet.number": "Numéro {n}",

    "color.red": "rouge",
    "color.black": "noir",
    "color.green": "vert",

    "blackjack.title": "Blackjack",
    "blackjack.desc":
      "Approche-toi de 21 sans dépasser, plus près que la banque. Un blackjack paie 3:2, une égalité rend la mise.",
    "blackjack.dealer": "Banque",
    "blackjack.player": "Toi",
    "blackjack.hit": "Carte",
    "blackjack.stand": "Rester",
    "blackjack.deal": "Donner",
    "blackjack.ready": "Prêt. Choisis une mise et fais donner.",
    "blackjack.turn": "À toi : une carte ou tu restes ?",
    "blackjack.bust": "Dépassé avec {points}. −{amount} jetons.",
    "blackjack.bothBlackjack":
      "Blackjack contre blackjack – égalité, {bet} jetons rendus.",
    "blackjack.playerBlackjack": "Blackjack ! +{net} jetons.",
    "blackjack.dealerBlackjack": "La banque a un blackjack. −{amount} jetons.",
    "blackjack.dealerBust": "La banque dépasse avec {points}. +{bet} jetons.",
    "blackjack.win": "{player} contre {dealer} – gagné. +{bet} jetons.",
    "blackjack.push": "{player} contre {dealer} – égalité, mise rendue.",
    "blackjack.loss": "{player} contre {dealer} – perdu. −{bet} jetons.",

    "poker.title": "Poker",
    "poker.desc":
      "Five-card draw contre la table de paiement : clique les cartes à garder, puis échange le reste. Une paire de valets ou mieux paie.",
    "poker.draw": "Échanger",
    "poker.deal": "Donner",
    "poker.ready": "Prêt. Choisis une mise et fais donner.",
    "poker.holdPrompt": "Clique les cartes à garder – puis échange.",
    "poker.winMsg": "{hand} – {mult}×, +{net} jetons.",
    "poker.loss": "Rien là-dedans. −{bet} jetons.",
    "poker.held": "GARDER",
    "poker.hold": "garder",
    "poker.discard": "échanger",

    "poker.hand.royal": "Quinte royale",
    "poker.hand.straightFlush": "Quinte flush",
    "poker.hand.four": "Carré",
    "poker.hand.fullHouse": "Full",
    "poker.hand.flush": "Couleur",
    "poker.hand.straight": "Quinte",
    "poker.hand.three": "Brelan",
    "poker.hand.twoPair": "Deux paires",
    "poker.hand.jacks": "Paire de valets ou mieux",

    "horses.title": "Courses de chevaux",
    "horses.desc":
      "Cinq chevaux avec des cotes fixes de bookmaker. Moins une victoire est probable, plus la cote est haute : 2,6× signifie qu'une mise de 25 jetons en rend 65. En moyenne, 90 % des mises reviennent.",
    "horses.step1": "Choisir un cheval",
    "horses.step2": "Miser",
    "horses.step3": "Lancer la course",
    "horses.start": "Lancer la course",
    "horses.pick": "Choisis un cheval.",
    "horses.needPick": "Choisis d'abord un cheval.",
    "horses.running": "Et c'est parti …",
    "horses.chance": "{pct} % de chance",
    "horses.odds": "cote {odds}×",
    "horses.startLine": "Départ",
    "horses.finishLine": "Arrivée",
    "horses.previewIdle":
      "Aucun cheval choisi. Une cote basse, c'est le favori ; une cote haute, une victoire rare mais un plus gros retour.",
    "horses.preview":
      "{horse} · mise {bet} : {payout} jetons rendus (gain +{net}). {pct} % de chance.",
    "horses.winMsg": "{horse} gagne – c'était ton cheval. {payout} jetons rendus, +{net} de gain.",
    "horses.lossMsg": "{horse} gagne. {pick} n'était pas le bon : −{bet} jetons.",

    "rr.title": "Roulette russe",
    "rr.desc":
      "Six chambres, une balle. Chaque pression sur la détente paie plus – tant que ça ne fait que cliquer. Un bang coûte toute la mise, et tu peux encaisser quand tu veux.",
    "rr.pull": "Appuyer sur la détente",
    "rr.cashout": "Encaisser",
    "rr.ready": "Prêt. Choisis une mise, puis appuie.",
    "rr.safe": "Clic. Encore {left} chambres – l'encaissement est à {mult}×.",
    "rr.last": "Clic. Une chambre reste, et la balle est dedans. Encaisse maintenant.",
    "rr.death": "Bang. −{bet} jetons. Nouveau barillet, nouvelle chance.",
    "rr.deathToast": "Bang. La mise est perdue.",
    "rr.cashMsg": "Encaissé : {payout} jetons (+{net}).",
    "rr.offer": "Encaissement : {amount} jetons",

    "honor.title": "Ehrengamer",
    "honor.aria": "Titre : Ehrengamer",
    "honor.bannerKicker": "Titre débloqué",
    "honor.bannerNote": "Difficulté réglable dans l’onglet Statistiques.",
    "cheat.codes.eastcoaster": "Titre « Ehrengamer » + difficulté",
    "cheat.honorDone": "Titre débloqué : Ehrengamer. La difficulté Hyper est maintenant disponible.",
    "cheat.honorToast": "🏅 Ehrengamer – difficulté débloquée.",
    "difficulty.title": "Difficulté",
    "difficulty.easy": "Facile",
    "difficulty.normal": "Normale",
    "difficulty.hard": "Difficile",
    "difficulty.hint": "Chaque gain ×{factor} – pour tous les jeux.",
    "difficulty.hyper": "Hyper",
    "difficulty.changed": "Difficulté : {level} (×{factor}).",
    "honor.drop": "Retirer Ehrengamer",
    "honor.dropConfirm":
      "Retirer Ehrengamer ? La bannière, le badge et la difficulté disparaissent. Le code secret débloque tout à nouveau.",
    "honor.dropped": "Ehrengamer retiré. Le code secret le débloque à nouveau.",
    "changelog.title": "Historique des versions",
    "changelog.note": "Les plus récentes d’abord",
    "changelog.current": "actuelle",
    "changelog.v14_3_0.notes":
      "Vue notes allégée : une seule grille au lieu de cadres imbriqués, moins d’icônes dans la barre d’outils, même apparence.",
    "changelog.v14_3_1.notes":
      "Le bouton panique affiche maintenant ta capture d’écran en plein écran – brute et sans recadrage, avec une flèche de retour en haut à gauche.",
    "changelog.v14_2_2.secret":
      "Les déblocages secrets restent entièrement cachés jusqu’à la saisie de leur code.",
    "changelog.v14_2_1.horses":
      "Courses de chevaux retravaillées : chance et cote par cheval, gain affiché avant le départ, ligne de départ et d’arrivée, cheval mis en évidence.",
    "changelog.v14_2_1.lever":
      "Machines à sous : le levier bouge visiblement même avec les animations réduites.",
    "changelog.v14_2.drop": "Nouveau bouton « Retirer Ehrengamer » dans l’onglet Statistiques ; la difficulté repasse à Normale.",
    "changelog.v14_2.history": "Historique des versions dans l’onglet Statistiques, à partir de la v14.1.",
    "changelog.v14_2.titles":
      "Cinq nouveaux titres, de Débutant à Dieu, et l’onglet « Titres » pour en choisir un.",
    "changelog.v14_2.hyper":
      "La difficulté est libre pour tous ; Ehrengamer débloque le niveau Hyper.",
    "tabs.titles": "🏅 Titres",
    "stats.streak": "Série de gains",
    "titles.title": "Tes titres",
    "titles.desc":
      "Les titres se débloquent avec des jetons et des séries de gains. Ton choix apparaît dans l’en-tête et la bannière.",
    "titles.note": "Un titre débloqué reste acquis, même si le solde redescend.",
    "titles.none": "Aucun titre",
    "titles.equip": "Afficher",
    "titles.active": "Actif",
    "titles.locked": "Verrouillé",
    "titles.progress": "Série : {n} gains",
    "title.anfaenger": "Débutant",
    "title.erfahrener": "Confirmé",
    "title.profi": "Pro",
    "title.hustler": "Hustler",
    "title.gott": "Dieu",
    "title.req.anfaenger": "2 000 jetons sur le compte",
    "title.req.erfahrener": "10 gains de suite",
    "title.req.profi": "5 000 jetons sur le compte",
    "title.req.hustler": "10 gains de suite et 5 000 jetons",
    "title.req.gott": "10 000 jetons sur le compte",
    "title.req.ehrengamer": "Code secret",
    "title.unlocked": "Titre débloqué : {titles}",
    "title.selected": "Titre actif : {title}",
    "title.cleared": "Aucun titre sélectionné.",
    "title.activeKicker": "Titre actif",
    "title.bannerNote": "À changer dans l’onglet « Titres ».",
    "title.aria": "Titre : {title}",
    "changelog.v14_1.rr": "Roulette russe : la balle est déjà dans le premier barillet dans 30 % des manches.",
    "changelog.v14_1.honor": "Titre « Ehrengamer » avec bannière, badge et trois niveaux de difficulté.",
    "changelog.v14_1.i18n": "Tous les nouveaux textes en allemand, anglais, français et russe.",
    "pets.title": "Pets porte-bonheur",
    "pets.desc":
      "Un tour de roue coûte des jetons et rapporte un pet. Chaque pet donne un bonus – plus le bonus est fort, plus le pet est rare.",
    "pets.spin": "Tourner ({cost} jetons)",
    "pets.costLabel": "Prix",
    "pets.ready": "Prêt. Tourne la roue et récupère un pet.",
    "pets.odds": "Commun 60 % · Rare 25 % · Épique 12 % · Légendaire 3 %",
    "pets.luckNote": "La chance te donne une seconde chance aux machines, à la roulette et aux courses.",
    "pets.spinning": "La roue tourne …",
    "pets.won": "{emoji} {name} ({rarity}) – {effect}",
    "pets.wonToast": "{name} est à toi !",
    "pets.duplicate": "Tu avais déjà {name} – {amount} jetons rendus.",
    "pets.notEnough": "Un tour coûte {cost} jetons.",
    "pets.collection": "Collection",
    "pets.equip": "Équiper",
    "pets.active": "Actif",
    "pets.equipped": "{name} est maintenant actif.",
    "pets.boostLine": "Actif : {name} – {effect}",
    "pets.noPet": "Aucun pet actif pour l'instant.",
    "pets.open": "Ouvrir les pets",
    "pets.close": "Fermer l'inventaire",
    "pets.inventory": "Tes pets",
    "pets.inventoryHint": "Choisis le pet qui t'accompagne.",
    "pets.inventoryCount": "{count} sur {total} collectionnés",
    "pets.noPetYet": "Tu n'as pas encore de pet. Tourne la roue.",
    "pets.effect.win": "+{value} % sur chaque gain",
    "pets.effect.luck": "+{value} % de chance (seconde chance)",
    "pets.rarity.common": "Commun",
    "pets.rarity.rare": "Rare",
    "pets.rarity.epic": "Épique",
    "pets.rarity.legendary": "Légendaire",

    "horse.1": "P'tit Sucre",
    "horse.2": "Vent de brume",
    "horse.3": "Grappa",
    "horse.4": "Fer-à-cheval Henri",
    "horse.5": "Dernier tour",

    "dealer.title": "La salle du dealer",
    "dealer.desc":
      "La salle derrière le code : mêmes rouleaux, mais chaque gain compte dix fois plus. Tu joues avec le solde en haut.",
    "dealer.spin": "Tourner",
    "dealer.ready": "Prêt. Paiement décuplé, mêmes rouleaux.",
    "dealer.spinning": "Le grand rouleau tourne …",
    "dealer.winMsg": "{reels} – {payout} jetons, décuplé ! (+{net})",
    "dealer.loss": "Rien. −{amount} jetons.",
    "dealer.toast": "Salle du dealer : +{net} jetons",
    "dealer.already": "Le dealer t'attend déjà.",
    "dealer.unlocked": "Le dealer ouvre sa porte …",

    "stats.title": "Ton bilan",
    "stats.desc":
      "Tous les chiffres depuis la dernière remise à zéro – enregistrés dans ce navigateur.",
    "stats.balance": "Solde",
    "stats.rounds": "Manches",
    "stats.wagered": "Misé",
    "stats.won": "Gagné",
    "stats.net": "Bilan",
    "stats.biggest": "Plus gros gain",
    "stats.topup": "Recharger des jetons (+200)",
    "stats.reset": "Tout réinitialiser",

    "howto.title": "Comment ça marche",
    "howto.1.title": "La mise disparaît d'abord",
    "howto.1.body":
      "Chaque tour coûte ta mise – tout de suite, sans retour. Ensuite seulement, le hasard décide si quelque chose revient.",
    "howto.2.title": "Les cotes sont affichées",
    "howto.2.body":
      "Les machines paient en moyenne environ 87,5 % des mises, la roulette environ 97,3 %. Le reste va à la banque.",
    "howto.3.title": "Tourner plus n'aide pas",
    "howto.3.body":
      "Chaque tour est indépendant. Il n'y a pas de machine chaude ni de numéro « en retard » – même si ça en a l'air.",
    "howto.4.title": "Courir après ses pertes coûte le plus cher",
    "howto.4.body":
      "Doubler sa mise après une perte mène à la ruine plus vite qu'une mise constante. C'est des maths, pas de la malchance.",

    "footer.legal":
      "<strong>Argent fictif uniquement.</strong> Ce jeu n'a pas de mode argent réel : aucun dépôt, aucun achat, aucun paiement. Tous les jetons sont inventés.",
    "footer.help":
      "Si le jeu d'argent est un sujet dans ta vie, il existe de l'aide – en Allemagne, le Centre fédéral d'éducation pour la santé au <span class=\"nowrap\">0800 137 27 00</span> (gratuit, anonyme).",

    "theme.light": "Clair",
    "theme.dark": "Sombre",
    "theme.toLight": "Passer au thème clair",
    "theme.toDark": "Passer au thème sombre",
    "theme.oledOn": "Activer le noir pur",
    "theme.oledOff": "Revenir au thème sombre",

    "rank.jack": "V",
    "rank.queen": "D",
    "unit.chips": "jetons",

    "toast.notEnough": "Pas assez de jetons. Mise moins ou recharge.",
    "toast.win": "Gain : +{amount} jetons",
    "topup.limit": "La recharge ne marche qu'en dessous de {limit} jetons.",
    "topup.done": "+{amount} jetons. À ne pas prendre pour de l'argent réel.",
    "reset.confirm": "Remettre le solde, les stats et les pets aux valeurs de départ ?",
    "reset.done": "Tout est réinitialisé. De l'argent fictif tout neuf.",

    "cheat.empty": "Entre d'abord un code.",
    "cheat.unknown": "« {code} » n'est pas un code.",
    "cheat.redeemed": "{label} – validé.",
    "cheat.credited": "{label} crédité.",
    "cheat.zeroDone": "Solde à 0. Maintenant ça devient sérieux.",
    "cheat.zeroToast": "Solde vidé.",
    "cheat.luckDone": "La chance tourne – pendant 2 minutes.",
    "cheat.luckToast": "🍀 +75 % de chance pendant 2 minutes.",
    "cheat.codes.geld": "+1 000 jetons",
    "cheat.codes.reich": "+10 000 jetons",
    "cheat.codes.alles": "+100 000 jetons",
    "cheat.codes.null": "Solde à 0",
    "cheat.codes.luck": "+75 % de chance pendant 2 minutes",
    "cheat.codes.dealer": "Jeu secret",
    "cheat.codes.max": "Jetons infinis",
    "cheat.maxDone": "L'hôte s'appelle Max. Solde : ∞.",
    "cheat.maxToast": "∞ jetons – pour toujours.",
    "poker.push": "{hand} – mise rendue ({bet} jetons).",
  },

  ru: {
    "page.title": "How To Gamble – казино на игровые фишки",
    "page.description":
      "How To Gamble: слоты и рулетка в браузере на фишки из воздуха. Без реальных денег, без депозитов и выплат.",

    "intro.eyebrow": "Казино на игровые фишки · без реальных денег",
    "intro.tagline":
      "Шесть игр, банк из воздуха. В итоге казино всегда выигрывает – но играть всё равно можно.",
    "intro.start": "Взять фишки и играть",
    "intro.note": "1 000 фишек на старте · без регистрации · без депозита",
    "lang.label": "Язык",

    "cheat.label": "Чит-код",
    "cheat.placeholder": "Введите код",
    "cheat.submit": "Применить",
    "cheat.hint": "Не знаешь код? Попробуй GELD.",
    "cheat.title": "Чит-коды",
    "cheat.open": "Показать чит-коды",
    "cheat.close": "Скрыть чит-коды",

    "brand.home": "Назад на стартовый экран",
    "wallet.label": "Баланс",
    "wallet.unit": "фишек",

    "hero.title": "Как <em>проигрывать</em> – и всё равно получать удовольствие.",
    "hero.lede":
      "Шесть игр, открытые коэффициенты, банк из воздуха. Ставь фишки, которые ничего не стоят, и узнай, на сколько их хватит. В итоге казино всегда выигрывает – в этом и смысл.",

    "tabs.slots": "🎰 Слоты",
    "tabs.roulette": "🎡 Рулетка",
    "tabs.blackjack": "🃏 Блэкджек",
    "tabs.poker": "♠ Покер",
    "tabs.horses": "🏇 Скачки",
    "tabs.rr": "💀 Русская рулетка",
    "tabs.pets": "🐾 Питомцы",
    "tabs.stats": "📊 Статистика",

    "stake.label": "Ставка",

    "slots.title": "Барабаны удачи",
    "slots.desc":
      "Три одинаковых символа платят. Два одинаковых дают 1,1× – небольшой выигрыш. Всё остальное исчезает.",
    "slots.spin": "Крутить",
    "slots.ready": "Готово. Выбери ставку и крути.",
    "slots.spinning": "Барабаны крутятся …",
    "slots.triple": "Три {symbol} – {payout} фишек возвращается! (+{net})",
    "slots.pairMsg": "Два одинаковых – {payout} фишек (1,1×).",
    "slots.loss": "Пусто. −{amount} фишек.",
    "paytable.title": "Выплата за ставку",
    "slots.pair": "два одинаковых",
    "slots.pairValue": "1,1× (небольшой выигрыш)",

    "roulette.title": "Рулетка",
    "roulette.desc":
      "37 секторов, один шарик. Равные шансы платят 2×, одно число – 36×.",
    "roulette.recent": "Последние числа",
    "roulette.choose": "Выбери поле для ставки.",
    "roulette.selectionHtml":
      "Твоя ставка: <strong>{label}</strong> · {bet} фишек · выплата {mult}×",
    "roulette.needBet": "Сначала выбери поле.",
    "roulette.rolling": "Шарик бежит …",
    "roulette.winHtml":
      "<strong>{n}</strong> ({color}) – {bet} выигрывает: <strong>+{net}</strong> фишек.",
    "roulette.lossHtml":
      "<strong>{n}</strong> ({color}) – {bet} проигрывает: −{amount} фишек.",
    "roulette.numberAria": "Число {n} {color}",

    "bet.red": "Красное",
    "bet.black": "Чёрное",
    "bet.even": "Чёт",
    "bet.odd": "Нечет",
    "bet.low": "1 – 18",
    "bet.high": "19 – 36",
    "bet.number": "Число {n}",

    "color.red": "красное",
    "color.black": "чёрное",
    "color.green": "зелёное",

    "blackjack.title": "Блэкджек",
    "blackjack.desc":
      "Набери больше, чем банк, но не больше 21. Блэкджек платит 3:2, при равенстве ставка возвращается.",
    "blackjack.dealer": "Банк",
    "blackjack.player": "Ты",
    "blackjack.hit": "Карту",
    "blackjack.stand": "Хватит",
    "blackjack.deal": "Раздать",
    "blackjack.ready": "Готово. Выбери ставку и раздай.",
    "blackjack.turn": "Твой ход: взять карту или остановиться?",
    "blackjack.bust": "Перебор: {points}. −{amount} фишек.",
    "blackjack.bothBlackjack":
      "Блэкджек против блэкджека – ничья, {bet} фишек возвращается.",
    "blackjack.playerBlackjack": "Блэкджек! +{net} фишек.",
    "blackjack.dealerBlackjack": "У банка блэкджек. −{amount} фишек.",
    "blackjack.dealerBust": "У банка перебор: {points}. +{bet} фишек.",
    "blackjack.win": "{player} против {dealer} – победа. +{bet} фишек.",
    "blackjack.push": "{player} против {dealer} – ничья, ставка возвращается.",
    "blackjack.loss": "{player} против {dealer} – проигрыш. −{bet} фишек.",

    "poker.title": "Покер",
    "poker.desc":
      "Five-card draw по таблице выплат: нажми на карты, которые оставляешь, остальные обменяй. Пара валетов и выше платит.",
    "poker.draw": "Обмен",
    "poker.deal": "Раздать",
    "poker.ready": "Готово. Выбери ставку и раздай.",
    "poker.holdPrompt": "Нажми на карты, которые оставляешь, – потом обменяй остальные.",
    "poker.winMsg": "{hand} – {mult}×, +{net} фишек.",
    "poker.loss": "Ничего. −{bet} фишек.",
    "poker.held": "ДЕРЖАТЬ",
    "poker.hold": "держать",
    "poker.discard": "менять",

    "poker.hand.royal": "Роял-флеш",
    "poker.hand.straightFlush": "Стрит-флеш",
    "poker.hand.four": "Каре",
    "poker.hand.fullHouse": "Фулл-хаус",
    "poker.hand.flush": "Флеш",
    "poker.hand.straight": "Стрит",
    "poker.hand.three": "Тройка",
    "poker.hand.twoPair": "Две пары",
    "poker.hand.jacks": "Пара валетов и выше",

    "horses.title": "Скачки",
    "horses.desc":
      "Пять лошадей с фиксированными букмекерскими коэффициентами. Чем меньше шанс победы, тем выше коэффициент: 2,6× значит, что ставка в 25 фишек вернёт 65. В среднем возвращается 90 % всех ставок.",
    "horses.step1": "Выбрать лошадь",
    "horses.step2": "Сделать ставку",
    "horses.step3": "Начать заезд",
    "horses.start": "Начать заезд",
    "horses.pick": "Выбери лошадь.",
    "horses.needPick": "Сначала выбери лошадь.",
    "horses.running": "И они пошли …",
    "horses.chance": "шанс {pct} %",
    "horses.odds": "коэффициент {odds}×",
    "horses.startLine": "Старт",
    "horses.finishLine": "Финиш",
    "horses.previewIdle":
      "Лошадь ещё не выбрана. Низкий коэффициент — фаворит, высокий — редкая победа, но больше возврат.",
    "horses.preview":
      "{horse} · ставка {bet}: вернётся {payout} фишек (выигрыш +{net}). Шанс {pct} %.",
    "horses.winMsg": "{horse} побеждает – это твоя лошадь. {payout} фишек возвращается, +{net} выигрыш.",
    "horses.lossMsg": "{horse} побеждает. {pick} не угадала: −{bet} фишек.",

    "rr.title": "Русская рулетка",
    "rr.desc":
      "Шесть гнёзд, один патрон. Каждый спуск курка платит больше – пока слышно только щелчок. Выстрел забирает всю ставку, а забрать выигрыш можно в любой момент.",
    "rr.pull": "Спустить курок",
    "rr.cashout": "Забрать",
    "rr.ready": "Готово. Выбери ставку и спусти курок.",
    "rr.safe": "Щелчок. Осталось гнёзд: {left} – выплата {mult}×.",
    "rr.last": "Щелчок. Осталось одно гнездо, и патрон в нём. Забирай сейчас.",
    "rr.death": "Выстрел. −{bet} фишек. Новый барабан, новая удача.",
    "rr.deathToast": "Выстрел. Ставка потеряна.",
    "rr.cashMsg": "Забрано: {payout} фишек (+{net}).",
    "rr.offer": "К выплате: {amount} фишек",

    "honor.title": "Ehrengamer",
    "honor.aria": "Титул: Ehrengamer",
    "honor.bannerKicker": "Титул получен",
    "honor.bannerNote": "Сложность настраивается во вкладке «Статистика».",
    "cheat.codes.eastcoaster": "Титул «Ehrengamer» + сложность",
    "cheat.honorDone": "Титул открыт: Ehrengamer. Теперь доступна сложность «Hyper».",
    "cheat.honorToast": "🏅 Ehrengamer – сложность открыта.",
    "difficulty.title": "Сложность",
    "difficulty.easy": "Легко",
    "difficulty.normal": "Обычно",
    "difficulty.hard": "Сложно",
    "difficulty.hint": "Каждый выигрыш ×{factor} – для всех игр.",
    "difficulty.hyper": "Hyper",
    "difficulty.changed": "Сложность: {level} (×{factor}).",
    "honor.drop": "Снять Ehrengamer",
    "honor.dropConfirm":
      "Снять Ehrengamer? Баннер, значок и настройка сложности исчезнут. Секретный код откроет всё снова.",
    "honor.dropped": "Ehrengamer снят. Секретный код откроет его снова.",
    "changelog.title": "История версий",
    "changelog.note": "Сначала новые",
    "changelog.current": "текущая",
    "changelog.v14_3_0.notes":
      "Экран заметок упрощён: одна сетка вместо вложенных рамок, меньше значков на панели, внешний вид прежний.",
    "changelog.v14_3_1.notes":
      "Кнопка паники теперь показывает твой скриншот на весь экран — как есть, без обрезки, со стрелкой назад в левом верхнем углу.",
    "changelog.v14_2_2.secret":
      "Секретные разблокировки полностью скрыты до ввода их кода.",
    "changelog.v14_2_1.horses":
      "Скачки переработаны: шанс и коэффициент у каждой лошади, выплата до старта, линия старта и финиша, подсветка выбранной лошади.",
    "changelog.v14_2_1.lever": "Слоты: рычаг теперь заметно двигается и при уменьшенной анимации.",
    "changelog.v14_2.drop": "Новая кнопка «Снять Ehrengamer» во вкладке «Статистика»; сложность снова «Обычно».",
    "changelog.v14_2.history": "История версий во вкладке «Статистика», начиная с v14.1.",
    "changelog.v14_2.titles":
      "Пять новых титулов от Новичка до Гота и вкладка «Титулы» для выбора.",
    "changelog.v14_2.hyper":
      "Сложность теперь доступна без титула; Ehrengamer открывает уровень «Hyper».",
    "tabs.titles": "🏅 Титулы",
    "stats.streak": "Побед подряд",
    "titles.title": "Твои титулы",
    "titles.desc":
      "Титулы открываются за фишки и серии побед. Выбранный титул видно в шапке и на баннере.",
    "titles.note": "Открытый титул остаётся, даже если фишек снова станет меньше.",
    "titles.none": "Без титула",
    "titles.equip": "Показать",
    "titles.active": "Активен",
    "titles.locked": "Закрыт",
    "titles.progress": "Серия: {n} побед",
    "title.anfaenger": "Новичок",
    "title.erfahrener": "Опытный",
    "title.profi": "Профи",
    "title.hustler": "Хастлер",
    "title.gott": "Гот",
    "title.req.anfaenger": "2 000 фишек на счету",
    "title.req.erfahrener": "10 побед подряд",
    "title.req.profi": "5 000 фишек на счету",
    "title.req.hustler": "10 побед подряд и 5 000 фишек",
    "title.req.gott": "10 000 фишек на счету",
    "title.req.ehrengamer": "Секретный код",
    "title.unlocked": "Титул открыт: {titles}",
    "title.selected": "Титул активен: {title}",
    "title.cleared": "Титул не выбран.",
    "title.activeKicker": "Активный титул",
    "title.bannerNote": "Меняется во вкладке «Титулы».",
    "title.aria": "Титул: {title}",
    "changelog.v14_1.rr": "Русская рулетка: в 30 % раундов патрон уже в первом гнезде.",
    "changelog.v14_1.honor": "Титул «Ehrengamer» с баннером, значком и тремя уровнями сложности.",
    "changelog.v14_1.i18n": "Все новые тексты на немецком, английском, французском и русском.",
    "pets.title": "Питомцы удачи",
    "pets.desc":
      "Один прокрут колеса стоит фишек и приносит питомца. Каждый питомец даёт бонус – чем сильнее бонус, тем реже он выпадает.",
    "pets.spin": "Крутить ({cost} фишек)",
    "pets.costLabel": "Цена",
    "pets.ready": "Готово. Крути колесо и забирай питомца.",
    "pets.odds": "Обычный 60 % · Редкий 25 % · Эпический 12 % · Легендарный 3 %",
    "pets.luckNote": "Удача даёт вторую попытку в слотах, рулетке и на скачках.",
    "pets.spinning": "Колесо крутится …",
    "pets.won": "{emoji} {name} ({rarity}) – {effect}",
    "pets.wonToast": "{name} теперь твой!",
    "pets.duplicate": "{name} у тебя уже был – {amount} фишек назад.",
    "pets.notEnough": "Один прокрут стоит {cost} фишек.",
    "pets.collection": "Коллекция",
    "pets.equip": "Надеть",
    "pets.active": "Активен",
    "pets.equipped": "{name} теперь активен.",
    "pets.boostLine": "Активен: {name} – {effect}",
    "pets.noPet": "Пока нет активного питомца.",
    "pets.open": "Открыть питомцев",
    "pets.close": "Закрыть инвентарь",
    "pets.inventory": "Твои питомцы",
    "pets.inventoryHint": "Выбери питомца, который пойдёт с тобой.",
    "pets.inventoryCount": "Собрано {count} из {total}",
    "pets.noPetYet": "У тебя пока нет питомца. Крути колесо.",
    "pets.effect.win": "+{value} % к каждому выигрышу",
    "pets.effect.luck": "+{value} % удачи (вторая попытка)",
    "pets.rarity.common": "Обычный",
    "pets.rarity.rare": "Редкий",
    "pets.rarity.epic": "Эпический",
    "pets.rarity.legendary": "Легендарный",

    "horse.1": "Сахарок",
    "horse.2": "Туманный ветер",
    "horse.3": "Граппа",
    "horse.4": "Подкова Генрих",
    "horse.5": "Последний круг",

    "dealer.title": "Комната дилера",
    "dealer.desc":
      "Комната за кодом: те же барабаны, но каждый выигрыш считается десятикратно. Игра идёт с балансом сверху.",
    "dealer.spin": "Крутить",
    "dealer.ready": "Готово. Десятикратная выплата, те же барабаны.",
    "dealer.spinning": "Большой барабан крутится …",
    "dealer.winMsg": "{reels} – {payout} фишек, десятикратно! (+{net})",
    "dealer.loss": "Пусто. −{amount} фишек.",
    "dealer.toast": "Комната дилера: +{net} фишек",
    "dealer.already": "Дилер уже ждёт тебя.",
    "dealer.unlocked": "Дилер открывает дверь …",

    "stats.title": "Твой итог",
    "stats.desc": "Все цифры с последнего сброса – хранятся в этом браузере.",
    "stats.balance": "Баланс",
    "stats.rounds": "Раунды",
    "stats.wagered": "Поставлено",
    "stats.won": "Выиграно",
    "stats.net": "Итог",
    "stats.biggest": "Крупнейший выигрыш",
    "stats.topup": "Пополнить фишки (+200)",
    "stats.reset": "Сбросить всё",

    "howto.title": "Как это работает",
    "howto.1.title": "Ставка исчезает первой",
    "howto.1.body":
      "Каждый прокрут стоит ставки – сразу и безвозвратно. Только потом случай решает, вернётся ли что-то.",
    "howto.2.title": "Коэффициенты открыты",
    "howto.2.body":
      "Автоматы в среднем возвращают около 87,5 % ставок, рулетка – около 97,3 %. Остальное забирает казино.",
    "howto.3.title": "Больше крутить не помогает",
    "howto.3.body":
      "Каждый прокрут независим. Нет ни «горячего» автомата, ни числа, которое «должно» выпасть – даже если кажется иначе.",
    "howto.4.title": "Погоня за проигрышем стоит дороже всего",
    "howto.4.body":
      "Кто удваивает ставку после проигрыша, разоряется быстрее, чем при ровных ставках. Это математика, а не невезение.",

    "footer.legal":
      "<strong>Только игровые фишки.</strong> В этой игре нет режима реальных денег: ни депозитов, ни покупок, ни выплат. Все фишки выдуманы.",
    "footer.help":
      "Если азартные игры стали проблемой в реальной жизни, помощь есть – в Германии её оказывает Федеральный центр просвещения по вопросам здоровья: <span class=\"nowrap\">0800 137 27 00</span> (бесплатно, анонимно).",

    "theme.light": "Светлая",
    "theme.dark": "Тёмная",
    "theme.toLight": "Переключить на светлую тему",
    "theme.toDark": "Переключить на тёмную тему",
    "theme.oledOn": "Включить чистый чёрный",
    "theme.oledOff": "Вернуться к тёмной теме",

    "rank.jack": "В",
    "rank.queen": "Д",
    "unit.chips": "фишек",

    "toast.notEnough": "Недостаточно фишек. Уменьши ставку или пополни баланс.",
    "toast.win": "Выигрыш: +{amount} фишек",
    "topup.limit": "Пополнить можно, только если осталось меньше {limit} фишек.",
    "topup.done": "+{amount} фишек. Не принимай их за настоящие.",
    "reset.confirm": "Сбросить баланс, статистику и питомцев к начальным значениям?",
    "reset.done": "Всё сброшено. Свежие игровые фишки.",

    "cheat.empty": "Сначала введи код.",
    "cheat.unknown": "«{code}» – это не код.",
    "cheat.redeemed": "{label} – применено.",
    "cheat.credited": "{label} зачислено.",
    "cheat.zeroDone": "Баланс 0. Теперь всерьёз.",
    "cheat.zeroToast": "Баланс обнулён.",
    "cheat.luckDone": "Удача включена – на 2 минуты.",
    "cheat.luckToast": "🍀 +75 % удачи на 2 минуты.",
    "cheat.codes.geld": "+1 000 фишек",
    "cheat.codes.reich": "+10 000 фишек",
    "cheat.codes.alles": "+100 000 фишек",
    "cheat.codes.null": "Баланс на 0",
    "cheat.codes.luck": "+75 % удачи на 2 минуты",
    "cheat.codes.dealer": "Секретная игра",
    "cheat.codes.max": "Бесконечные фишки",
    "cheat.maxDone": "Хоста зовут Макс. Баланс: ∞.",
    "cheat.maxToast": "∞ фишек – навсегда.",
    "poker.push": "{hand} – ставка возвращается ({bet} фишек).",
  },
};

let currentLang = "de";

try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved && TRANSLATIONS[saved]) currentLang = saved;
} catch {
  /* Ohne Speicher startet das Spiel auf Deutsch. */
}

function getLang() {
  return currentLang;
}

function langLocale() {
  return LANG_LOCALES[currentLang] || LANG_LOCALES.de;
}

/** Übersetzt einen Schlüssel und setzt {platzhalter} ein. */
function t(key, vars) {
  const table = TRANSLATIONS[currentLang] || TRANSLATIONS.de;
  let text = table[key] ?? TRANSLATIONS.de[key] ?? key;

  if (vars) {
    for (const [name, value] of Object.entries(vars)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }

  return text;
}

function applyTranslations(root = document) {
  root.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  root.querySelectorAll("[data-i18n-html]").forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });

  root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  root.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  root.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
}

function updateLangButtons() {
  document.querySelectorAll("[data-lang]").forEach((button) => {
    const active = button.dataset.lang === currentLang;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang] || lang === currentLang) {
    if (TRANSLATIONS[lang]) updateLangButtons();
    return;
  }

  currentLang = lang;

  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {
    /* Die Sprachwahl ist optional, das Spiel läuft auch ohne Speicher. */
  }

  document.documentElement.lang = lang;
  document.title = t("page.title");

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", t("page.description"));

  applyTranslations(document);
  updateLangButtons();

  if (typeof window.onLanguageChange === "function") window.onLanguageChange();
}

function initI18n() {
  document.documentElement.lang = currentLang;
  document.title = t("page.title");

  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", t("page.description"));

  applyTranslations(document);
  updateLangButtons();

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });
}

initI18n();
