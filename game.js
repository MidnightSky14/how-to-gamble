"use strict";

/* ============================================================
   How To Gamble – Spiellogik
   Reines Browser-JavaScript, kein Build, keine Abhängigkeiten.
   Alle Chips sind Spielgeld.
   ============================================================ */

/* ---------- Konstanten ---------- */

const STORAGE_KEY = "how-to-gamble/v1";
const THEME_KEY = "how-to-gamble/theme";
const START_BALANCE = 1000;
const TOPUP_AMOUNT = 200;
const TOPUP_LIMIT = 10; // Nachfüllen erst, wenn weniger als das übrig ist

const SLOT_SYMBOLS = ["7", "💎", "⭐", "🔔", "🍋", "🍒"];
const SLOT_TRIPLE = { "7": 25, "💎": 20, "⭐": 10, "🔔": 5, "🍋": 3, "🍒": 2 };
const SLOT_PAIR = 1.1; // zwei gleiche: kleiner Gewinn

// Jackpot: dreimal die 7. Natürlich passiert das in 1 von 216 Drehen.
// Ein zusätzlicher Jackpot-Wurf (1 : 215) verdoppelt die Chance auf 1 : 108.
// Die Auszahlung ist dafür von 50× auf 25× halbiert – die Auszahlungsquote
// der Walze bleibt so bei 5/6, also 83,3 %. Zwei gleiche zahlen 1,1× statt
// 1× und heben die Quote auf 5/6 + 0,4167 · 0,1 ≈ 87,5 %.
const SLOT_COMBOS = SLOT_SYMBOLS.length ** 3;
const JACKPOT_UPGRADE_CHANCE = 1 / (SLOT_COMBOS - 1);
const JACKPOT_CHANCE = 1 / SLOT_COMBOS + (1 - 1 / SLOT_COMBOS) * JACKPOT_UPGRADE_CHANCE;
const BETS = [10, 25, 50, 100];

/* ---------- Pets ---------- */

const PET_SPIN_COST = 250;
const PET_DUPLICATE_REFUND = 100;

// Seltenheit bestimmt die Chance am Rad und wie stark der Bonus ist.
const PET_RARITY = {
  common: { weight: 60, color: "#5d6f66" },
  rare: { weight: 25, color: "#3f7fa6" },
  epic: { weight: 12, color: "#8a5fc0" },
  legendary: { weight: 3, color: "#c9922c" },
};

const PETS = [
  { id: "mimi", name: "Mimi", emoji: "🐱", rarity: "common", type: "win", value: 0.02 },
  { id: "nugget", name: "Nugget", emoji: "🐹", rarity: "common", type: "luck", value: 0.03 },
  { id: "foxy", name: "Foxy", emoji: "🦊", rarity: "rare", type: "win", value: 0.05 },
  { id: "luna", name: "Luna", emoji: "🦉", rarity: "rare", type: "luck", value: 0.06 },
  { id: "fenrir", name: "Fenrir", emoji: "🐺", rarity: "epic", type: "win", value: 0.1 },
  { id: "nyx", name: "Nyx", emoji: "🐈‍⬛", rarity: "epic", type: "luck", value: 0.12 },
  { id: "ignis", name: "Ignis", emoji: "🐉", rarity: "legendary", type: "win", value: 0.2 },
  { id: "aura", name: "Aura", emoji: "🦄", rarity: "legendary", type: "luck", value: 0.25 },
];

const RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

const EVEN_MONEY_BETS = [
  { key: "rot", labelKey: "bet.red", multiplier: 2, color: "red", test: (n) => RED_NUMBERS.has(n) },
  { key: "schwarz", labelKey: "bet.black", multiplier: 2, color: "black", test: (n) => n !== 0 && !RED_NUMBERS.has(n) },
  { key: "gerade", labelKey: "bet.even", multiplier: 2, test: (n) => n !== 0 && n % 2 === 0 },
  { key: "ungerade", labelKey: "bet.odd", multiplier: 2, test: (n) => n % 2 === 1 },
  { key: "niedrig", labelKey: "bet.low", multiplier: 2, test: (n) => n >= 1 && n <= 18 },
  { key: "hoch", labelKey: "bet.high", multiplier: 2, test: (n) => n >= 19 },
];

/* ---------- Zustand ---------- */

// Zahlen und Quoten folgen der gewählten Sprache.
const numberFormats = new Map();

function formatNumber(value) {
  const locale = langLocale();
  let formatter = numberFormats.get(locale);
  if (!formatter) {
    formatter = new Intl.NumberFormat(locale);
    numberFormats.set(locale, formatter);
  }
  return formatter.format(value);
}

const format = { format: formatNumber };

function formatOdds(value) {
  return new Intl.NumberFormat(langLocale(), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);
}

// Schwierigkeitsgrad: skaliert jede Auszahlung. Erst mit dem Titel
// „Ehrengamer“ einstellbar – vorher bleibt es bei „Normal“.
const DIFFICULTY_LEVELS = [
  { id: "easy", factor: 1.15, labelKey: "difficulty.easy" },
  { id: "normal", factor: 1, labelKey: "difficulty.normal" },
  { id: "hard", factor: 0.85, labelKey: "difficulty.hard" },
  // Hyper gehört zum Titel „Ehrengamer“ – die anderen Stufen sind frei.
  { id: "hyper", factor: 0.7, labelKey: "difficulty.hyper", requiresTitle: true },
];

function difficultyFactor() {
  const level = DIFFICULTY_LEVELS.find((item) => item.id === state.difficulty);
  if (!level) return 1;
  if (level.requiresTitle && !state.honorTitle) return 1;
  return level.factor;
}

// Versionsverlauf im Statistik-Tab, neueste zuerst. Die Texte stehen in
// i18n.js, damit die Liste in allen vier Sprachen erscheint.
const VERSION_HISTORY = [
  {
    version: "14.3.1",
    current: true,
    itemKeys: ["changelog.v14_3_1.notes"],
  },
  {
    version: "14.3.0",
    itemKeys: ["changelog.v14_3_0.notes"],
  },
  {
    version: "14.2.2",
    itemKeys: ["changelog.v14_2_2.secret"],
  },
  {
    version: "14.2.1",
    itemKeys: ["changelog.v14_2_1.horses", "changelog.v14_2_1.lever"],
  },
  {
    version: "14.2",
    itemKeys: [
      "changelog.v14_2.drop",
      "changelog.v14_2.history",
      "changelog.v14_2.titles",
      "changelog.v14_2.hyper",
    ],
  },
  {
    version: "14.1",
    itemKeys: ["changelog.v14_1.rr", "changelog.v14_1.honor", "changelog.v14_1.i18n"],
  },
];

// Diese Einträge verraten den geheimen Titel – sie erscheinen erst nach dem Code.
const SECRET_CHANGELOG_KEYS = new Set([
  "changelog.v14_2.drop",
  "changelog.v14_2.hyper",
  "changelog.v14_1.honor",
]);

// Titel: einmal freigeschaltet, bleiben sie erhalten – auch wenn das
// Guthaben wieder fällt. „Ehrengamer“ hängt weiter am geheimen Code.
const TITLES = [
  { id: "anfaenger", icon: "🌱", nameKey: "title.anfaenger", reqKey: "title.req.anfaenger" },
  { id: "erfahrener", icon: "🎯", nameKey: "title.erfahrener", reqKey: "title.req.erfahrener" },
  { id: "profi", icon: "💼", nameKey: "title.profi", reqKey: "title.req.profi" },
  { id: "hustler", icon: "🕶️", nameKey: "title.hustler", reqKey: "title.req.hustler" },
  { id: "gott", icon: "👑", nameKey: "title.gott", reqKey: "title.req.gott" },
  { id: "ehrengamer", icon: "🏅", nameKey: "honor.title", reqKey: "title.req.ehrengamer" },
];

const STREAK_TITLES = ["erfahrener", "hustler"];

function titleById(id) {
  return TITLES.find((title) => title.id === id) || null;
}

function titleUnlocked(id) {
  if (id === "ehrengamer") return Boolean(state.honorTitle);
  return Array.isArray(state.titles) && state.titles.includes(id);
}

function titleRequirementMet(id) {
  switch (id) {
    case "anfaenger":
      return state.balance >= 2000;
    case "erfahrener":
      return state.winStreak >= 10;
    case "profi":
      return state.balance >= 5000;
    case "hustler":
      return state.balance >= 5000 && state.winStreak >= 10;
    case "gott":
      return state.balance >= 10000;
    default:
      return false;
  }
}

function checkTitleUnlocks() {
  const fresh = TITLES.filter(
    (title) =>
      title.id !== "ehrengamer" &&
      !state.titles.includes(title.id) &&
      titleRequirementMet(title.id),
  );
  if (!fresh.length) return;
  fresh.forEach((title) => state.titles.push(title.id));
  saveState();
  const message = t("title.unlocked", { titles: fresh.map((title) => t(title.nameKey)).join(", ") });
  // Etwas später, damit der Gewinn-Toast der Runde nicht sofort überschrieben wird.
  window.setTimeout(() => toast(message), 2400);
}

function formatFactor(value) {
  return new Intl.NumberFormat(langLocale(), {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  }).format(value);
}

function defaultState() {
  return {
    balance: START_BALANCE,
    slotBet: 25,
    rouletteBet: 25,
    blackjackBet: 25,
    pokerBet: 25,
    horseBet: 25,
    horsePick: null,
    rrBet: 25,
    dealerBet: 100,
    dealerUnlocked: false,
    honorTitle: false,
    difficulty: "normal",
    titles: [],
    activeTitle: null,
    winStreak: 0,
    bestStreak: 0,
    pets: [],
    activePet: null,
    luckUntil: 0,
    selection: null, // { key, label, multiplier, test }
    rounds: 0,
    wagered: 0,
    won: 0,
    biggestWin: 0,
    recent: [],
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    if (!saved || typeof saved.balance !== "number") return defaultState();
    const state = { ...defaultState(), ...saved };
    // Eine gespeicherte Auswahl enthält keine Funktion – neu verknüpfen.
    state.selection = saved.selection ? findSelection(saved.selection.key) : null;
    if (!Number.isFinite(state.balance) || state.balance < 0) state.balance = START_BALANCE;
    // Unendlich lässt sich nicht als Zahl speichern – dafür gibt es das Flag.
    if (saved.infiniteBalance) state.balance = Number.POSITIVE_INFINITY;
    // Unbekannte Pet-IDs (ältere Stände) fallen raus, sonst bleibt alles.
    if (!Array.isArray(state.pets)) state.pets = [];
    state.pets = state.pets.filter((id) => PETS.some((pet) => pet.id === id));
    if (state.activePet && !state.pets.includes(state.activePet)) state.activePet = null;
    if (!DIFFICULTY_LEVELS.some((level) => level.id === state.difficulty)) state.difficulty = "normal";
    state.honorTitle = Boolean(state.honorTitle);
    // Hyper gibt es nur mit dem Titel „Ehrengamer“.
    if (state.difficulty === "hyper" && !state.honorTitle) state.difficulty = "normal";
    // Titel aus älteren Spielständen prüfen und die Anzeige absichern.
    if (!Array.isArray(state.titles)) state.titles = [];
    state.titles = state.titles.filter(
      (id) => id !== "ehrengamer" && TITLES.some((title) => title.id === id),
    );
    // Hier steht `state` noch nicht zur Verfügung – deshalb direkt prüfen.
    if (
      state.activeTitle &&
      ((state.activeTitle === "ehrengamer" && !state.honorTitle) ||
        (state.activeTitle !== "ehrengamer" && !state.titles.includes(state.activeTitle)))
    ) {
      state.activeTitle = null;
    }
    state.winStreak = Number.isFinite(state.winStreak) ? Math.max(0, state.winStreak) : 0;
    state.bestStreak = Number.isFinite(state.bestStreak) ? Math.max(0, state.bestStreak) : 0;
    return state;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    const { selection, ...rest } = state;
    const infinite = !Number.isFinite(state.balance);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...rest,
        balance: infinite ? 0 : rest.balance,
        infiniteBalance: infinite,
        selection: selection ? { key: selection.key } : null,
      }),
    );
  } catch {
    /* Speichern ist optional – das Spiel läuft auch ohne. */
  }
}

