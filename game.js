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
const SLOT_TRIPLE = { "7": 50, "💎": 20, "⭐": 10, "🔔": 5, "🍋": 3, "🍒": 2 };
const SLOT_PAIR = 1; // Einsatz zurück
const BETS = [10, 25, 50, 100];

const RED_NUMBERS = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

const EVEN_MONEY_BETS = [
  { key: "rot", label: "Rot", multiplier: 2, color: "red", test: (n) => RED_NUMBERS.has(n) },
  { key: "schwarz", label: "Schwarz", multiplier: 2, color: "black", test: (n) => n !== 0 && !RED_NUMBERS.has(n) },
  { key: "gerade", label: "Gerade", multiplier: 2, test: (n) => n !== 0 && n % 2 === 0 },
  { key: "ungerade", label: "Ungerade", multiplier: 2, test: (n) => n % 2 === 1 },
  { key: "niedrig", label: "1 – 18", multiplier: 2, test: (n) => n >= 1 && n <= 18 },
  { key: "hoch", label: "19 – 36", multiplier: 2, test: (n) => n >= 19 },
];

/* ---------- Zustand ---------- */

const format = new Intl.NumberFormat("de-DE");

function defaultState() {
  return {
    balance: START_BALANCE,
    slotBet: 25,
    rouletteBet: 25,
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
    return state;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    const { selection, ...rest } = state;
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...rest, selection: selection ? { key: selection.key } : null }),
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
  intro: $("intro"),
  introStart: $("intro-start"),
  brand: $("brand-home"),
  themeToggle: $("theme-toggle"),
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
  const light = theme === "light";
  document.documentElement.dataset.theme = light ? "light" : "dark";
  ui.themeIcon.textContent = light ? "🌙" : "☀";
  ui.themeText.textContent = light ? "Dunkel" : "Hell";
  ui.themeToggle.setAttribute("aria-pressed", String(light));
  ui.themeToggle.setAttribute(
    "aria-label",
    light ? "Zu dunklem Design wechseln" : "Zu hellem Design wechseln",
  );
  try {
    localStorage.setItem(THEME_KEY, light ? "light" : "dark");
  } catch {
    /* Die Design-Wahl ist optional, das Spiel läuft auch ohne Speicher. */
  }
}

function initTheme() {
  let theme = "dark";
  try {
    theme = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
  } catch {
    /* Standard bleibt das dunkle Design. */
  }
  applyTheme(theme);

  ui.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(next);
  });
}

function numberColor(n) {
  if (n === 0) return "green";
  return RED_NUMBERS.has(n) ? "red" : "black";
}

function findSelection(key) {
  if (key == null) return null;
  const even = EVEN_MONEY_BETS.find((b) => b.key === key);
  if (even) return even;
  const match = /^zahl:(\d{1,2})$/.exec(key);
  if (match) {
    const n = Number(match[1]);
    if (n >= 0 && n <= 36) {
      return { key, label: `Zahl ${n}`, multiplier: 36, test: (value) => value === n };
    }
  }
  return null;
}

/* ---------- Guthaben ---------- */

function takeBet(amount) {
  if (state.balance < amount) {
    toast("Nicht genug Chips. Setz weniger oder füll nach.");
    return false;
  }
  state.balance -= amount;
  state.wagered += amount;
  state.rounds += 1;
  return true;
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
  if (a === b || b === c || a === c) return bet * SLOT_PAIR;
  return 0;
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
      label: `${symbol} ${symbol} ${symbol}`,
      value: `${multiplier}×`,
    })),
    { label: "zwei gleiche", value: "1× (Einsatz zurück)" },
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

