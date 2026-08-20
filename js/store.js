/* ============================================================
   store.js — LocalStorage-Schicht
   Alles bleibt auf diesem Gerät. Kein Server, kein Konto.
   ============================================================ */

const Store = (() => {
  const KEY = 'fitlorena.v1';

  const EMPTY = {
    profile: null,     // {name, sex, age, height, weight, goal, activity, trainingDays, likes[], dislikes[], weakness[]}
    workouts: [],      // [{id, date, planId, name, express, exercises:[{key,sets:[{done,value}]}], durationSec}]
    meals: {},         // { '2026-08-20': {breakfast:{text,photo}, lunch:.., dinner:.., snack:.., protein:'yes'|'no'|null} }
    photos: [],        // [{id, date, dataUrl, note}]
    weights: [],       // [{date, kg}] — Gewichtsverlauf aus dem Profil
    activeWorkout: null,
    lastExpress: null,
    lastPlan: null     // welches Training zuletzt lief, für den A/B-Wechsel
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredCloneSafe(EMPTY);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredCloneSafe(EMPTY), parsed);
    } catch (e) {
      console.warn('Konnte gespeicherte Daten nicht lesen, starte leer.', e);
      return structuredCloneSafe(EMPTY);
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      // Quota überschritten — fast immer wegen Fotos
      console.error(e);
      if (typeof UI !== 'undefined' && UI.toast) {
        UI.toast('Speicher voll — lösch ein paar alte Fotos unter Fortschritt.');
      } else {
        alert('Der Browser-Speicher ist voll. Lösche ein paar alte Fotos im Bereich Fortschritt.');
      }
      return false;
    }
  }

  /* ---------- Datum-Helfer ---------- */
  function todayKey() { return dateKey(new Date()); }

  function dateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseKey(key) {
    const [y, m, d] = key.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function addDays(d, n) {
    const c = new Date(d);
    c.setDate(c.getDate() + n);
    return c;
  }

  /** Montag der Woche, in der d liegt */
  function startOfWeek(d) {
    const c = new Date(d);
    const wd = (c.getDay() + 6) % 7; // Mo=0 … So=6
    c.setDate(c.getDate() - wd);
    c.setHours(0, 0, 0, 0);
    return c;
  }

  /* ---------- Profil ---------- */
  function getProfile()  { return state.profile; }
  function hasProfile()  { return !!(state.profile && state.profile.weight); }

  function setProfile(p) {
    const prev = state.profile;
    state.profile = p;
    // Gewichtsänderung als Verlaufspunkt mitschreiben
    if (p && p.weight && (!prev || prev.weight !== p.weight)) {
      const today = todayKey();
      state.weights = state.weights.filter(w => w.date !== today);
      state.weights.push({ date: today, kg: p.weight });
    }
    save();
  }

  function getWeights() {
    return state.weights.slice().sort((a, b) => a.date.localeCompare(b.date));
  }

  /** Zielwerte aus dem Profil, mit Rückfall auf allgemeine Richtwerte */
  function goals() {
    const p = state.profile;
    if (p && typeof ProfileCalc !== 'undefined') {
      const c = ProfileCalc.all(p);
      if (c) return c;
    }
    return { kcal: 2000, protein: 100, bmr: 1400, tdee: 2000 };
  }

  /* ---------- Workouts ---------- */
  function getWorkouts() {
    return state.workouts.slice().sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  }

  function workoutsOn(key) {
    return state.workouts.filter(w => w.date === key);
  }

  function addWorkout(w) {
    state.workouts.push(w);
    if (!w.express) state.lastPlan = w.planId;   // Express bricht die Rotation nicht
    save();
  }

  /** Welcher Plan-Satz gilt: Fettabbau, Aufbau oder Split */
  function planSet() {
    const key = typeof planSetKeyFor === 'function' ? planSetKeyFor(state.profile) : 'cut';
    return PLAN_SETS[key] ? Object.assign({ key }, PLAN_SETS[key]) : Object.assign({ key: 'cut' }, PLAN_SETS.cut);
  }

  /** Die Pläne rotieren der Reihe nach — die App merkt sich, was dran ist */
  function nextPlanId() {
    const ids = planSet().ids;
    const i = ids.indexOf(state.lastPlan);
    return ids[(i + 1) % ids.length];   // unbekannt (-1) → erster Plan
  }

  /**
   * Progressions-Check: Wurde dieselbe Übung in den letzten beiden
   * Trainings mit demselben Gewicht komplett durchgezogen?
   * Dann ist es Zeit für mehr — das ist der Kern des Muskelaufbaus.
   */
  function shouldProgress(exKey) {
    const relevant = state.workouts
      .filter(w => w.exercises.some(e => e.key === exKey))
      .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
      .slice(0, 2);
    if (relevant.length < 2) return null;

    const values = relevant.map(w => {
      const ex = w.exercises.find(e => e.key === exKey);
      const allDone = ex.sets.length > 0 && ex.sets.every(s => s.done);
      const vals = ex.sets.map(s => parseFloat(s.value)).filter(v => !isNaN(v) && v > 0);
      return { allDone, value: vals.length ? Math.max(...vals) : null };
    });

    if (!values.every(v => v.allDone && v.value !== null)) return null;
    if (values[0].value !== values[1].value) return null;

    const step = values[0].value >= 40 ? 5 : values[0].value >= 15 ? 2.5 : 1;
    return { current: values[0].value, suggest: values[0].value + step };
  }

  function deleteWorkout(id) {
    state.workouts = state.workouts.filter(w => w.id !== id);
    save();
  }

  function workoutsThisWeek() {
    const start = startOfWeek(new Date());
    const startK = dateKey(start);
    const endK = dateKey(addDays(start, 6));
    return state.workouts.filter(w => w.date >= startK && w.date <= endK).length;
  }

  function workoutsThisMonth() {
    const now = new Date();
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    return state.workouts.filter(w => w.date.startsWith(prefix)).length;
  }

  /** Zuletzt genutztes Gewicht/Wert pro Übung */
  function lastValueFor(exKey) {
    const sorted = state.workouts
      .slice()
      .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
    for (const w of sorted) {
      const ex = w.exercises.find(e => e.key === exKey);
      if (!ex) continue;
      const vals = ex.sets.map(s => parseFloat(s.value)).filter(v => !isNaN(v) && v > 0);
      if (vals.length) return { value: Math.max(...vals), date: w.date };
    }
    return null;
  }

  /** Historie der Bestwerte pro Übung, alt → neu */
  function historyFor(exKey) {
    return state.workouts
      .slice()
      .sort((a, b) => a.date.localeCompare(b.date) || a.id - b.id)
      .map(w => {
        const ex = w.exercises.find(e => e.key === exKey);
        if (!ex) return null;
        const vals = ex.sets.map(s => parseFloat(s.value)).filter(v => !isNaN(v) && v > 0);
        if (!vals.length) return null;
        return { date: w.date, value: Math.max(...vals) };
      })
      .filter(Boolean);
  }

  /* ---------- Aktives Workout (übersteht Reload) ---------- */
  function getActive()      { return state.activeWorkout; }
  function setActive(w)     { state.activeWorkout = w; save(); }
  function clearActive()    { state.activeWorkout = null; save(); }

  function getLastExpress() { return state.lastExpress; }
  function setLastExpress(id) { state.lastExpress = id; save(); }

  /* ---------- Mahlzeiten ---------- */
  const MEAL_SLOTS = [
    { key: 'breakfast', label: 'Frühstück', emoji: '🌅' },
    { key: 'lunch',     label: 'Mittag',    emoji: '☀️' },
    { key: 'dinner',    label: 'Abendessen',emoji: '🌙' },
    { key: 'snack',     label: 'Snacks',    emoji: '🍏' }
  ];

  function getDay(key) {
    const d = state.meals[key];
    if (d) return d;
    return { breakfast: null, lunch: null, dinner: null, snack: null, protein: null };
  }

  function setMeal(key, slot, entry) {
    if (!state.meals[key]) state.meals[key] = getDay(key);
    // leere Einträge wieder entfernen, damit "hat dokumentiert" ehrlich bleibt
    if (entry && !entry.text && !entry.photo) entry = null;
    state.meals[key][slot] = entry;
    pruneDay(key);
    save();
  }

  function setProtein(key, val) {
    if (!state.meals[key]) state.meals[key] = getDay(key);
    state.meals[key].protein = state.meals[key].protein === val ? null : val;
    pruneDay(key);
    save();
  }

  function pruneDay(key) {
    const d = state.meals[key];
    if (!d) return;
    const hasAny = MEAL_SLOTS.some(s => d[s.key]) || d.protein !== null;
    if (!hasAny) delete state.meals[key];
  }

  function hasMeals(key) {
    const d = state.meals[key];
    return !!d && MEAL_SLOTS.some(s => d[s.key]);
  }

  function hasProtein(key) {
    const d = state.meals[key];
    return !!d && d.protein === 'yes';
  }

  /* ---------- Fotos ---------- */
  function getPhotos() {
    return state.photos.slice().sort((a, b) => b.date.localeCompare(a.date));
  }

  function addPhoto(p) {
    state.photos.push(p);
    return save();
  }

  function deletePhoto(id) {
    state.photos = state.photos.filter(p => p.id !== id);
    save();
  }

  /* ---------- Streak ---------- */
  /** Ein Tag ist aktiv, wenn trainiert ODER Essen dokumentiert wurde. */
  function isActiveDay(key) {
    return workoutsOn(key).length > 0 || hasMeals(key);
  }

  /**
   * Streak = Kette aktiver Tage bis heute.
   * Heute noch nichts gemacht? Dann zählt die Kette bis gestern weiter —
   * die Streak reißt erst, wenn ein ganzer Tag leer geblieben ist.
   */
  function currentStreak() {
    let cursor = new Date();
    if (!isActiveDay(dateKey(cursor))) {
      cursor = addDays(cursor, -1);
      if (!isActiveDay(dateKey(cursor))) return 0;
    }
    let n = 0;
    while (isActiveDay(dateKey(cursor))) {
      n++;
      cursor = addDays(cursor, -1);
      if (n > 3650) break;
    }
    return n;
  }

  /* ---------- Export / Import / Reset ---------- */
  function exportJson() {
    return JSON.stringify(state, null, 2);
  }

  function importJson(text) {
    const parsed = JSON.parse(text);
    if (typeof parsed !== 'object' || parsed === null) throw new Error('Ungültiges Format');
    state = Object.assign(structuredCloneSafe(EMPTY), parsed);
    save();
  }

  function reset() {
    state = structuredCloneSafe(EMPTY);
    localStorage.removeItem(KEY);
  }

  function storageBytes() {
    try { return new Blob([localStorage.getItem(KEY) || '']).size; }
    catch (e) { return (localStorage.getItem(KEY) || '').length; }
  }

  return {
    MEAL_SLOTS,
    todayKey, dateKey, parseKey, addDays, startOfWeek,
    getProfile, setProfile, hasProfile, getWeights, goals,
    getWorkouts, workoutsOn, addWorkout, deleteWorkout,
    nextPlanId, planSet, shouldProgress,
    workoutsThisWeek, workoutsThisMonth, lastValueFor, historyFor,
    getActive, setActive, clearActive, getLastExpress, setLastExpress,
    getDay, setMeal, setProtein, hasMeals, hasProtein,
    getPhotos, addPhoto, deletePhoto,
    isActiveDay, currentStreak,
    exportJson, importJson, reset, storageBytes
  };
})();

/* ============================================================
   Bild-Helfer — verkleinert Fotos, bevor sie im LocalStorage landen.
   Ohne das ist der 5-MB-Speicher nach drei Handyfotos voll.
   ============================================================ */
const ImageUtil = {
  /**
   * @param {File} file
   * @param {number} maxSize  längste Kante in px
   * @param {number} quality  0..1 JPEG-Qualität
   * @returns {Promise<string>} data:image/jpeg;base64,...
   */
  compress(file, maxSize = 900, quality = 0.72) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Datei konnte nicht gelesen werden'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Das ist kein lesbares Bild'));
        img.onload = () => {
          let { width, height } = img;
          const scale = Math.min(1, maxSize / Math.max(width, height));
          width = Math.round(width * scale);
          height = Math.round(height * scale);

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }
};