let state = loadState();

/* ---------- Hilfsfunktionen ---------- */

const $ = (id) => document.getElementById(id);

const ui = {
  balance: $("balance"),
  toast: $("toast"),
  reels: Array.from(document.querySelectorAll(".reel")),
  lever: $("slot-lever"),
  slotBets: $("slot-bets"),
  slotSpin: $("slot-spin"),
  slotResult: $("slot-result"),
  slotPaytable: $("slot-paytable"),
  rouletteBets: $("roulette-bets"),
  evenBets: $("even-bets"),
  numberGrid: $("number-grid"),
  betSummary: $("bet-summary"),
  rouletteSpin: $("roulette-spin"),
  rouletteResult: $("roulette-result"),
  rouletteRecent: $("roulette-recent"),
  tabs: Array.from(document.querySelectorAll(".tab")),
  panels: Array.from(document.querySelectorAll(".panel")),
  statsGrid: $("stats-grid"),
  topup: $("topup"),
  reset: $("reset"),
  bjDealer: $("bj-dealer"),
  bjPlayer: $("bj-player"),
  bjDealerValue: $("bj-dealer-value"),
  bjPlayerValue: $("bj-player-value"),
  bjBets: $("bj-bets"),
  bjDeal: $("bj-deal"),
  bjHit: $("bj-hit"),
  bjStand: $("bj-stand"),
  bjResult: $("bj-result"),
  pokerCards: $("poker-cards"),
  pokerBets: $("poker-bets"),
  pokerDeal: $("poker-deal"),
  pokerDraw: $("poker-draw"),
  pokerResult: $("poker-result"),
  pokerPaytable: $("poker-paytable"),
  horseList: $("horse-list"),
  horseTrack: $("horse-track"),
  horseBets: $("horse-bets"),
  horseStart: $("horse-start"),
  horseResult: $("horse-result"),
  horsePreview: $("horse-preview"),
  rrCylinder: $("rr-cylinder"),
  rrBets: $("rr-bets"),
  rrPull: $("rr-pull"),
  rrCash: $("rr-cash"),
  rrResult: $("rr-result"),
  rrOffer: $("rr-offer"),
  petWheel: $("pet-wheel"),
  petResult: $("pet-result"),
  petSpin: $("pet-spin"),
  petCost: $("pet-cost"),
  petStatus: $("pet-status"),
  petList: $("pet-list"),
  petBadge: $("pet-badge"),
  petBadgeEmoji: $("pet-badge-emoji"),
  petBadgeBoost: $("pet-badge-boost"),
  petInventory: $("pet-inventory"),
  petInventoryList: $("pet-inventory-list"),
  petInventoryCount: $("pet-inventory-count"),
  petInventoryClose: $("pet-inventory-close"),
  intro: $("intro"),
  introStart: $("intro-start"),
  notesView: $("notes-view"),
  notesTrigger: $("notes-trigger"),
  notesBack: $("notes-back"),
  brand: $("brand-home"),
  cheatForm: $("cheat-form"),
  cheatInput: $("cheat-input"),
  cheatHint: $("cheat-hint"),
  cheatDrawer: $("cheat-drawer"),
  cheatDrawerPanel: $("cheat-drawer-panel"),
  cheatDrawerToggle: $("cheat-drawer-toggle"),
  cheatDrawerForm: $("cheat-drawer-form"),
  cheatDrawerInput: $("cheat-drawer-input"),
  cheatDrawerHint: $("cheat-drawer-hint"),
  cheatDrawerList: $("cheat-drawer-list"),
  luckBadge: $("luck-badge"),
  luckTime: $("luck-time"),
  honorBadge: $("honor-badge"),
  honorBadgeIcon: $("honor-badge-icon"),
  honorBadgeName: $("honor-badge-name"),
  honorBanner: $("honor-banner"),
  honorBannerIcon: $("honor-banner-icon"),
  honorBannerName: $("honor-banner-name"),
  titlesGrid: $("titles-grid"),
  difficulty: $("difficulty"),
  difficultyOptions: $("difficulty-options"),
  difficultyHint: $("difficulty-hint"),
  honorDrop: $("honor-drop"),
  changelog: $("changelog-list"),
  dealerPanel: $("panel-dealer"),
  dealerReels: Array.from(document.querySelectorAll(".dealer-reel")),
  dealerBets: $("dealer-bets"),
  dealerSpin: $("dealer-spin"),
  dealerResult: $("dealer-result"),
  dealerPaytable: $("dealer-paytable"),
  themeToggle: $("theme-toggle"),
  themeOled: $("theme-oled"),
  themeIcon: $("theme-icon"),
  themeText: $("theme-text"),
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const randomInt = (max) => Math.floor(Math.random() * max);
const randomSymbol = () => SLOT_SYMBOLS[randomInt(SLOT_SYMBOLS.length)];

function toast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => ui.toast.classList.remove("show"), 2200);
}

/* ---------- Design (hell/dunkel) ---------- */

function applyTheme(theme) {
  const mode = theme === "light" || theme === "oled" ? theme : "dark";
  const light = mode === "light";
  const oled = mode === "oled";

  document.documentElement.dataset.theme = mode;
  ui.themeIcon.textContent = light ? "🌙" : "☀";
  ui.themeText.textContent = light ? t("theme.dark") : t("theme.light");
  ui.themeToggle.setAttribute("aria-pressed", String(light));
  ui.themeToggle.setAttribute(
    "aria-label",
    light ? t("theme.toDark") : t("theme.toLight"),
  );

  if (ui.themeOled) {
    ui.themeOled.setAttribute("aria-pressed", String(oled));
    ui.themeOled.setAttribute("aria-label", oled ? t("theme.oledOff") : t("theme.oledOn"));
  }

  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* Die Design-Wahl ist optional, das Spiel läuft auch ohne Speicher. */
  }
}

function initTheme() {
  let theme = "dark";
  try {
    const saved = localStorage.getItem(THEME_KEY);
    theme = saved === "light" || saved === "oled" ? saved : "dark";
  } catch {
    /* Standard bleibt das dunkle Design. */
  }
  applyTheme(theme);

  ui.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
  });

  // OLED ist kein dritter Kreislauf, sondern ein Zusatz zum dunklen Design:
  // an heißt reines Schwarz, aus führt zurück ins normale Dunkel.
  if (ui.themeOled) {
    ui.themeOled.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "oled" ? "dark" : "oled";
      applyTheme(next);
    });
  }
}

function numberColor(n) {
  if (n === 0) return "green";
  return RED_NUMBERS.has(n) ? "red" : "black";
}

function colorName(color) {
  return t(`color.${color}`);
}

function findSelection(key) {
  if (key == null) return null;
  const even = EVEN_MONEY_BETS.find((b) => b.key === key);
  if (even) return even;
  const match = /^zahl:(\d{1,2})$/.exec(key);
  if (match) {
    const n = Number(match[1]);
    if (n >= 0 && n <= 36) {
      return { key, number: n, multiplier: 36, test: (value) => value === n };
    }
  }
  return null;
}

function selectionLabel(selection) {
  if (!selection) return "";
  if (selection.labelKey) return t(selection.labelKey);
  if (selection.number != null) return t("bet.number", { n: selection.number });
  return "";
}

/* ---------- Guthaben ---------- */

function takeBet(amount) {
  if (state.balance < amount) {
    toast(t("toast.notEnough"));
    return false;
  }
  state.balance -= amount;
  state.wagered += amount;
  state.rounds += 1;
  roundStake = amount;
  return true;
}

// Einsatz der laufenden Runde – daraus wird am Ende die Siegesserie gepflegt.
let roundStake = 0;

/**
 * Schließt eine Runde ab: Gewinn ist alles, was mehr als den Einsatz
 * zurückbringt. Ein Push (Einsatz zurück) bricht die Serie nicht.
 */
function noteRound(payout) {
  const stake = roundStake;
  roundStake = 0;
  if (!stake) return;
  if (payout > stake) state.winStreak += 1;
  else if (payout < stake) state.winStreak = 0;
  if (state.winStreak > state.bestStreak) state.bestStreak = state.winStreak;
  saveState();
  renderStats();
}

function payWin(amount) {
  if (amount <= 0) return;
  state.balance += amount;
  state.won += amount;
  if (amount > state.biggestWin) state.biggestWin = amount;
}

function renderWallet() {
  ui.balance.textContent = format.format(state.balance);
  ui.topup.disabled = state.balance >= TOPUP_LIMIT;

  // Einsätze hängen am Guthaben – deshalb hier zentral mitpflegen,
  // damit Nachfüllen und Cheat-Codes die Buttons wieder freischalten.
  ui.slotSpin.disabled = slotsBusy || state.balance < state.slotBet;
  ui.bjDeal.disabled = blackjack.active || state.balance < state.blackjackBet;
  ui.pokerDeal.disabled = poker.phase === "holding" || state.balance < state.pokerBet;
  ui.horseStart.disabled =
    raceRunning || state.horsePick == null || state.balance < state.horseBet;
  updateRrButtons();
  ui.dealerSpin.disabled =
    dealerBusy || !state.dealerUnlocked || state.balance < state.dealerBet;
  if (ui.petSpin) ui.petSpin.disabled = petSpinning || state.balance < PET_SPIN_COST;
}

/* ---------- Tabs ---------- */

function showPanel(name) {
  ui.tabs.forEach((tab) => {
    const active = tab.dataset.panel === name;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  ui.panels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.id === `panel-${name}`);
  });
}

/* ---------- Slots ---------- */

let slotsBusy = false;

function slotPayout(results, bet) {
  const [a, b, c] = results;
  if (a === b && b === c) return bet * (SLOT_TRIPLE[a] ?? 0);
  if (a === b || b === c || a === c) return Math.round(bet * SLOT_PAIR);
  return 0;
}

/** Zusätzlicher Jackpot-Wurf: verdoppelt die Chance auf 1 : 108. */
function maybeJackpot(results) {
  if (results.every((symbol) => symbol === "7")) return results;
  return Math.random() < JACKPOT_UPGRADE_CHANCE ? ["7", "7", "7"] : results;
}

function renderSlotBets() {
  ui.slotBets.replaceChildren(
    ...BETS.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip" + (value === state.slotBet ? " is-active" : "");
      button.textContent = format.format(value);
      button.setAttribute("aria-pressed", String(value === state.slotBet));
      button.addEventListener("click", () => {
        if (slotsBusy) return;
        state.slotBet = value;
        saveState();
        renderSlotBets();
      });
      return button;
    }),
  );
}

function renderPaytable() {
  const rows = [
    ...Object.entries(SLOT_TRIPLE).map(([symbol, multiplier]) => ({
      label:
        symbol === "7"
          ? `${symbol} ${symbol} ${symbol} · 1 : ${Math.round(1 / JACKPOT_CHANCE)}`
          : `${symbol} ${symbol} ${symbol}`,
      value: `${multiplier}×`,
    })),
    { label: t("slots.pair"), value: t("slots.pairValue") },
  ];

  ui.slotPaytable.replaceChildren(
    ...rows.map((row) => {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = `${row.label} `;
      const value = document.createElement("strong");
      value.textContent = row.value;
      li.append(label, value);
      return li;
    }),
  );
}

/** Zieht den Hebel: kurz ausholen, runter, zurückschnappen. */
function pullLever() {
  if (!ui.lever) return;
  ui.lever.classList.remove("is-pulled");
  void ui.lever.offsetWidth; // Animation neu anstoßen
  ui.lever.classList.add("is-pulled");
  clearTimeout(pullLever.timer);
  pullLever.timer = setTimeout(() => ui.lever.classList.remove("is-pulled"), 950);
}