async function spinSlots() {
  if (slotsBusy) return;
  const bet = state.slotBet;
  if (!takeBet(bet)) return;

  slotsBusy = true;
  ui.slotSpin.disabled = true;
  ui.slotResult.textContent = "Die Walzen drehen …";
  ui.slotResult.className = "result";
  renderWallet();
  saveState();

  const results = ui.reels.map(() => randomSymbol());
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

  const payout = slotPayout(results, bet);
  const [a] = results;

  if (payout > bet) {
    payWin(payout);
    ui.slotResult.textContent = `Dreimal ${a} – ${format.format(payout)} Chips zurück! (+${format.format(payout - bet)})`;
    ui.slotResult.className = "result win";
    toast(`Gewinn: +${format.format(payout - bet)} Chips`);
  } else if (payout === bet) {
    payWin(payout);
    ui.slotResult.textContent = `Zwei gleiche – Einsatz zurück (${format.format(payout)} Chips).`;
    ui.slotResult.className = "result";
  } else {
    ui.slotResult.textContent = `Nichts. −${format.format(bet)} Chips.`;
    ui.slotResult.className = "result loss";
  }

  renderWallet();
  saveState();
  slotsBusy = false;
  ui.slotSpin.disabled = state.balance < state.slotBet;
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
    ui.betSummary.innerHTML =
      `Deine Wette: <strong>${state.selection.label}</strong> · ${format.format(state.rouletteBet)} Chips · ` +
      `Auszahlung ${state.selection.multiplier}×`;
  } else {
    ui.betSummary.textContent = "Wähle ein Feld für deine Wette.";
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
      button.textContent = bet.label;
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
    button.setAttribute("aria-label", `Zahl ${n} ${numberColor(n) === "red" ? "rot" : numberColor(n) === "green" ? "grün" : "schwarz"}`);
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
  if (!selection) return toast("Wähle zuerst ein Feld.");
  if (!takeBet(bet)) return;

  rouletteBusy = true;
  ui.rouletteSpin.disabled = true;
  renderWallet();
  saveState();

  const ball = ui.rouletteResult;
  ball.className = "ball rolling";
  ui.betSummary.textContent = "Die Kugel läuft …";

  for (let i = 0; i < 10; i++) {
    ball.textContent = String(randomInt(37));
    await sleep(90);
  }

  const result = randomInt(37);
  const color = numberColor(result);
  ball.textContent = String(result);
  ball.className = `ball ${color}`;

  state.recent = [result, ...state.recent].slice(0, 10);
  renderRecent();

  const won = selection.test(result);
  const payout = won ? bet * selection.multiplier : 0;

  if (payout > 0) {
    payWin(payout);
    toast(`Gewinn: +${format.format(payout - bet)} Chips`);
    ui.betSummary.innerHTML =
      `<strong>${result}</strong> (${color === "green" ? "grün" : color === "red" ? "rot" : "schwarz"}) – ` +
      `${selection.label} gewinnt: <strong>+${format.format(payout - bet)}</strong> Chips.`;
  } else {
    ui.betSummary.innerHTML =
      `<strong>${result}</strong> (${color === "green" ? "grün" : color === "red" ? "rot" : "schwarz"}) – ` +
      `${selection.label} verliert: −${format.format(bet)} Chips.`;
  }

  renderWallet();
  saveState();
  rouletteBusy = false;
  renderBetSelection();
}

/* ---------- Statistik ---------- */

function renderStats() {
  const net = state.won - state.wagered;
  const cards = [
    { label: "Guthaben", value: `${format.format(state.balance)} Chips` },
    { label: "Runden", value: format.format(state.rounds) },
    { label: "Gesetzt", value: `${format.format(state.wagered)} Chips` },
    { label: "Gewonnen", value: `${format.format(state.won)} Chips` },
    {
      label: "Bilanz",
      value: `${net >= 0 ? "+" : "−"}${format.format(Math.abs(net))} Chips`,
      tone: net > 0 ? "plus" : net < 0 ? "minus" : "",
    },
    { label: "Größter Einzelgewinn", value: `${format.format(state.biggestWin)} Chips` },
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

  renderWallet();
}

/* ---------- Startbildschirm ---------- */

let introTimer = null;

function startGame() {
  if (ui.intro.hidden || ui.intro.classList.contains("is-hidden")) return;
  ui.intro.classList.add("is-hidden");
  document.body.classList.remove("no-scroll");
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
  ui.introStart.focus({ preventScroll: true });
}

function initIntro() {
  if (!ui.intro || ui.intro.hidden) return;
  document.body.classList.add("no-scroll");
  ui.introStart.addEventListener("click", startGame);
  ui.brand.addEventListener("click", (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "auto" });
    showIntro();
  });
}

/* ---------- Aktionen ---------- */

function topUp() {
  if (state.balance >= TOPUP_LIMIT) {
    toast(`Nachfüllen geht erst unter ${TOPUP_LIMIT} Chips.`);
    return;
  }
  state.balance += TOPUP_AMOUNT;
  toast(`+${format.format(TOPUP_AMOUNT)} Chips. Bitte nicht für bare Münze nehmen.`);
  renderWallet();
  renderStats();
  saveState();
}

function resetAll() {
  if (!window.confirm("Guthaben und Statistik auf den Startwert zurücksetzen?")) return;
  state = { ...defaultState(), recent: [] };
  saveState();
  ui.slotResult.textContent = "Bereit. Einsatz wählen, dann drehen.";
  ui.slotResult.className = "result";
  ui.rouletteResult.className = "ball";
  ui.rouletteResult.textContent = "–";
  ui.betSummary.textContent = "Wähle ein Feld für deine Wette.";
  ui.slotSpin.disabled = false;
  renderAll();
  toast("Alles zurückgesetzt. Frisches Spielgeld.");
}

/* ---------- Start ---------- */

function renderAll() {
  renderWallet();
  renderSlotBets();
  renderPaytable();
  renderRouletteBets();
  renderBetSelection();
  renderRecent();
  renderStats();
  ui.slotSpin.disabled = state.balance < state.slotBet;
}

function init() {
  initTheme();
  initIntro();

  ui.tabs.forEach((tab) => {
    tab.addEventListener("click", () => showPanel(tab.dataset.panel));
  });

  buildRouletteTable();

  ui.slotSpin.addEventListener("click", spinSlots);
  ui.rouletteSpin.addEventListener("click", spinRoulette);
  ui.topup.addEventListener("click", topUp);
  ui.reset.addEventListener("click", resetAll);

  document.addEventListener("keydown", (event) => {
    // Solange der Startbildschirm offen ist, startet jede dieser Tasten das Spiel.
    if (!ui.intro.hidden) {
      if (event.key === "Enter" || event.code === "Space" || event.key === "Escape") {
        event.preventDefault();
        startGame();
      }
      return;
    }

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