async function spinSlots() {
  if (slotsBusy) return;
  const bet = state.slotBet;
  if (!takeBet(bet)) return;

  slotsBusy = true;
  ui.slotSpin.disabled = true;
  ui.slotResult.textContent = t("slots.spinning");
  ui.slotResult.className = "result";
  pullLever();
  renderWallet();
  saveState();

  let results = ui.reels.map(() => randomSymbol());

  // Zweite Chance: Glücks-Pet oder Cheat-Code würfeln einen Verlust neu.
  const luck = luckChance();
  if (luck > 0) {
    for (let attempt = 0; attempt < 5 && slotPayout(results, bet) === 0; attempt++) {
      if (Math.random() >= luck) break;
      results = ui.reels.map(() => randomSymbol());
    }
  }

  results = maybeJackpot(results);

  const settled = ui.reels.map(() => false);
  const ticker = setInterval(() => {
    ui.reels.forEach((reel, i) => {
      if (!settled[i]) reel.textContent = randomSymbol();
    });
  }, 70);

  for (let i = 0; i < ui.reels.length; i++) {
    await sleep(520 + i * 340);
    settled[i] = true;
    const reel = ui.reels[i];
    reel.textContent = results[i];
    reel.classList.remove("settle");
    void reel.offsetWidth; // Animation neu starten
    reel.classList.add("settle");
  }

  clearInterval(ticker);

  const payout = boostPayout(slotPayout(results, bet));
  noteRound(payout);
  const [a, b, c] = results;
  const triple = a === b && b === c;

  if (triple) {
    payWin(payout);
    ui.slotResult.textContent = t("slots.triple", {
      symbol: a,
      payout: format.format(payout),
      net: format.format(payout - bet),
    });
    ui.slotResult.className = "result win";
    toast(t("toast.win", { amount: format.format(payout - bet) }));
  } else if (payout > 0) {
    payWin(payout);
    ui.slotResult.textContent = t("slots.pairMsg", {
      payout: format.format(payout),
      net: format.format(payout - bet),
    });
    ui.slotResult.className = "result win";
    toast(t("toast.win", { amount: format.format(payout - bet) }));
  } else {
    ui.slotResult.textContent = t("slots.loss", { amount: format.format(bet) });
    ui.slotResult.className = "result loss";
  }

  slotsBusy = false;
  renderWallet();
  saveState();
}

/* ---------- Dealer’s Room (geheimes sechstes Spiel, ×10) ---------- */

let dealerBusy = false;

const DEALER_MULTIPLIER = 10;
const DEALER_BETS = [50, 100, 250, 500];

function dealerPayout(results, bet) {
  const [a, b, c] = results;
  if (a === b && b === c) return bet * (SLOT_TRIPLE[a] ?? 0) * DEALER_MULTIPLIER;
  if (a === b || b === c || a === c) return bet * DEALER_MULTIPLIER;
  return 0;
}

function renderDealerBets() {
  ui.dealerBets.replaceChildren(
    ...DEALER_BETS.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip" + (value === state.dealerBet ? " is-active" : "");
      button.textContent = format.format(value);
      button.setAttribute("aria-pressed", String(value === state.dealerBet));
      button.addEventListener("click", () => {
        if (dealerBusy) return;
        state.dealerBet = value;
        saveState();
        renderDealerBets();
        renderWallet();
      });
      return button;
    }),
  );
}

function renderDealerPaytable() {
  const rows = [
    ...Object.entries(SLOT_TRIPLE).map(([symbol, multiplier]) => ({
      label: `${symbol} ${symbol} ${symbol}`,
      value: `${multiplier * DEALER_MULTIPLIER}×`,
    })),
    { label: t("slots.pair"), value: `${DEALER_MULTIPLIER}×` },
  ];

  ui.dealerPaytable.replaceChildren(
    ...rows.map((row) => {
      const li = document.createElement("li");
      const label = document.createElement("span");
      label.textContent = `${row.label} `;
      const value = document.createElement("strong");
      value.textContent = row.value;
      li.append(label, value);
      return li;
    }),
  );
}

function unlockDealer() {
  const already = Boolean(state.dealerUnlocked);
  state.dealerUnlocked = true;
  saveState();
  showPanel("dealer");

  window.setTimeout(() => {
    const top = ui.dealerPanel.getBoundingClientRect().top + window.scrollY - 84;
    gentleScrollTo(top);
  }, 140);

  toast(already ? t("dealer.already") : t("dealer.unlocked"));
}

async function spinDealer() {
  if (dealerBusy || !state.dealerUnlocked) return;
  const bet = state.dealerBet;
  if (!takeBet(bet)) return;

  dealerBusy = true;
  ui.dealerSpin.disabled = true;
  ui.dealerResult.textContent = t("dealer.spinning");
  ui.dealerResult.className = "result";
  renderWallet();
  saveState();

  let results = ui.dealerReels.map(() => randomSymbol());

  // Glück aus LUCKYME und von Pets gilt auch hier.
  const luck = luckChance();
  if (luck > 0) {
    for (let attempt = 0; attempt < 5 && dealerPayout(results, bet) === 0; attempt++) {
      if (Math.random() >= luck) break;
      results = ui.dealerReels.map(() => randomSymbol());
    }
  }

  const settled = ui.dealerReels.map(() => false);
  const ticker = setInterval(() => {
    ui.dealerReels.forEach((reel, i) => {
      if (!settled[i]) reel.textContent = randomSymbol();
    });
  }, 65);

  for (let i = 0; i < ui.dealerReels.length; i++) {
    await sleep(560 + i * 400);
    settled[i] = true;
    const reel = ui.dealerReels[i];
    reel.textContent = results[i];
    reel.classList.remove("settle");
    void reel.offsetWidth;
    reel.classList.add("settle");
  }

  clearInterval(ticker);

  const payout = boostPayout(dealerPayout(results, bet));
  noteRound(payout);

  if (payout > 0) {
    payWin(payout);
    ui.dealerResult.textContent = t("dealer.winMsg", {
      reels: results.join(" "),
      payout: format.format(payout),
      net: format.format(payout - bet),
    });
    ui.dealerResult.className = "result win";
    toast(t("dealer.toast", { net: format.format(payout - bet) }));
  } else {
    ui.dealerResult.textContent = t("dealer.loss", { amount: format.format(bet) });
    ui.dealerResult.className = "result loss";
  }

  dealerBusy = false;
  renderWallet();
  saveState();
}

/* ---------- Roulette ---------- */

let rouletteBusy = false;

function selectBet(selection) {
  if (rouletteBusy) return;
  state.selection = selection;
  saveState();
  renderBetSelection();
}

function renderBetSelection() {
  const key = state.selection?.key ?? null;

  ui.evenBets.querySelectorAll(".bet").forEach((button) => {
    const active = button.dataset.key === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  ui.numberGrid.querySelectorAll(".bet").forEach((button) => {
    const active = button.dataset.key === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  if (state.selection) {
    ui.betSummary.innerHTML = t("roulette.selectionHtml", {
      label: selectionLabel(state.selection),
      bet: format.format(state.rouletteBet),
      mult: state.selection.multiplier,
    });
  } else {
    ui.betSummary.textContent = t("roulette.choose");
  }

  ui.rouletteSpin.disabled = rouletteBusy || !state.selection || state.balance < state.rouletteBet;
}

function renderRouletteBets() {
  ui.rouletteBets.replaceChildren(
    ...BETS.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip" + (value === state.rouletteBet ? " is-active" : "");
      button.textContent = format.format(value);
      button.setAttribute("aria-pressed", String(value === state.rouletteBet));
      button.addEventListener("click", () => {
        if (rouletteBusy) return;
        state.rouletteBet = value;
        saveState();
        renderRouletteBets();
        renderBetSelection();
      });
      return button;
    }),
  );
}

function buildRouletteTable() {
  ui.evenBets.replaceChildren(
    ...EVEN_MONEY_BETS.map((bet) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bet" + (bet.color ? ` ${bet.color}` : "");
      button.dataset.key = bet.key;
      button.textContent = selectionLabel(bet);
      button.addEventListener("click", () => selectBet(bet));
      return button;
    }),
  );

  const numbers = [];
  for (let n = 0; n <= 36; n++) {
    const key = `zahl:${n}`;
    const button = document.createElement("button");
    button.type = "button";
    button.className = `bet num ${numberColor(n)}`;
    button.dataset.key = key;
    button.textContent = String(n);
    button.setAttribute(
      "aria-label",
      t("roulette.numberAria", { n, color: colorName(numberColor(n)) }),
    );
    button.addEventListener("click", () => selectBet(findSelection(key)));
    numbers.push(button);
  }
  ui.numberGrid.replaceChildren(...numbers);
}

function renderRecent() {
  ui.rouletteRecent.replaceChildren(
    ...state.recent.map((n) => {
      const chip = document.createElement("span");
      chip.className = numberColor(n);
      chip.textContent = String(n);
      return chip;
    }),
  );
}

async function spinRoulette() {
  if (rouletteBusy) return;
  const bet = state.rouletteBet;
  const selection = state.selection;
  if (!selection) return toast(t("roulette.needBet"));
  if (!takeBet(bet)) return;

  rouletteBusy = true;
  ui.rouletteSpin.disabled = true;
  renderWallet();
  saveState();

  const ball = ui.rouletteResult;
  ball.className = "ball rolling";
  ui.betSummary.textContent = t("roulette.rolling");

  for (let i = 0; i < 10; i++) {
    ball.textContent = String(randomInt(37));
    await sleep(90);
  }

  let result = randomInt(37);

  const luck = luckChance();
  if (luck > 0) {
    for (let attempt = 0; attempt < 8 && !selection.test(result); attempt++) {
      if (Math.random() >= luck) break;
      result = randomInt(37);
    }
  }

  const color = numberColor(result);
  ball.textContent = String(result);
  ball.className = `ball ${color}`;

  state.recent = [result, ...state.recent].slice(0, 10);
  renderRecent();

  const won = selection.test(result);
  const payout = won ? boostPayout(bet * selection.multiplier) : 0;
  noteRound(payout);

  if (payout > 0) {
    payWin(payout);
    toast(t("toast.win", { amount: format.format(payout - bet) }));
    ui.betSummary.innerHTML = t("roulette.winHtml", {
      n: result,
      color: colorName(color),
      bet: selectionLabel(selection),
      net: format.format(payout - bet),
    });
  } else {
    ui.betSummary.innerHTML = t("roulette.lossHtml", {
      n: result,
      color: colorName(color),
      bet: selectionLabel(selection),
      amount: format.format(bet),
    });
  }

  renderWallet();
  saveState();
  rouletteBusy = false;
  renderBetSelection();
}

/* ============================================================
   Kartenspiele – gemeinsame Helfer
   ============================================================ */

const SUITS = [
  { symbol: "♠", color: "black" },
  { symbol: "♥", color: "red" },
  { symbol: "♦", color: "red" },
  { symbol: "♣", color: "black" },
];

const RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "B", "D", "K", "A"];

function freshDeck() {
  const deck = [];
  for (const suit of SUITS) {
    for (const rank of RANKS) {
      deck.push({ rank, suit: suit.symbol, color: suit.color });
    }
  }
  for (let i = deck.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function rankLabel(rank) {
  if (rank === "B") return t("rank.jack");
  if (rank === "D") return t("rank.queen");
  return rank;
}

function cardPoints(rank) {
  if (rank === "A") return 11;
  if (rank === "B" || rank === "D" || rank === "K") return 10;
  return Number(rank);
}

function handPoints(cards) {
  let total = cards.reduce((sum, card) => sum + cardPoints(card.rank), 0);
  let aces = cards.filter((card) => card.rank === "A").length;
  while (total > 21 && aces > 0) {
    total -= 10;
    aces -= 1;
  }
  return total;
}

function cardElement(card, options = {}) {
  const element = document.createElement("div");
  element.className = "play-card";

  if (options.faceDown) {
    element.classList.add("back");
    return element;
  }

  if (card.color === "red") element.classList.add("red");

  if (options.held) {
    element.classList.add("held");
    const badge = document.createElement("span");
    badge.className = "hold-badge";
    badge.textContent = t("poker.held");
    element.append(badge);
  }

  const rank = document.createElement("span");
  rank.className = "card-rank";
  rank.textContent = rankLabel(card.rank);

  const suit = document.createElement("span");
  suit.className = "card-suit";
  suit.textContent = card.suit;

  element.append(rank, suit);
  return element;
}

function renderBetRow(container, current, onPick, locked = false) {
  container.replaceChildren(
    ...BETS.map((value) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip" + (value === current ? " is-active" : "");
      button.textContent = format.format(value);
      button.disabled = locked;
      button.setAttribute("aria-pressed", String(value === current));
      button.addEventListener("click", () => onPick(value));
      return button;
    }),
  );
}

/* ============================================================
   Blackjack
   ============================================================ */

const blackjack = { active: false, deck: [], player: [], dealer: [], bet: 0 };

function setBlackjackMessage(text, tone = "") {
  ui.bjResult.textContent = text;
  ui.bjResult.className = "result" + (tone ? ` ${tone}` : "");
}

function renderBlackjack(options = {}) {
  const hideDealer = options.hideDealer === true;

  ui.bjPlayer.replaceChildren(...blackjack.player.map((card) => cardElement(card)));
  ui.bjDealer.replaceChildren(
    ...blackjack.dealer.map((card, index) =>
      cardElement(card, { faceDown: hideDealer && index === 1 }),
    ),
  );

  ui.bjPlayerValue.textContent = blackjack.player.length
    ? String(handPoints(blackjack.player))
    : "–";

  if (!blackjack.dealer.length) {
    ui.bjDealerValue.textContent = "–";
  } else if (hideDealer) {
    ui.bjDealerValue.textContent = `${handPoints([blackjack.dealer[0]])} + ?`;
  } else {
    ui.bjDealerValue.textContent = String(handPoints(blackjack.dealer));
  }

  renderBetRow(
    ui.bjBets,
    state.blackjackBet,
    (value) => {
      state.blackjackBet = value;
      saveState();
      renderBlackjack({ hideDealer });
    },
    blackjack.active,
  );

  ui.bjDeal.disabled = blackjack.active || state.balance < state.blackjackBet;
  ui.bjHit.disabled = !blackjack.active;
  ui.bjStand.disabled = !blackjack.active;
}

function dealBlackjack() {
  if (blackjack.active) return;
  const bet = state.blackjackBet;
  if (!takeBet(bet)) return;

  blackjack.deck = freshDeck();
  blackjack.player = [blackjack.deck.pop(), blackjack.deck.pop()];
  blackjack.dealer = [blackjack.deck.pop(), blackjack.deck.pop()];
  blackjack.bet = bet;
  blackjack.active = true;

  renderWallet();
  saveState();
  renderBlackjack({ hideDealer: true });
  setBlackjackMessage(t("blackjack.turn"));

  if (handPoints(blackjack.player) === 21) resolveBlackjack();
}

function hitBlackjack() {
  if (!blackjack.active) return;

  blackjack.player.push(blackjack.deck.pop());
  const points = handPoints(blackjack.player);

  if (points > 21) {
    blackjack.active = false;
    renderBlackjack({ hideDealer: false });
    setBlackjackMessage(
      t("blackjack.bust", { points, amount: format.format(blackjack.bet) }),
      "loss",
    );
    renderWallet();
    renderStats();
    saveState();
    return;
  }

  renderBlackjack({ hideDealer: true });

  if (points === 21) standBlackjack();
}

function standBlackjack() {
  if (!blackjack.active) return;

  while (handPoints(blackjack.dealer) < 17) {
    blackjack.dealer.push(blackjack.deck.pop());
  }
  resolveBlackjack();
}

function resolveBlackjack() {
  blackjack.active = false;

  const bet = blackjack.bet;
  const player = handPoints(blackjack.player);
  const dealer = handPoints(blackjack.dealer);
  const playerBlackjack = blackjack.player.length === 2 && player === 21;
  const dealerBlackjack = blackjack.dealer.length === 2 && dealer === 21;

  renderBlackjack({ hideDealer: false });

  let payout = 0;
  let message = "";
  let tone = "";

  if (playerBlackjack && dealerBlackjack) {
    payout = bet;
    message = t("blackjack.bothBlackjack", { bet: format.format(bet) });
  } else if (playerBlackjack) {
    payout = boostPayout(Math.round(bet * 2.5));
    message = t("blackjack.playerBlackjack", { net: format.format(payout - bet) });
    tone = "win";
  } else if (dealerBlackjack) {
    message = t("blackjack.dealerBlackjack", { amount: format.format(bet) });
    tone = "loss";
  } else if (player > 21) {
    message = t("blackjack.bust", { points: player, amount: format.format(bet) });
    tone = "loss";
  } else if (dealer > 21) {
    payout = boostPayout(bet * 2);
    message = t("blackjack.dealerBust", { points: dealer, bet: format.format(bet) });
    tone = "win";
  } else if (player > dealer) {
    payout = boostPayout(bet * 2);
    message = t("blackjack.win", {
      player,
      dealer,
      bet: format.format(bet),
    });
    tone = "win";
  } else if (player === dealer) {
    payout = bet;
    message = t("blackjack.push", { player, dealer });
  } else {
    message = t("blackjack.loss", {
      player,
      dealer,
      bet: format.format(bet),
    });
    tone = "loss";
  }

  noteRound(payout);
  if (payout > 0) payWin(payout);
  if (payout > bet) toast(t("toast.win", { amount: format.format(payout - bet) }));

  setBlackjackMessage(message, tone);
  renderWallet();
  renderStats();
  saveState();
}

/* ============================================================
   Poker (Five Card Draw)
   ============================================================ */

const POKER_PAYOUTS = [
  { key: "royal", labelKey: "poker.hand.royal", multiplier: 250 },
  { key: "straight-flush", labelKey: "poker.hand.straightFlush", multiplier: 50 },
  { key: "four", labelKey: "poker.hand.four", multiplier: 25 },
  { key: "full-house", labelKey: "poker.hand.fullHouse", multiplier: 9 },
  { key: "flush", labelKey: "poker.hand.flush", multiplier: 6 },
  { key: "straight", labelKey: "poker.hand.straight", multiplier: 4 },
  { key: "three", labelKey: "poker.hand.three", multiplier: 3 },
  { key: "two-pair", labelKey: "poker.hand.twoPair", multiplier: 2 },
  { key: "jacks", labelKey: "poker.hand.jacks", multiplier: 1 },
];

const poker = { deck: [], hand: [], held: [], bet: 0, phase: "idle" };

function rankValue(rank) {
  if (rank === "A") return 14;
  if (rank === "K") return 13;
  if (rank === "D") return 12;
  if (rank === "B") return 11;
  return Number(rank);
}

function evaluatePokerHand(cards) {
  const values = cards.map((card) => rankValue(card.rank)).sort((a, b) => a - b);
  const unique = [...new Set(values)];
  const counts = new Map();
  values.forEach((value) => counts.set(value, (counts.get(value) ?? 0) + 1));
  const groups = [...counts.values()].sort((a, b) => b - a);

  const flush = cards.every((card) => card.suit === cards[0].suit);
  const wheel = values.join(",") === "2,3,4,5,14";
  const straight = unique.length === 5 && (values[4] - values[0] === 4 || wheel);

  if (straight && flush && values[0] === 10) return POKER_PAYOUTS[0];
  if (straight && flush) return POKER_PAYOUTS[1];
  if (groups[0] === 4) return POKER_PAYOUTS[2];
  if (groups[0] === 3 && groups[1] === 2) return POKER_PAYOUTS[3];
  if (flush) return POKER_PAYOUTS[4];
  if (straight) return POKER_PAYOUTS[5];
  if (groups[0] === 3) return POKER_PAYOUTS[6];
  if (groups[0] === 2 && groups[1] === 2) return POKER_PAYOUTS[7];

  if (groups[0] === 2) {
    const pair = [...counts.entries()].find(([, count]) => count === 2);
    if (pair && pair[0] >= 11) return POKER_PAYOUTS[8];
  }

  return { key: "none", labelKey: "poker.loss", multiplier: 0 };
}

function renderPoker() {
  ui.pokerCards.replaceChildren(
    ...poker.hand.map((card, index) => {
      const element = cardElement(card, { held: poker.held[index] });

      if (poker.phase === "holding") {
        element.classList.add("clickable");
        element.tabIndex = 0;
        element.setAttribute("role", "button");
        element.setAttribute("aria-pressed", String(poker.held[index] === true));
        element.setAttribute(
          "aria-label",
          `${rankLabel(card.rank)} ${card.suit} ${
            poker.held[index] ? t("poker.hold") : t("poker.discard")
          }`,
        );

        const toggle = () => {
          poker.held[index] = !poker.held[index];
          renderPoker();
        };

        element.addEventListener("click", toggle);
        element.addEventListener("keydown", (event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggle();
          }
        });
      }

      return element;
    }),
  );

  renderBetRow(
    ui.pokerBets,
    state.pokerBet,
    (value) => {
      state.pokerBet = value;
      saveState();
      renderPoker();
    },
    poker.phase === "holding",
  );

  ui.pokerDeal.disabled = poker.phase === "holding" || state.balance < state.pokerBet;
  ui.pokerDraw.disabled = poker.phase !== "holding";
}

function renderPokerPaytable() {
  ui.pokerPaytable.replaceChildren(
    ...POKER_PAYOUTS.map((row) => {
      const li = document.createElement("li");
      li.textContent = `${t(row.labelKey)} `;
      const value = document.createElement("strong");
      value.textContent = `${row.multiplier}×`;
      li.append(value);
      return li;
    }),
  );
}

function dealPoker() {
  if (poker.phase === "holding") return;
  const bet = state.pokerBet;
  if (!takeBet(bet)) return;

  poker.deck = freshDeck();
  poker.hand = [
    poker.deck.pop(),
    poker.deck.pop(),
    poker.deck.pop(),
    poker.deck.pop(),
    poker.deck.pop(),
  ];
  poker.held = [false, false, false, false, false];
  poker.bet = bet;
  poker.phase = "holding";

  renderWallet();
  saveState();
  renderPoker();
  ui.pokerResult.textContent = t("poker.holdPrompt");
  ui.pokerResult.className = "result";
}

function drawPoker() {
  if (poker.phase !== "holding") return;

  poker.hand = poker.hand.map((card, index) => (poker.held[index] ? card : poker.deck.pop()));
  poker.phase = "done";

  const result = evaluatePokerHand(poker.hand);
  const bet = poker.bet;
  const payout =
    result.multiplier > 1 ? boostPayout(bet * result.multiplier) : result.multiplier === 1 ? bet : 0;
  noteRound(payout);
  renderPoker();

  if (result.multiplier > 1) {
    payWin(payout);
    ui.pokerResult.textContent = t("poker.winMsg", {
      hand: t(result.labelKey),
      mult: result.multiplier,
      net: format.format(payout - bet),
    });
    ui.pokerResult.className = "result win";
    toast(t("toast.win", { amount: format.format(payout - bet) }));
  } else if (result.multiplier === 1) {
    // Paar Buben oder besser: Einsatz zurück, kein Gewinn-Toast mit +0.
    payWin(bet);
    ui.pokerResult.textContent = t("poker.push", {
      hand: t(result.labelKey),
      bet: format.format(bet),
    });
    ui.pokerResult.className = "result";
  } else {
    ui.pokerResult.textContent = t("poker.loss", { bet: format.format(bet) });
    ui.pokerResult.className = "result loss";
  }

  renderWallet();
  renderStats();
  saveState();
}

/* ============================================================
   Pferderennen
   ============================================================ */

const HORSES = [
  { nameKey: "horse.1", chance: 0.34 },
  { nameKey: "horse.2", chance: 0.24 },
  { nameKey: "horse.3", chance: 0.18 },
  { nameKey: "horse.4", chance: 0.14 },
  { nameKey: "horse.5", chance: 0.1 },
];

function horseName(index) {
  return t(HORSES[index].nameKey);
}

// Buchmacher-Marge: rund 90 % der Einsätze gehen zurück.
const BOOKIE_FACTOR = 0.9;

let raceRunning = false;
// Sieger der letzten Runde – die Bahn bleibt markiert, bis das nächste Rennen läuft.
let raceWinnerIndex = null;

function horseOdds(horse) {
  return Number((BOOKIE_FACTOR / horse.chance).toFixed(1));
}

function horseChancePercent(index) {
  return Math.round(HORSES[index].chance * 100);
}

/** Was der Einsatz bei diesem Pferd tatsächlich zurückzahlt (inkl. Boosts). */
function horsePayout(index, bet) {
  return boostPayout(Math.round(bet * horseOdds(HORSES[index])));
}

function buildTrack() {
  const head = document.createElement("div");
  head.className = "track-head";

  const startLabel = document.createElement("span");
  startLabel.textContent = t("horses.startLine");

  const finishLabel = document.createElement("span");
  finishLabel.textContent = t("horses.finishLine");

  head.append(startLabel, finishLabel);

  ui.horseTrack.replaceChildren(
    head,
    ...HORSES.map((horse, index) => {
      const lane = document.createElement("div");
      lane.className = "lane";
      lane.dataset.index = String(index);

      const name = document.createElement("span");
      name.className = "lane-name";
      name.textContent = horseName(index);

      const runner = document.createElement("span");
      runner.className = "runner";
      runner.textContent = "🏇";
      runner.style.left = "34%";

      lane.append(name, runner);
      return lane;
    }),
  );
}

function renderHorses() {
  const picked = state.horsePick;

  ui.horseList.replaceChildren(
    ...HORSES.map((horse, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "horse" + (picked === index ? " is-active" : "");
      button.disabled = raceRunning;
      button.setAttribute("aria-pressed", String(picked === index));

      const name = document.createElement("span");
      name.className = "horse-name";
      name.textContent = horseName(index);

      const meta = document.createElement("span");
      meta.className = "horse-meta";
      meta.textContent = t("horses.chance", { pct: format.format(horseChancePercent(index)) });

      const odds = document.createElement("span");
      odds.className = "horse-odds";
      odds.textContent = `${formatOdds(horseOdds(horse))}×`;

      button.setAttribute(
        "aria-label",
        `${horseName(index)} – ${meta.textContent}, ${t("horses.odds", {
          odds: formatOdds(horseOdds(horse)),
        })}`,
      );

      button.append(name, meta, odds);
      button.addEventListener("click", () => {
        if (raceRunning) return;
        state.horsePick = index;
        saveState();
        renderHorses();
      });

      return button;
    }),
  );

  // Gewähltes Pferd und Sieger der letzten Runde auf der Bahn markieren.
  ui.horseTrack.querySelectorAll(".lane").forEach((lane, index) => {
    lane.classList.toggle("is-picked", index === picked);
    lane.classList.toggle("is-winner", index === raceWinnerIndex);
  });

  if (ui.horsePreview) {
    if (picked == null) {
      ui.horsePreview.textContent = t("horses.previewIdle");
    } else {
      const payout = horsePayout(picked, state.horseBet);
      ui.horsePreview.textContent = t("horses.preview", {
        horse: horseName(picked),
        bet: format.format(state.horseBet),
        payout: format.format(payout),
        net: format.format(payout - state.horseBet),
        pct: format.format(horseChancePercent(picked)),
      });
    }
  }

  renderBetRow(
    ui.horseBets,
    state.horseBet,
    (value) => {
      state.horseBet = value;
      saveState();
      renderHorses();
    },
    raceRunning,
  );

  ui.horseStart.disabled =
    raceRunning || state.horsePick == null || state.balance < state.horseBet;
}

function pickHorse() {
  let roll = Math.random();
  for (let index = 0; index < HORSES.length; index++) {
    roll -= HORSES[index].chance;
    if (roll <= 0) return index;
  }
  return HORSES.length - 1;
}

function animateRace(winnerIndex) {
  const runners = Array.from(ui.horseTrack.querySelectorAll(".runner"));
  const durations = HORSES.map(() => 2100 + Math.random() * 800);
  durations[winnerIndex] = Math.min(...durations) * 0.9;

  return new Promise((resolve) => {
    const start = performance.now();

    const step = (now) => {
      const elapsed = now - start;
      let finished = true;

      runners.forEach((runner, index) => {
        const progress = Math.min(1, elapsed / durations[index]);
        runner.style.left = `${34 + progress * 58}%`;
        if (progress < 1) finished = false;
      });

      if (finished) resolve();
      else requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  });
}

async function startHorseRace() {
  if (raceRunning) return;
  if (state.horsePick == null) return toast(t("horses.needPick"));
  if (!takeBet(state.horseBet)) return;

  const bet = state.horseBet;
  const pick = state.horsePick;
  raceRunning = true;
  raceWinnerIndex = null;
  renderWallet();
  saveState();
  renderHorses();

  ui.horseResult.textContent = t("horses.running");
  ui.horseResult.className = "result";

  let winner = pickHorse();

  if (winner !== pick && Math.random() < luckChance()) {
    winner = pick;
  }

  await animateRace(winner);
  await sleep(400);

  const factor = horseOdds(HORSES[winner]);
  const payout = pick === winner ? boostPayout(Math.round(bet * factor)) : 0;
  noteRound(payout);

  if (pick === winner) {
    payWin(payout);
    ui.horseResult.textContent = t("horses.winMsg", {
      horse: horseName(winner),
      payout: format.format(payout),
      net: format.format(payout - bet),
    });
    ui.horseResult.className = "result win";
    toast(t("toast.win", { amount: format.format(payout - bet) }));
  } else {
    ui.horseResult.textContent = t("horses.lossMsg", {
      horse: horseName(winner),
      pick: horseName(pick),
      bet: format.format(bet),
    });
    ui.horseResult.className = "result loss";
  }

  raceWinnerIndex = winner;
  raceRunning = false;
  ui.horseTrack.querySelectorAll(".runner").forEach((runner) => {
    runner.style.left = "34%";
  });

  renderWallet();
  renderStats();
  saveState();
  renderHorses();
}

/* ============================================================
   Russisch Roulette
   ============================================================ */

const RR_CHAMBERS = 6;

// Auszahlung nach je einem sicheren Druck. Bewusst unter der fairen Quote
// (6 / (6 − k)), damit die Bank wie überall ein paar Prozent behält.
const RR_MULTIPLIERS = [1.1, 1.4, 1.9, 2.7, 5.5];

// Die Trommel wird der Reihe nach abgefeuert; die Kugel sitzt in einem
// zufälligen Fach. Ein neuer Druck beginnt immer mit einer neuen Trommel.
// In drei von zehn Runden liegt sie schon im ersten Fach, damit der erste
// Druck spürbar häufiger hochgeht; sonst verteilt sie sich gleichmäßig auf
// die übrigen fünf Fächer.
const RR_FIRST_CHAMBER_CHANCE = 0.3;
const rr = { active: false, bet: 0, bullet: 0, pulls: 0, dead: false };

function rollBullet() {
  if (Math.random() < RR_FIRST_CHAMBER_CHANCE) return 0;
  return 1 + randomInt(RR_CHAMBERS - 1);
}

function buildCylinder() {
  if (!ui.rrCylinder) return;
  ui.rrCylinder.replaceChildren(
    ...Array.from({ length: RR_CHAMBERS }, (_, index) => {
      const chamber = document.createElement("span");
      chamber.className = "chamber";
      chamber.style.setProperty("--i", String(index));
      return chamber;
    }),
  );
}

function rrMultiplier(pulls) {
  if (pulls < 1) return 0;
  return RR_MULTIPLIERS[Math.min(pulls, RR_MULTIPLIERS.length) - 1];
}

function rrOffer() {
  return boostPayout(Math.round(rr.bet * rrMultiplier(rr.pulls)));
}

function updateRrButtons() {
  if (!ui.rrPull) return;
  ui.rrPull.disabled = rr.active
    ? rr.pulls >= RR_MULTIPLIERS.length
    : state.balance < state.rrBet;
  ui.rrCash.disabled = !rr.active || rr.pulls === 0;
}

function renderRr() {
  if (!ui.rrCylinder) return;

  Array.from(ui.rrCylinder.children).forEach((chamber, index) => {
    const used = index < rr.pulls;
    const bulletHere = rr.dead && index === rr.bullet;
    chamber.classList.toggle("is-used", used && !bulletHere);
    chamber.classList.toggle("is-bullet", bulletHere);
    chamber.classList.toggle("is-next", rr.active && index === rr.pulls);
  });

  renderBetRow(
    ui.rrBets,
    state.rrBet,
    (value) => {
      state.rrBet = value;
      saveState();
      renderRr();
    },
    rr.active,
  );

  ui.rrOffer.textContent =
    rr.active && rr.pulls > 0
      ? t("rr.offer", { amount: format.format(rrOffer()) })
      : "";

  updateRrButtons();
}

function resetRr() {
  rr.active = false;
  rr.dead = false;
  rr.pulls = 0;
  rr.bet = 0;
  rr.bullet = 0;
  if (!ui.rrResult) return;
  ui.rrResult.textContent = t("rr.ready");
  ui.rrResult.className = "result";
}

function pullTrigger() {
  if (rr.active && rr.pulls >= RR_MULTIPLIERS.length) return;

  if (!rr.active) {
    if (!takeBet(state.rrBet)) return;
    rr.active = true;
    rr.bet = state.rrBet;
    rr.bullet = rollBullet();
    rr.pulls = 0;
    rr.dead = false;
  }

  rr.pulls += 1;

  if (rr.pulls === rr.bullet + 1) {
    rr.active = false;
    rr.dead = true;
    noteRound(0);
    ui.rrResult.textContent = t("rr.death", { bet: format.format(rr.bet) });
    ui.rrResult.className = "result loss";
    toast(t("rr.deathToast"));
  } else if (rr.pulls >= RR_MULTIPLIERS.length) {
    // Fünf leere Fächer: im letzten sitzt die Kugel. Auszahlen ist jetzt Pflicht.
    ui.rrResult.textContent = t("rr.last");
    ui.rrResult.className = "result win";
  } else {
    ui.rrResult.textContent = t("rr.safe", {
      left: RR_CHAMBERS - rr.pulls,
      mult: formatOdds(rrMultiplier(rr.pulls)),
    });
    ui.rrResult.className = "result";
  }

  renderRr();
  renderWallet();
  renderStats();
  saveState();
}

function cashOutRr() {
  if (!rr.active || rr.pulls === 0) return;

  const payout = rrOffer();
  const net = payout - rr.bet;
  rr.active = false;
  rr.dead = false;
  noteRound(payout);
  payWin(payout);

  ui.rrResult.textContent = t("rr.cashMsg", {
    payout: format.format(payout),
    net: format.format(net),
  });
  ui.rrResult.className = "result win";
  toast(t("toast.win", { amount: format.format(net) }));

  renderRr();
  renderWallet();
  renderStats();
  saveState();
}

function resetTables() {
  blackjack.active = false;
  blackjack.deck = [];
  blackjack.player = [];
  blackjack.dealer = [];
  blackjack.bet = 0;

  poker.deck = [];
  poker.hand = [];
  poker.held = [];
  poker.phase = "idle";

  raceRunning = false;
  raceWinnerIndex = null;
  ui.horseTrack.querySelectorAll(".runner").forEach((runner) => {
    runner.style.left = "34%";
  });

  setBlackjackMessage(t("blackjack.ready"));
  ui.pokerResult.textContent = t("poker.ready");
  ui.pokerResult.className = "result";
  ui.horseResult.textContent = t("horses.pick");
  ui.horseResult.className = "result";

  resetRr();
}

/* ---------- Statistik ---------- */

function renderStats() {
  checkTitleUnlocks();
  const net = state.won - state.wagered;
  const chips = t("unit.chips");
  const cards = [
    { label: t("stats.balance"), value: `${format.format(state.balance)} ${chips}` },
    { label: t("stats.rounds"), value: format.format(state.rounds) },
    { label: t("stats.wagered"), value: `${format.format(state.wagered)} ${chips}` },
    { label: t("stats.won"), value: `${format.format(state.won)} ${chips}` },
    {
      label: t("stats.net"),
      value: `${net >= 0 ? "+" : "−"}${format.format(Math.abs(net))} ${chips}`,
      tone: net > 0 ? "plus" : net < 0 ? "minus" : "",
    },
    { label: t("stats.biggest"), value: `${format.format(state.biggestWin)} ${chips}` },
    { label: t("stats.streak"), value: format.format(state.winStreak) },
  ];

  ui.statsGrid.replaceChildren(
    ...cards.map((card) => {
      const wrap = document.createElement("div");
      wrap.className = "stat";
      const label = document.createElement("span");
      label.className = "stat-label";
      label.textContent = card.label;
      const value = document.createElement("strong");
      value.className = "stat-value" + (card.tone ? ` ${card.tone}` : "");
      value.textContent = card.value;
      wrap.append(label, value);
      return wrap;
    }),
  );

  renderHonor();
  renderDifficulty();
  renderTitles();
  renderChangelog();
  renderWallet();
}

/* ---------- Titel und Schwierigkeit ---------- */

function activeTitle() {
  if (!state.activeTitle) return null;
  const title = titleById(state.activeTitle);
  return title && titleUnlocked(title.id) ? title : null;
}

function renderHonor() {
  const title = activeTitle();
  const show = Boolean(title);
  if (ui.honorBadge) ui.honorBadge.hidden = !show;
  if (ui.honorBanner) ui.honorBanner.hidden = !show;
  if (!show) return;

  const name = t(title.nameKey);
  if (ui.honorBadgeIcon) ui.honorBadgeIcon.textContent = title.icon;
  if (ui.honorBadgeName) ui.honorBadgeName.textContent = name;
  if (ui.honorBannerIcon) ui.honorBannerIcon.textContent = title.icon;
  if (ui.honorBannerName) ui.honorBannerName.textContent = name;
  if (ui.honorBadge) ui.honorBadge.setAttribute("aria-label", t("title.aria", { title: name }));
  if (ui.honorBanner) ui.honorBanner.setAttribute("aria-label", t("title.aria", { title: name }));
}

function renderTitles() {
  if (!ui.titlesGrid) return;

  const cards = [];

  const none = document.createElement("button");
  none.type = "button";
  none.className = "title-card title-card--none" + (state.activeTitle ? "" : " is-active");
  none.setAttribute("aria-pressed", String(!state.activeTitle));
  const noneIcon = document.createElement("span");
  noneIcon.className = "title-icon";
  noneIcon.textContent = "🚫";
  noneIcon.setAttribute("aria-hidden", "true");
  const noneCopy = document.createElement("span");
  noneCopy.className = "title-copy";
  const noneName = document.createElement("strong");
  noneName.className = "title-name";
  noneName.textContent = t("titles.none");
  const noneState = document.createElement("span");
  noneState.className = "title-state";
  noneState.textContent = state.activeTitle ? t("titles.equip") : t("titles.active");
  noneCopy.append(noneName, noneState);
  none.append(noneIcon, noneCopy);
  none.addEventListener("click", () => setActiveTitle(null));
  cards.push(none);

  for (const title of TITLES) {
    // Der geheime Titel taucht erst nach Eingabe des Codes auf.
    if (title.id === "ehrengamer" && !state.honorTitle) continue;
    const unlocked = titleUnlocked(title.id);
    const isActive = state.activeTitle === title.id;

    const card = document.createElement("button");
    card.type = "button";
    card.className =
      "title-card" +
      (unlocked ? " is-unlocked" : " is-locked") +
      (isActive ? " is-active" : "");
    card.setAttribute("aria-pressed", String(isActive));
    card.disabled = !unlocked;

    const icon = document.createElement("span");
    icon.className = "title-icon";
    icon.textContent = unlocked ? title.icon : "🔒";
    icon.setAttribute("aria-hidden", "true");

    const copy = document.createElement("span");
    copy.className = "title-copy";

    const name = document.createElement("strong");
    name.className = "title-name";
    name.textContent = t(title.nameKey);

    const req = document.createElement("span");
    req.className = "title-req";
    req.textContent = t(title.reqKey);

    const status = document.createElement("span");
    status.className = "title-state";
    if (isActive) status.textContent = t("titles.active");
    else if (unlocked) status.textContent = t("titles.equip");
    else if (STREAK_TITLES.includes(title.id)) {
      status.textContent = `${t("titles.locked")} · ${t("titles.progress", { n: state.winStreak })}`;
    } else {
      status.textContent = t("titles.locked");
    }

    copy.append(name, req, status);
    card.append(icon, copy);
    card.addEventListener("click", () => setActiveTitle(title.id));
    cards.push(card);
  }

  ui.titlesGrid.replaceChildren(...cards);
}

function setActiveTitle(id) {
  if (id && !titleUnlocked(id)) return;
  if (state.activeTitle === id) return;
  state.activeTitle = id;
  saveState();
  renderHonor();
  renderTitles();
  toast(id ? t("title.selected", { title: t(titleById(id).nameKey) }) : t("title.cleared"));
}

function renderDifficulty() {
  if (!ui.difficulty) return;
  ui.difficulty.hidden = false;

  // Hyper gehört zum geheimen Titel und erscheint erst nach der Code-Eingabe.
  const levels = DIFFICULTY_LEVELS.filter(
    (level) => !level.requiresTitle || state.honorTitle,
  );

  ui.difficultyOptions.replaceChildren(
    ...levels.map((level) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "chip" + (level.id === state.difficulty ? " is-active" : "");
      button.textContent = t(level.labelKey);
      button.setAttribute("aria-pressed", String(level.id === state.difficulty));
      button.addEventListener("click", () => setDifficulty(level.id));
      return button;
    }),
  );

  ui.difficultyHint.textContent = t("difficulty.hint", {
    factor: formatFactor(difficultyFactor()),
  });

  // Auch die Beschriftung bleibt bis zur Code-Eingabe aus dem DOM.
  if (ui.honorDrop) {
    ui.honorDrop.hidden = !state.honorTitle;
    ui.honorDrop.textContent = state.honorTitle ? t("honor.drop") : "";
  }
}

function renderChangelog() {
  if (!ui.changelog) return;

  ui.changelog.replaceChildren(
    ...VERSION_HISTORY.map((entry) => {
      const item = document.createElement("li");
      item.className = "changelog-entry" + (entry.current ? " is-current" : "");

      const head = document.createElement("div");
      head.className = "changelog-entry-head";

      const version = document.createElement("span");
      version.className = "changelog-version";
      version.textContent = `v${entry.version}`;
      head.append(version);

      if (entry.current) {
        const badge = document.createElement("span");
        badge.className = "changelog-current";
        badge.textContent = t("changelog.current");
        head.append(badge);
      }

      const itemKeys = entry.itemKeys.filter(
        (key) => state.honorTitle || !SECRET_CHANGELOG_KEYS.has(key),
      );
      if (!itemKeys.length) return null;

      const list = document.createElement("ul");
      list.className = "changelog-items";
      list.append(
        ...itemKeys.map((key) => {
          const point = document.createElement("li");
          point.textContent = t(key);
          return point;
        }),
      );

      item.append(head, list);
      return item;
    }).filter(Boolean),
  );
}

/** Legt den Titel ab – Banner, Abzeichen und Schwierigkeit verschwinden. */
function dropHonorTitle() {
  if (!state.honorTitle) return;
  if (!window.confirm(t("honor.dropConfirm"))) return;
  state.honorTitle = false;
  if (state.difficulty === "hyper") state.difficulty = "normal";
  if (state.activeTitle === "ehrengamer") state.activeTitle = null;
  saveState();
  renderStats();
  toast(t("honor.dropped"));
}

function setDifficulty(id) {
  const level = DIFFICULTY_LEVELS.find((item) => item.id === id);
  if (!level || state.difficulty === id) return;
  if (level.requiresTitle && !state.honorTitle) return;
  state.difficulty = id;
  saveState();
  renderStats();
  toast(t("difficulty.changed", { level: t(level.labelKey), factor: formatFactor(level.factor) }));
}

/* ---------- Ruhiges Scrollen ---------- */

let scrollRun = 0;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Scrollt gedämpft ans Ziel, statt hart zu springen.
 * Gibt ein Promise zurück, das nach dem letzten Bild aufgelöst wird.
 */
function gentleScrollTo(targetY, duration = 900) {
  const root = document.documentElement;
  const startY = window.scrollY;
  const maxY = Math.max(0, root.scrollHeight - window.innerHeight);
  const endY = Math.max(0, Math.min(targetY, maxY));
  const distance = endY - startY;

  if (prefersReducedMotion() || Math.abs(distance) < 2) {
    window.scrollTo(0, endY);
    return Promise.resolve();
  }

  const run = ++scrollRun;
  const previousBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  return new Promise((resolve) => {
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const step = (now) => {
      if (run !== scrollRun) {
        resolve();
        return;
      }

      const progress = Math.min(1, (now - start) / duration);
      window.scrollTo(0, startY + distance * ease(progress));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        root.style.scrollBehavior = previousBehavior;
        resolve();
      }
    };

    requestAnimationFrame(step);
  });
}

/* ---------- Startbildschirm ---------- */

let introTimer = null;

function startGame() {
  if (ui.intro.hidden || ui.intro.classList.contains("is-hidden")) return;
  ui.intro.classList.add("is-hidden");
  document.body.classList.remove("no-scroll");
  document.body.classList.remove("intro-open");
  setCheatDrawerOpen(false);
  clearTimeout(introTimer);
  introTimer = setTimeout(() => {
    ui.intro.hidden = true;
  }, 380);
}

/** Startbildschirm erneut zeigen, ohne Guthaben oder Statistik anzutasten. */
function showIntro() {
  if (!ui.intro || !ui.intro.hidden) return;
  clearTimeout(introTimer);
  ui.intro.hidden = false;
  void ui.intro.offsetWidth; // Einblend-Übergang neu starten
  ui.intro.classList.remove("is-hidden");
  document.body.classList.add("no-scroll");
  document.body.classList.add("intro-open");
  setCheatDrawerOpen(false);
  ui.introStart.focus({ preventScroll: true });
}

/**
 * Das grüne und das goldene Licht auf dem Startbildschirm ziehen ein Stück mit
 * dem Mauszeiger mit. Ohne Maus oder bei reduzierter Bewegung bleibt alles ruhig.
 */
function initIntroLights() {
  if (!ui.intro) return;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reduced.matches) return;

  let frame = 0;
  let x = 0;
  let y = 0;

  const apply = () => {
    frame = 0;
    ui.intro.style.setProperty("--lx", x.toFixed(3));
    ui.intro.style.setProperty("--ly", y.toFixed(3));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(apply);
  };

  ui.intro.addEventListener("pointermove", (event) => {
    const rect = ui.intro.getBoundingClientRect();
    // -1 … 1, gemessen von der Mitte des Bildschirms aus
    x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    schedule();
  });

  ui.intro.addEventListener("pointerleave", () => {
    x = 0;
    y = 0;
    schedule();
  });
}

function initIntro() {
  if (!ui.intro || ui.intro.hidden) return;
  document.body.classList.add("no-scroll");
  document.body.classList.add("intro-open");
  initIntroLights();
  ui.introStart.addEventListener("click", startGame);
  ui.brand.addEventListener("click", (event) => {
    event.preventDefault();
    // Erst ruhig nach oben gleiten, dann den Startbildschirm einblenden.
    gentleScrollTo(0).then(showIntro);
  });
}

/* ============================================================
   Pets – Glücksrad, Sammlung und Boni
   ============================================================ */

const PET_SEGMENTS = PETS.length;
const PET_SEGMENT_ANGLE = 360 / PET_SEGMENTS;

let petSpinning = false;
let petWheelRotation = 0;

function petById(id) {
  return PETS.find((pet) => pet.id === id) || null;
}

function activePet() {
  return petById(state.activePet);
}

function petWinBoost() {
  const pet = activePet();
  return pet && pet.type === "win" ? pet.value : 0;
}

function petLuckBoost() {
  const pet = activePet();
  return pet && pet.type === "luck" ? pet.value : 0;
}

/** Pet-Boost und Schwierigkeitsgrad auf eine Auszahlung anwenden. */
function boostPayout(amount) {
  const boost = petWinBoost();
  const boosted = boost > 0 ? amount * (1 + boost) : amount;
  return Math.round(boosted * difficultyFactor());
}

/** Glück für zweite Chancen: Cheat-Code oder Pet – der bessere Wert zählt. */
function luckChance() {
  return Math.max(luckActive() ? LUCK_CHANCE : 0, petLuckBoost());
}

function petEffectText(pet) {
  const percent = Math.round(pet.value * 100);
  return t(pet.type === "win" ? "pets.effect.win" : "pets.effect.luck", { value: percent });
}

function buildPetWheel() {
  if (!ui.petWheel) return;

  const stops = PETS.map((pet, index) => {
    const from = index * PET_SEGMENT_ANGLE;
    return `${PET_RARITY[pet.rarity].color} ${from}deg ${from + PET_SEGMENT_ANGLE}deg`;
  });
  ui.petWheel.style.background = `conic-gradient(from 0deg, ${stops.join(", ")})`;

  ui.petWheel.replaceChildren(
    ...PETS.map((pet, index) => {
      const slot = document.createElement("span");
      slot.className = "pet-slot";
      // Emoji in die Mitte seines Segments setzen, nicht auf die Kante.
      slot.style.setProperty("--a", String(index * PET_SEGMENT_ANGLE + PET_SEGMENT_ANGLE / 2));
      slot.textContent = pet.emoji;
      return slot;
    }),
  );
}

/** Zieht ein Pet nach Seltenheitsgewicht. */
function pickPet() {
  const total = PETS.reduce((sum, pet) => sum + PET_RARITY[pet.rarity].weight, 0);
  let roll = Math.random() * total;
  for (const pet of PETS) {
    roll -= PET_RARITY[pet.rarity].weight;
    if (roll <= 0) return pet;
  }
  return PETS[PETS.length - 1];
}

function rotatePetWheel(index) {
  const center = index * PET_SEGMENT_ANGLE + PET_SEGMENT_ANGLE / 2;
  const current = petWheelRotation % 360;
  const target = ((-center % 360) + 360) % 360;
  const delta = ((target - current) % 360 + 360) % 360;
  petWheelRotation += 360 * 5 + delta;
  ui.petWheel.style.transform = `rotate(${petWheelRotation}deg)`;
}

function renderPets() {
  if (!ui.petList) return;

  ui.petCost.textContent = `${format.format(PET_SPIN_COST)} ${t("unit.chips")}`;
  ui.petSpin.textContent = t("pets.spin", { cost: format.format(PET_SPIN_COST) });
  ui.petSpin.disabled = petSpinning || state.balance < PET_SPIN_COST;

  const pet = activePet();
  ui.petStatus.textContent = pet
    ? t("pets.boostLine", { name: pet.name, effect: petEffectText(pet) })
    : t("pets.noPet");

  renderPetBadge();
  if (ui.petInventory && !ui.petInventory.hidden) renderPetInventory();

  ui.petList.replaceChildren(
    ...PETS.map((candidate) => {
      const owned = state.pets.includes(candidate.id);
      const isActive = state.activePet === candidate.id;

      const card = document.createElement("article");
      card.className =
        "pet-card" + (owned ? " is-owned" : " is-locked") + (isActive ? " is-active" : "");

      const emoji = document.createElement("span");
      emoji.className = "pet-emoji";
      emoji.textContent = candidate.emoji;

      const body = document.createElement("div");
      body.className = "pet-body";

      const name = document.createElement("strong");
      name.textContent = candidate.name;

      const rarity = document.createElement("span");
      rarity.className = `pet-rarity ${candidate.rarity}`;
      rarity.textContent = t(`pets.rarity.${candidate.rarity}`);

      const effect = document.createElement("span");
      effect.className = "pet-effect";
      effect.textContent = petEffectText(candidate);

      body.append(name, rarity, effect);
      card.append(emoji, body);

      if (owned) {
        const action = document.createElement("button");
        action.type = "button";
        action.className = "btn btn-ghost pet-action";
        action.textContent = isActive ? t("pets.active") : t("pets.equip");
        action.disabled = isActive;
        action.addEventListener("click", () => {
          state.activePet = candidate.id;
          saveState();
          renderPets();
          renderStats();
          toast(t("pets.equipped", { name: candidate.name }));
        });
        card.append(action);
      }

      return card;
    }),
  );
}

/** Kleines Abzeichen unten links: aktives Pet und sein Bonus. */
function renderPetBadge() {
  if (!ui.petBadge) return;

  const pet = activePet();
  ui.petBadge.hidden = state.pets.length === 0;
  ui.petBadgeEmoji.textContent = pet ? pet.emoji : "🐾";
  ui.petBadgeBoost.textContent = pet ? `+${Math.round(pet.value * 100)} %` : "";
  ui.petBadge.dataset.type = pet ? pet.type : "";
  ui.petBadge.setAttribute("aria-label", t("pets.open"));
  ui.petBadge.title = pet ? `${pet.name} – ${petEffectText(pet)}` : t("pets.open");
}

/** Inventar: nur Pets, die schon am Rad gezogen wurden. */
function renderPetInventory() {
  if (!ui.petInventoryList) return;

  const owned = PETS.filter((pet) => state.pets.includes(pet.id));
  ui.petInventoryCount.textContent = t("pets.inventoryCount", {
    count: owned.length,
    total: PETS.length,
  });

  ui.petInventoryList.replaceChildren(
    ...owned.map((pet) => {
      const isActive = state.activePet === pet.id;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "pet-card pet-card--pick" + (isActive ? " is-active" : "");
      button.disabled = isActive;

      const emoji = document.createElement("span");
      emoji.className = "pet-emoji";
      emoji.textContent = pet.emoji;

      const body = document.createElement("div");
      body.className = "pet-body";

      const name = document.createElement("strong");
      name.textContent = pet.name;

      const rarity = document.createElement("span");
      rarity.className = `pet-rarity ${pet.rarity}`;
      rarity.textContent = t(`pets.rarity.${pet.rarity}`);

      const effect = document.createElement("span");
      effect.className = "pet-effect";
      effect.textContent = petEffectText(pet);

      const stateLabel = document.createElement("span");
      stateLabel.className = "pet-pick-label";
      stateLabel.textContent = isActive ? t("pets.active") : t("pets.equip");

      body.append(name, rarity, effect);
      button.append(emoji, body, stateLabel);
      button.addEventListener("click", () => {
        state.activePet = pet.id;
        saveState();
        renderPets();
        renderStats();
        closePetInventory();
        toast(t("pets.equipped", { name: pet.name }));
      });

      return button;
    }),
  );
}

function openPetInventory() {
  if (!state.pets.length) {
    toast(t("pets.noPetYet"));
    return;
  }
  renderPetInventory();
  ui.petInventory.hidden = false;
  ui.petBadge.setAttribute("aria-expanded", "true");
  document.body.classList.add("no-scroll");
  ui.petInventoryClose.focus({ preventScroll: true });
}

function closePetInventory() {
  if (!ui.petInventory || ui.petInventory.hidden) return;
  ui.petInventory.hidden = true;
  ui.petBadge.setAttribute("aria-expanded", "false");
  if (ui.intro.hidden) document.body.classList.remove("no-scroll");
  ui.petBadge.focus({ preventScroll: true });
}

async function spinPetWheel() {
  if (petSpinning) return;
  if (state.balance < PET_SPIN_COST) {
    toast(t("pets.notEnough", { cost: format.format(PET_SPIN_COST) }));
    return;
  }

  // Kauf, keine Wette – deshalb ohne takeBet().
  state.balance -= PET_SPIN_COST;
  petSpinning = true;
  ui.petResult.textContent = t("pets.spinning");
  ui.petResult.className = "result";
  renderPets();
  renderWallet();
  saveState();

  const pet = pickPet();
  rotatePetWheel(PETS.indexOf(pet));

  await sleep(4000);

  if (state.pets.includes(pet.id)) {
    state.balance += PET_DUPLICATE_REFUND;
    ui.petResult.textContent = t("pets.duplicate", {
      name: pet.name,
      amount: format.format(PET_DUPLICATE_REFUND),
    });
    ui.petResult.className = "result";
  } else {
    state.pets.push(pet.id);
    if (!state.activePet) state.activePet = pet.id;
    ui.petResult.textContent = t("pets.won", {
      emoji: pet.emoji,
      name: pet.name,
      rarity: t(`pets.rarity.${pet.rarity}`),
      effect: petEffectText(pet),
    });
    ui.petResult.className = "result win";
    toast(t("pets.wonToast", { name: pet.name }));
  }

  petSpinning = false;
  renderPets();
  renderWallet();
  renderStats();
  saveState();
}

/* ---------- Cheat-Codes ---------- */

const LUCK_DURATION = 2 * 60 * 1000;
const LUCK_CHANCE = 0.75;

const CHEAT_CODES = new Map([
  ["geld", { kind: "chips", amount: 1000, labelKey: "cheat.codes.geld" }],
  ["reich", { kind: "chips", amount: 10000, labelKey: "cheat.codes.reich" }],
  ["alles", { kind: "chips", amount: 100000, labelKey: "cheat.codes.alles" }],
  ["null", { kind: "zero", labelKey: "cheat.codes.null" }],
  ["luckyme", { kind: "luck", labelKey: "cheat.codes.luck" }],
  // Geheim: taucht nicht in der Liste auf.
  ["dealer", { kind: "unlock", labelKey: "cheat.codes.dealer", secret: true }],
  ["thehostsnameismax", { kind: "infinite", labelKey: "cheat.codes.max", secret: true }],
  ["eastcoaster", { kind: "honor", labelKey: "cheat.codes.eastcoaster", secret: true }],
]);

function luckActive() {
  return Number(state.luckUntil) > Date.now();
}

function formatClock(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function renderLuck() {
  if (!ui.luckBadge) return;
  const remaining = Number(state.luckUntil) - Date.now();
  ui.luckBadge.hidden = remaining <= 0;
  if (remaining > 0) ui.luckTime.textContent = formatClock(remaining);
}


function showCheatFeedback(text, tone = "") {
  for (const hint of [ui.cheatHint, ui.cheatDrawerHint]) {
    if (!hint) continue;
    hint.textContent = text;
    hint.className = "cheat-hint" + (tone ? ` ${tone}` : "");
  }
}

function redeemCheat(raw) {
  const code = raw.trim().toLowerCase();

  if (!code) {
    showCheatFeedback(t("cheat.empty"), "err");
    return false;
  }

  const cheat = CHEAT_CODES.get(code);
  if (!cheat) {
    showCheatFeedback(t("cheat.unknown", { code: raw.trim() }), "err");
    return false;
  }

  const label = t(cheat.labelKey);

  if (cheat.kind === "chips") {
    state.balance += cheat.amount;
    showCheatFeedback(t("cheat.redeemed", { label }), "ok");
    toast(t("cheat.credited", { label }));
  } else if (cheat.kind === "zero") {
    state.balance = 0;
    showCheatFeedback(t("cheat.zeroDone"), "ok");
    toast(t("cheat.zeroToast"));
  } else if (cheat.kind === "infinite") {
    state.balance = Number.POSITIVE_INFINITY;
    showCheatFeedback(t("cheat.maxDone"), "ok");
    toast(t("cheat.maxToast"));
  } else if (cheat.kind === "luck") {
    state.luckUntil = Date.now() + LUCK_DURATION;
    showCheatFeedback(t("cheat.luckDone"), "ok");
    toast(t("cheat.luckToast"));
    renderLuck();
  } else if (cheat.kind === "honor") {
    state.honorTitle = true;
    // Ohne aktiven Titel direkt anzeigen – wie vor der Titelauswahl.
    if (!state.activeTitle) state.activeTitle = "ehrengamer";
    showCheatFeedback(t("cheat.honorDone"), "ok");
    toast(t("cheat.honorToast"));
  } else if (cheat.kind === "unlock") {
    showCheatFeedback(t("dealer.unlocked"), "ok");
    unlockDealer();
  }

  saveState();
  renderWallet();
  renderStats();
  ui.cheatInput.value = "";
  ui.cheatDrawerInput.value = "";
  return true;
}

/* ---------- Cheat-Codes ---------- */

function buildCheatItems() {
  return Array.from(CHEAT_CODES)
    .filter(([, cheat]) => !cheat.secret)
    .map(([code, cheat]) => {
      const li = document.createElement("li");
      const key = document.createElement("code");
      key.textContent = code.toUpperCase();
      const effect = document.createElement("span");
      effect.textContent = t(cheat.labelKey);
      li.append(key, effect);
      return li;
    });
}

function renderCheatList() {
  ui.cheatDrawerList.replaceChildren(...buildCheatItems());
}

/* ---------- Cheat-Leiste oben auf der Spielseite ---------- */

function setCheatDrawerOpen(open) {
  ui.cheatDrawer.classList.toggle("is-open", open);
  ui.cheatDrawerToggle.setAttribute("aria-expanded", String(open));
  ui.cheatDrawerToggle.setAttribute(
    "aria-label",
    open ? t("cheat.close") : t("cheat.open"),
  );
  ui.cheatDrawerPanel.setAttribute("aria-hidden", String(!open));
  ui.cheatDrawerPanel.inert = !open;
}

let drawerDrag = null;

function bindCheatDrawer() {
  setCheatDrawerOpen(false);

  ui.cheatDrawerToggle.addEventListener("pointerdown", (event) => {
    drawerDrag = { y: event.clientY, moved: false };
    try {
      ui.cheatDrawerToggle.setPointerCapture(event.pointerId);
    } catch {
      /* Ohne Pointer-Capture funktioniert das Ziehen nur über dem Griff. */
    }
  });

  ui.cheatDrawerToggle.addEventListener("pointermove", (event) => {
    if (!drawerDrag) return;
    if (Math.abs(event.clientY - drawerDrag.y) > 10) drawerDrag.moved = true;
  });

  ui.cheatDrawerToggle.addEventListener("pointerup", (event) => {
    if (!drawerDrag) return;
    const dy = event.clientY - drawerDrag.y;
    const dragged = drawerDrag.moved;
    drawerDrag = null;

    if (!dragged) {
      setCheatDrawerOpen(!ui.cheatDrawer.classList.contains("is-open"));
      return;
    }

    // Nach unten ziehen öffnet, nach oben ziehen schließt.
    setCheatDrawerOpen(dy > 0);
  });

  ui.cheatDrawerToggle.addEventListener("pointercancel", () => {
    drawerDrag = null;
  });

  ui.cheatDrawerToggle.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.code === "Space") {
      event.preventDefault();
      setCheatDrawerOpen(!ui.cheatDrawer.classList.contains("is-open"));
    }
  });

  ui.cheatDrawerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    redeemCheat(ui.cheatDrawerInput.value);
  });

  // Klick daneben schließt die Leiste.
  document.addEventListener("click", (event) => {
    if (!ui.cheatDrawer.classList.contains("is-open")) return;
    const target = event.target instanceof HTMLElement ? event.target : null;
    if (target && target.closest("#cheat-drawer")) return;
    setCheatDrawerOpen(false);
  });
}

/* ---------- Notizansicht ---------- */

const NOTES_DOCUMENT_TITLE = "Notizen – Geschichte";
const NOTES_FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%93%84%3C/text%3E%3C/svg%3E";

let notesOpen = false;
let notesRestore = null;
let lastNotesEscape = 0;

// Die Notizseite soll den ganzen Bildschirm füllen. Verweigert der Browser das
// Vollbild (eingebetteter Rahmen, iOS, fehlende Berechtigung), bleibt sie offen.
function setNotesFullscreen(on) {
  const ignore = () => {};
  try {
    if (on && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(ignore);
      return;
    }
    if (!on && document.fullscreenElement) document.exitFullscreen().catch(ignore);
  } catch (error) {
    // Methode fehlt oder wirft sofort – dann eben ohne Vollbild.
  }
}

function setNotesOpen(open) {
  if (open === notesOpen || !ui.notesView) return;
  notesOpen = open;

  ui.notesView.hidden = !open;
  document.body.classList.toggle("notes-open", open);
  setNotesFullscreen(open);

  const favicon = document.querySelector('link[rel="icon"]');
  if (open) {
    notesRestore = { title: document.title, favicon: favicon ? favicon.getAttribute("href") : "" };
    document.title = NOTES_DOCUMENT_TITLE;
    if (favicon) favicon.setAttribute("href", NOTES_FAVICON);
    return;
  }

  if (notesRestore) {
    document.title = notesRestore.title;
    if (favicon && notesRestore.favicon) favicon.setAttribute("href", notesRestore.favicon);
    notesRestore = null;
  }
}

/* ---------- Aktionen ---------- */

function topUp() {
  if (state.balance >= TOPUP_LIMIT) {
    toast(t("topup.limit", { limit: TOPUP_LIMIT }));
    return;
  }
  state.balance += TOPUP_AMOUNT;
  toast(t("topup.done", { amount: format.format(TOPUP_AMOUNT) }));
  renderWallet();
  renderStats();
  saveState();
}

function resetAll() {
  if (!window.confirm(t("reset.confirm"))) return;
  // Titel und Schwierigkeit sind Freischaltungen und überleben den Reset.
  const { honorTitle, difficulty, titles, activeTitle } = state;
  state = { ...defaultState(), recent: [], honorTitle, difficulty, titles, activeTitle };
  saveState();
  ui.slotResult.textContent = t("slots.ready");
  ui.slotResult.className = "result";
  ui.rouletteResult.className = "ball";
  ui.rouletteResult.textContent = "–";
  ui.betSummary.textContent = t("roulette.choose");
  resetTables();
  // Der Dealer-Raum hat keinen Tab mehr – nach dem Reset zurück zu den Slots.
  if (ui.dealerPanel.classList.contains("is-active")) showPanel("slots");
  ui.dealerResult.textContent = t("dealer.ready");
  ui.dealerResult.className = "result";
  renderAll();
  toast(t("reset.done"));
}

/* ---------- Start ---------- */

function renderAll() {
  renderWallet();
  renderSlotBets();
  renderPaytable();
  renderRouletteBets();
  renderBetSelection();
  renderRecent();
  renderBlackjack();
  renderPoker();
  renderPokerPaytable();
  renderHorses();
  renderRr();
  renderPets();
  renderDealerBets();
  renderDealerPaytable();
  renderCheatList();
  renderStats();
  renderLuck();
}

/* ---------- Sprache wechseln ---------- */

function relocalize() {
  applyTheme(document.documentElement.dataset.theme || "dark");

  const idle =
    !slotsBusy &&
    !dealerBusy &&
    !rouletteBusy &&
    !raceRunning &&
    !rr.active &&
    !blackjack.active &&
    poker.phase !== "holding";

  if (idle) {
    buildRouletteTable();
    buildTrack();
    resetTables();
    ui.slotResult.textContent = t("slots.ready");
    ui.slotResult.className = "result";
    ui.rouletteResult.className = "ball";
    ui.rouletteResult.textContent = "–";
    renderAll();
  } else {
    // Mitten in einer Runde nur Beschriftungen tauschen, nicht die Runde anfassen.
    buildRouletteTable();
    renderSlotBets();
    renderPaytable();
    renderRouletteBets();
    renderBetSelection();
    renderPokerPaytable();
    renderDealerBets();
    renderDealerPaytable();
    renderHorses();
    renderRr();
    renderPets();
    renderWallet();
    renderStats();
  }

  setCheatDrawerOpen(ui.cheatDrawer.classList.contains("is-open"));
  renderLuck();
}

window.onLanguageChange = relocalize;

function init() {
  initTheme();
  initIntro();

  ui.tabs.forEach((tab) => {
    tab.addEventListener("click", () => showPanel(tab.dataset.panel));
  });

  buildRouletteTable();
  buildTrack();
  buildCylinder();
  buildPetWheel();

  ui.slotSpin.addEventListener("click", spinSlots);
  ui.rouletteSpin.addEventListener("click", spinRoulette);
  ui.bjDeal.addEventListener("click", dealBlackjack);
  ui.bjHit.addEventListener("click", hitBlackjack);
  ui.bjStand.addEventListener("click", standBlackjack);
  ui.pokerDeal.addEventListener("click", dealPoker);
  ui.pokerDraw.addEventListener("click", drawPoker);
  ui.horseStart.addEventListener("click", startHorseRace);
  ui.rrPull.addEventListener("click", pullTrigger);
  ui.rrCash.addEventListener("click", cashOutRr);
  ui.petSpin.addEventListener("click", spinPetWheel);
  ui.petBadge.addEventListener("click", openPetInventory);
  ui.petInventoryClose.addEventListener("click", closePetInventory);
  ui.petInventory.querySelector("[data-close-inventory]").addEventListener("click", closePetInventory);
  ui.dealerSpin.addEventListener("click", spinDealer);
  ui.topup.addEventListener("click", topUp);
  ui.reset.addEventListener("click", resetAll);
  if (ui.honorDrop) ui.honorDrop.addEventListener("click", dropHonorTitle);

  if (ui.notesTrigger) ui.notesTrigger.addEventListener("click", () => setNotesOpen(true));
  if (ui.notesBack) ui.notesBack.addEventListener("click", () => setNotesOpen(false));

  // Die Esc-Taste des Browsers beendet das Vollbild, ohne dass das Spiel davon
  // erfährt – dann soll auch die Notizseite verschwinden.
  document.addEventListener("fullscreenchange", () => {
    if (notesOpen && !document.fullscreenElement) setNotesOpen(false);
  });

  ui.cheatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    redeemCheat(ui.cheatInput.value);
  });

  bindCheatDrawer();
  renderCheatList();
  renderLuck();
  setInterval(renderLuck, 1000);

  document.addEventListener("keydown", (event) => {
    // F2 oder zweimal schnell Escape blendet die Notizansicht ein und wieder aus.
    if (event.key === "F2") {
      event.preventDefault();
      setNotesOpen(!notesOpen);
      return;
    }

    const now = Date.now();
    if (event.key === "Escape") {
      const doubleEscape = now - lastNotesEscape < 600;
      lastNotesEscape = doubleEscape ? 0 : now;
      if (doubleEscape) {
        event.preventDefault();
        setNotesOpen(!notesOpen);
        return;
      }
    }

    // Solange die Notizen offen sind, bedient keine andere Taste das Spiel.
    if (notesOpen) return;

    const target = event.target instanceof HTMLElement ? event.target : null;
    const inCheatForm = target ? target.closest("#cheat-form") !== null : false;
    const inDrawer = target ? target.closest("#cheat-drawer") !== null : false;
    const typing =
      target !== null &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

    // Solange der Startbildschirm offen ist, startet jede dieser Tasten das Spiel –
    // außer man tippt gerade einen Cheat-Code.
    if (!ui.intro.hidden) {
      if (typing || inCheatForm) {
        if (event.key === "Escape" && target) target.blur();
        return;
      }

      // Die Sprachwahl bedient sich selbst (Tastatur und Klick).
      if (target !== null && target.closest(".lang-switch") !== null) return;

      if (event.key === "Enter" || event.code === "Space" || event.key === "Escape") {
        event.preventDefault();
        startGame();
      }
      return;
    }

    // Escape schließt zuerst das Pet-Inventar.
    if (event.key === "Escape" && ui.petInventory && !ui.petInventory.hidden) {
      event.preventDefault();
      closePetInventory();
      return;
    }

    // Escape schließt die obere Cheat-Leiste.
    if (event.key === "Escape" && ui.cheatDrawer.classList.contains("is-open")) {
      event.preventDefault();
      setCheatDrawerOpen(false);
      ui.cheatDrawerToggle.focus();
      return;
    }

    // Tippen und Bedienen der Leiste löst keinen Dreh aus.
    if (typing || inDrawer) return;

    if (event.code !== "Space") return;
    if (document.activeElement instanceof HTMLElement && document.activeElement.tagName === "BUTTON") return;
    const slotsVisible = ui.panels.some((p) => p.id === "panel-slots" && p.classList.contains("is-active"));
    if (!slotsVisible) return;
    event.preventDefault();
    spinSlots();
  });

  renderAll();
}

init();
