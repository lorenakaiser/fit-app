/* ============================================================
   app.js — Views, Interaktion, Rendering
   ============================================================ */

(() => {
  'use strict';

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const DAY_SHORT = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
  const MONTHS = ['Januar','Februar','März','April','Mai','Juni',
                  'Juli','August','September','Oktober','November','Dezember'];

  /* ============================================================
     UI-Helfer
     ============================================================ */
  let toastTimer = null;

  window.UI = {
    toast(msg, ms = 2800) {
      const el = $('#toast');
      el.textContent = msg;
      el.hidden = false;
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { el.hidden = true; }, ms);
    },
    modal(html) {
      $('#modalContent').innerHTML = html;
      $('#modalBackdrop').hidden = false;
      document.body.style.overflow = 'hidden';
    },
    closeModal() {
      $('#modalBackdrop').hidden = true;
      $('#modalContent').innerHTML = '';
      document.body.style.overflow = '';
    },
    confetti() {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const colors = ['#7C9885', '#A9C3B0', '#E5A87C', '#D9A7A0', '#5F7C68'];
      for (let i = 0; i < 42; i++) {
        const p = document.createElement('div');
        p.className = 'confetti';
        p.style.left = Math.random() * 100 + 'vw';
        p.style.background = colors[i % colors.length];
        p.style.animationDuration = (1.6 + Math.random() * 1.2) + 's';
        p.style.animationDelay = (Math.random() * 0.35) + 's';
        document.body.appendChild(p);
        setTimeout(() => p.remove(), 3400);
      }
    }
  };

  /* ============================================================
     ONBOARDING
     ============================================================ */
  let onbDraft = null;
  let onbEditMode = false;

  function openOnboarding(edit = false) {
    onbEditMode = edit;
    onbDraft = Object.assign({}, ONBOARDING.defaults, Store.getProfile() || {});
    onbDraft.likes = (onbDraft.likes || []).slice();
    onbDraft.dislikes = (onbDraft.dislikes || []).slice();
    onbDraft.weakness = (onbDraft.weakness || []).slice();

    $('#onbTitle').textContent = edit ? 'Profil ändern' : ONBOARDING.intro.title;
    $('#onbText').textContent = edit
      ? 'Ändere, was sich geändert hat. Deine Trainings und Einträge bleiben erhalten.'
      : ONBOARDING.intro.text;
    $('#onbSubmit').textContent = edit ? 'Speichern' : "Los geht's";
    $('#onbCancel').hidden = !edit;

    renderOnboardingForm();
    $('#onboarding').hidden = false;
    document.body.style.overflow = 'hidden';
    window.scrollTo(0, 0);
  }

  function closeOnboarding() {
    $('#onboarding').hidden = true;
    document.body.style.overflow = '';
  }

  function renderOnboardingForm() {
    $('#onbForm').innerHTML = ONBOARDING.fields.map(f => {
      let body = '';

      if (f.type === 'text' || f.type === 'number') {
        body = `
          <div class="onb-input-row">
            <input class="onb-input" type="${f.type === 'number' ? 'number' : 'text'}"
                   ${f.type === 'number' ? 'inputmode="decimal"' : ''}
                   data-field="${f.key}"
                   ${f.min !== undefined ? `min="${f.min}"` : ''}
                   ${f.max !== undefined ? `max="${f.max}"` : ''}
                   ${f.step !== undefined ? `step="${f.step}"` : ''}
                   placeholder="${esc(f.placeholder || '')}"
                   value="${esc(onbDraft[f.key] != null ? onbDraft[f.key] : '')}">
            ${f.suffix ? `<span class="onb-suffix">${esc(f.suffix)}</span>` : ''}
          </div>`;
      }

      if (f.type === 'choice') {
        const inline = f.options.every(o => !o.desc);
        body = `<div class="onb-choices ${inline ? 'inline' : ''}">
          ${f.options.map(o => `
            <button type="button" class="onb-choice ${String(onbDraft[f.key]) === String(o.value) ? 'on' : ''}"
                    data-choice="${f.key}" data-value="${esc(o.value)}">
              <span class="onb-radio"></span>
              <span class="onb-choice-body">
                <span class="onb-choice-label">${esc(o.label)}</span>
                ${o.desc ? `<span class="onb-choice-desc">${esc(o.desc)}</span>` : ''}
              </span>
            </button>`).join('')}
        </div>`;
      }

      if (f.type === 'tags') {
        const cls = f.key === 'dislikes' ? 'no' : f.key === 'weakness' ? 'weak' : '';
        body = `<div class="onb-tags">
          ${f.options.map(o => `
            <button type="button" class="onb-tag ${cls} ${(onbDraft[f.key] || []).includes(o) ? 'on' : ''}"
                    data-tag="${f.key}" data-value="${esc(o)}">${esc(o)}</button>`).join('')}
        </div>`;
      }

      return `
        <div class="onb-field">
          <div class="onb-label">${esc(f.label)}</div>
          ${f.hint ? `<div class="onb-hint">${esc(f.hint)}</div>` : ''}
          ${body}
        </div>`;
    }).join('');

    updateOnboardingPreview();
  }

  function updateOnboardingPreview() {
    const c = ProfileCalc.all(onbDraft);
    const box = $('#onbPreview');
    if (!c) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = `
      <h4>Daraus rechnet die App</h4>
      <div class="onb-preview-nums">
        <div class="onb-preview-num"><b>${c.kcal}</b><span>kcal am Tag</span></div>
        <div class="onb-preview-num"><b>${c.protein} g</b><span>Protein am Tag</span></div>
      </div>
      ${esc(ProfileCalc.explain(onbDraft))}`;
  }

  function submitOnboarding() {
    for (const f of ONBOARDING.fields) {
      if (!f.required) continue;
      const v = onbDraft[f.key];
      if (v === '' || v == null) {
        UI.toast(`Fehlt noch: ${f.label}`);
        return;
      }
      if (f.type === 'number') {
        const n = Number(v);
        if (isNaN(n) || n < f.min || n > f.max) {
          UI.toast(`${f.label}: bitte einen Wert zwischen ${f.min} und ${f.max}`);
          return;
        }
        onbDraft[f.key] = n;
      }
    }
    onbDraft.name = String(onbDraft.name).trim();
    onbDraft.trainingDays = Number(onbDraft.trainingDays);

    Store.setProfile(onbDraft);
    closeOnboarding();
    render();
    UI.toast(onbEditMode
      ? 'Profil aktualisiert.'
      : `Willkommen, ${onbDraft.name}. Deine Ziele stehen.`, 3400);
  }

  /* ============================================================
     Navigation
     ============================================================ */
  let currentView = 'heute';

  function switchView(name) {
    currentView = name;
    $$('.view').forEach(v => { v.hidden = (v.id !== 'view-' + name); });
    $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.view === name));
    window.scrollTo(0, 0);
    render();
  }

  function render() {
    renderHeader();
    if (currentView === 'heute')       renderHeute();
    if (currentView === 'training')    renderTraining();
    if (currentView === 'rezepte')     renderRecipes();
    if (currentView === 'essen')       renderMeals();
    if (currentView === 'fortschritt') renderProgress();
  }

  function renderHeader() {
    const now = new Date();
    const p = Store.getProfile();
    $('#brandTitle').textContent = p && p.name ? `Hey ${p.name}` : 'Fit & Definiert';
    $('#todayLabel').textContent =
      `${DAY_SHORT[(now.getDay() + 6) % 7]}, ${now.getDate()}. ${MONTHS[now.getMonth()]}`;
    const streak = Store.currentStreak();
    $('#streakCount').textContent = streak;
    $('#streakPill').classList.toggle('cold', streak === 0);
  }

  /* ============================================================
     VIEW: HEUTE
     ============================================================ */
  function renderHeute() {
    const today = Store.todayKey();
    const p = Store.getProfile();

    const seed = Number(today.replace(/-/g, '')) % QUOTES.length;
    $('#heroQuote').textContent = QUOTES[seed];

    const target = p ? p.trainingDays : 3;
    $('#statWeekWorkouts').innerHTML =
      Store.workoutsThisWeek() + `<span class="stat-sub">/${target}</span>`;
    $('#statStreak').textContent = Store.currentStreak();
    $('#statMonth').textContent = Store.workoutsThisMonth();

    renderGoalCard(today);

    const day = Store.getDay(today);
    const checks = [
      { done: Store.workoutsOn(today).length > 0, label: 'Trainiert',            go: 'training' },
      { done: Store.hasMeals(today),              label: 'Essen dokumentiert',   go: 'essen' },
      { done: day.protein === 'yes',              label: 'Genug Protein dabei',  go: 'protein' }
    ];
    $('#todayChecks').innerHTML = checks.map(c => `
      <div class="check-row ${c.done ? 'done' : ''}" data-check="${c.go}">
        <div class="check-mark">✓</div>
        <div class="check-label">${esc(c.label)}</div>
        <div class="check-go">›</div>
      </div>`).join('');

    // Nächstes Training auf der Aktionskarte
    const nextId = Store.nextPlanId();
    const plan = PLANS[nextId];
    $('#nextPlanTitle').textContent = plan.short;
    $('#nextPlanDesc').textContent = `Heute dran · ${plan.minutes} Min`;

    renderWeekStrip();
  }

  function renderGoalCard(dateK) {
    const day = Store.getDay(dateK);
    const sum = FoodParser.parseDay(day);
    const goal = Store.goals();
    const box = $('#goalCard');

    if (!sum.items.length) {
      box.innerHTML = `
        <div class="goal-note" style="margin:0">
          Noch nichts notiert. Dein Tagesziel: <b>${goal.kcal} kcal</b> und <b>${goal.protein} g Protein</b>.
          Tipp die Mahlzeiten im Essen-Tab ein, dann rechnet die App mit.
        </div>`;
      return;
    }

    const kcalPct = Math.min(140, Math.round(sum.kcal / goal.kcal * 100));
    const pPct = Math.min(140, Math.round(sum.protein / goal.protein * 100));
    const kcalCls = kcalPct > 110 ? 'over' : kcalPct >= 70 ? 'ok' : 'under';
    const pCls = pPct >= 90 ? 'ok' : 'under';

    box.innerHTML = `
      <div class="goal-row">
        <div class="goal-top">
          <div class="goal-name">Kalorien</div>
          <div class="goal-nums"><b>${Feedback.range(sum.kcal)}</b> von ${goal.kcal}</div>
        </div>
        <div class="goal-track"><div class="goal-fill ${kcalCls}" style="width:${Math.min(100, kcalPct)}%"></div></div>
      </div>
      <div class="goal-row">
        <div class="goal-top">
          <div class="goal-name">Protein</div>
          <div class="goal-nums"><b>${Math.round(sum.protein)} g</b> von ${goal.protein} g</div>
        </div>
        <div class="goal-track"><div class="goal-fill ${pCls}" style="width:${Math.min(100, pPct)}%"></div></div>
      </div>
      <div class="goal-note">${esc(shortVerdict(sum, goal))}</div>`;
  }

  function shortVerdict(sum, goal) {
    const pLeft = Math.round(goal.protein - sum.protein);
    const kLeft = goal.kcal - sum.kcal;
    if (pLeft > 25) return `Dir fehlen noch rund ${pLeft} g Protein. Ein Becher Magerquark deckt davon 33 g.`;
    if (pLeft > 0)  return `Fast am Proteinziel — noch etwa ${pLeft} g. Zwei Eier oder ein Skyr reichen.`;
    if (kLeft < -200) return 'Über dem Kalorienziel. Kein Drama, morgen wieder normal essen.';
    if (kLeft > 400) return `Protein passt. Es sind noch rund ${kLeft} kcal frei — iss ruhig noch was.`;
    return 'Protein und Kalorien passen. Genau so sieht ein guter Tag aus.';
  }

  function renderWeekStrip() {
    const start = Store.startOfWeek(new Date());
    const todayK = Store.todayKey();
    let html = '';
    for (let i = 0; i < 7; i++) {
      const d = Store.addDays(start, i);
      const k = Store.dateKey(d);
      const dots = [];
      if (Store.workoutsOn(k).length) dots.push('<i class="dot dot-train"></i>');
      if (Store.hasMeals(k))          dots.push('<i class="dot dot-food"></i>');
      if (Store.hasProtein(k))        dots.push('<i class="dot dot-protein"></i>');
      html += `
        <div class="day-cell ${k === todayK ? 'today' : ''}">
          <div class="day-name">${DAY_SHORT[i]}</div>
          <div class="day-num">${d.getDate()}</div>
          <div class="day-dots">${dots.join('')}</div>
        </div>`;
    }
    $('#weekStrip').innerHTML = html;
  }

  /* ============================================================
     VIEW: TRAINING
     ============================================================ */
  let timerInterval = null;

  function renderTraining() {
    const active = Store.getActive();
    $('#workoutIdle').hidden = !!active;
    $('#workoutActive').hidden = !active;

    if (active) {
      renderActiveWorkout(active);
      startTimerLoop();
    } else {
      stopTimerLoop();
      renderNextHint();
      renderPlanList();
      renderHistory();
      $('#explainPlans').textContent =
        Store.planSet().key === 'cut'
          ? 'Was ist der Unterschied zwischen A und B?'
          : 'Wie funktioniert mein Plan?';
    }
  }

  function renderNextHint() {
    const set = Store.planSet();
    const next = Store.nextPlanId();
    const last = Store.getWorkouts().filter(w => !w.express)[0];
    $('#nextHint').innerHTML = last
      ? `Zuletzt: <b>${esc(PLANS[last.planId] ? PLANS[last.planId].short : last.name)}</b> am ${esc(formatDate(last.date))}. Heute ist <b>${esc(PLANS[next].short)}</b> dran.`
      : `Dein Plan: <b>${esc(set.label)}</b>. Fang mit <b>${esc(PLANS[next].short)}</b> an — die App merkt sich danach, was jeweils folgt.`;
  }

  function renderPlanList() {
    const set = Store.planSet();
    const next = Store.nextPlanId();
    // heutigen Plan nach oben, Rest in Reihenfolge dahinter, Express zuletzt
    const start = set.ids.indexOf(next);
    const ordered = set.ids.slice(start).concat(set.ids.slice(0, start));
    const ids = ordered.concat([nextExpressId()]);

    $('#planList').innerHTML = ids.map((id, i) => {
      const p = PLANS[id];
      const names = p.exercises.map(k => EXERCISES[k].name).join(' · ');
      const sets = p.sets || 3;
      return `
        <button class="plan-card ${p.express ? 'express' : ''}" data-plan="${p.id}">
          <div class="plan-emoji">${p.emoji}</div>
          <div class="plan-body">
            <div class="plan-name">${esc(p.name)}${i === 0 ? ' — heute dran' : ''}</div>
            <div class="plan-meta">${p.minutes} Min · ${p.exercises.length} Übungen · ${sets} Sätze<br>${esc(names)}</div>
          </div>
          <div class="plan-go">›</div>
        </button>`;
    }).join('');
  }

  function nextExpressId() {
    const last = Store.getLastExpress();
    const idx = EXPRESS_IDS.indexOf(last);
    return EXPRESS_IDS[(idx + 1) % EXPRESS_IDS.length];
  }

  function renderHistory() {
    const list = Store.getWorkouts().slice(0, 12);
    if (!list.length) {
      $('#workoutHistory').innerHTML =
        `<div class="empty">Noch kein Training aufgezeichnet.<br>Das erste startest du oben — 45 Minuten und du hast es hinter dir.</div>`;
      return;
    }
    $('#workoutHistory').innerHTML = list.map(w => {
      const sets = w.exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0);
      const weights = w.exercises.map(e => {
        const vals = e.sets.map(s => parseFloat(s.value)).filter(v => !isNaN(v) && v > 0);
        if (!vals.length || !EXERCISES[e.key]) return null;
        return `${EXERCISES[e.key].name.split(' ')[0]} ${Math.max(...vals)}${EXERCISES[e.key].unit}`;
      }).filter(Boolean).join(' · ');
      return `
        <div class="history-row">
          <div class="history-emoji">${w.express ? '⚡' : '🏋️'}</div>
          <div class="history-body">
            <div class="history-title">${esc(w.name)}</div>
            <div class="history-meta">${esc(formatDate(w.date))} · ${sets} Sätze · ${Math.round((w.durationSec || 0) / 60)} Min${weights ? ' · ' + esc(weights) : ''}</div>
          </div>
          <button class="history-del" data-del-workout="${w.id}" title="Löschen">🗑</button>
        </div>`;
    }).join('');
  }

  function formatDate(key) {
    const d = Store.parseKey(key);
    if (key === Store.todayKey()) return 'Heute';
    if (key === Store.dateKey(Store.addDays(new Date(), -1))) return 'Gestern';
    return `${DAY_SHORT[(d.getDay() + 6) % 7]}, ${d.getDate()}.${d.getMonth() + 1}.`;
  }

  function startWorkout(planId) {
    const plan = PLANS[planId];
    if (!plan) return;
    const w = {
      id: Date.now(),
      date: Store.todayKey(),
      planId: plan.id,
      name: plan.name,
      express: !!plan.express,
      startedAt: Date.now(),
      durationSec: 0,
      exercises: plan.exercises.map(key => ({
        key,
        // Aufbau-Pläne geben mehr Sätze vor als die Übung selbst
        sets: Array.from({ length: plan.sets || EXERCISES[key].sets }, () => ({ done: false, value: '' }))
      }))
    };
    // Startgewicht vorbelegen: Steigerung wenn fällig, sonst der letzte Wert
    w.exercises.forEach(ex => {
      const prog = Store.shouldProgress(ex.key);
      const last = Store.lastValueFor(ex.key);
      const start = prog ? prog.suggest : (last ? last.value : null);
      if (start !== null) ex.sets.forEach(s => { s.value = String(start); });
    });
    if (plan.express) Store.setLastExpress(plan.id);
    Store.setActive(w);
    switchView('training');
  }

  function renderActiveWorkout(w) {
    $('#activeWorkoutName').textContent = w.name;
    const total = w.exercises.reduce((n, e) => n + e.sets.length, 0);
    const done  = w.exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0);
    $('#activeProgress').textContent = `${done} / ${total} Sätze`;
    $('#workoutProgressFill').style.width = (total ? (done / total) * 100 : 0) + '%';

    $('#exerciseList').innerHTML = w.exercises.map((ex, ei) => {
      const meta = EXERCISES[ex.key];
      const last = Store.lastValueFor(ex.key);
      const prog = Store.shouldProgress(ex.key);
      const complete = ex.sets.every(s => s.done);
      return `
        <div class="exercise-card ${complete ? 'complete' : ''}">
          <div class="ex-head">
            <div class="ex-name">${esc(meta.name)}</div>
            <button class="ex-info-btn" data-info="${ex.key}" title="Technik ansehen">ℹ️</button>
          </div>
          <div class="ex-target">
            ${ex.sets.length} × ${esc(meta.reps)} · ${esc(meta.muscle)}
            ${prog
              ? `<br><span class="ex-progress">↑ Zweimal ${prog.current} ${meta.unit} durchgezogen — heute ${prog.suggest} ${meta.unit} probieren</span>`
              : last ? `<br><span class="ex-last">Letztes Mal: ${last.value} ${meta.unit}</span>` : ''}
          </div>
          ${ex.sets.map((s, si) => `
            <div class="set-row">
              <div class="set-label">Satz ${si + 1}</div>
              <input class="set-input" type="number" inputmode="decimal" step="0.5" min="0"
                     placeholder="—" value="${esc(s.value)}"
                     data-ex="${ei}" data-set="${si}" aria-label="Satz ${si + 1} ${esc(meta.unit)}">
              <div class="set-unit">${esc(meta.unit)}</div>
              <button class="set-check ${s.done ? 'on' : ''}" data-toggle-ex="${ei}" data-toggle-set="${si}"
                      aria-label="Satz ${si + 1} abhaken">✓</button>
            </div>`).join('')}
        </div>`;
    }).join('');
  }

  function startTimerLoop() {
    stopTimerLoop();
    tickTimer();
    timerInterval = setInterval(tickTimer, 1000);
  }
  function stopTimerLoop() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }
  function tickTimer() {
    const w = Store.getActive();
    if (!w) { stopTimerLoop(); return; }
    const sec = Math.floor((Date.now() - w.startedAt) / 1000);
    const el = $('#activeTimer');
    if (el) el.textContent =
      `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  }

  function finishWorkout() {
    const w = Store.getActive();
    if (!w) return;
    const done = w.exercises.reduce((n, e) => n + e.sets.filter(s => s.done).length, 0);
    if (done === 0) { UI.toast('Noch kein Satz abgehakt — hak mindestens einen ab.'); return; }
    w.durationSec = Math.floor((Date.now() - w.startedAt) / 1000);
    delete w.startedAt;
    Store.addWorkout(w);
    Store.clearActive();
    stopTimerLoop();
    UI.confetti();
    UI.toast(FINISH_LINES[Math.floor(Math.random() * FINISH_LINES.length)], 3200);
    switchView('heute');
  }

  function cancelWorkout() {
    if (!confirm('Training verwerfen? Die eingetragenen Werte gehen verloren.')) return;
    Store.clearActive();
    stopTimerLoop();
    render();
  }

  function showExpressPrompt() {
    const p = PLANS[nextExpressId()];
    const line = EXPRESS_LINES[Math.floor(Math.random() * EXPRESS_LINES.length)];
    UI.modal(`
      <div class="recipe-detail">
        <h3>⚡ Die 10-Minuten-Regel</h3>
        <p class="rd-meta">${esc(line)}</p>
        <h4>Dein Express-Workout heute</h4>
        <ul>${p.exercises.map(k => `<li><strong>${esc(EXERCISES[k].name)}</strong> — ${EXERCISES[k].sets} × ${esc(EXERCISES[k].reps)}</li>`).join('')}</ul>
        <div class="rd-note">Regel: Du machst nur diese zwei Übungen. Wenn du danach weitermachen willst, gerne — aber du musst nicht. Die Streak zählt so oder so.</div>
        <button class="btn btn-primary btn-block" data-plan="${p.id}">Los, 15 Minuten</button>
      </div>`);
  }

  function showExerciseInfo(key) {
    const e = EXERCISES[key];
    UI.modal(`
      <div class="recipe-detail">
        <h3>${esc(e.name)}</h3>
        <p class="rd-meta">${e.sets} Sätze × ${esc(e.reps)} · ${esc(e.muscle)}</p>
        <h4>Ausführung</h4>
        <p style="line-height:1.7;font-size:14px">${esc(e.cue)}</p>
        <h4>Wenn es heute nicht passt</h4>
        <p style="line-height:1.7;font-size:14px">${esc(e.alt)}</p>
        <div class="rd-note">${esc(e.lazy)}</div>
      </div>`);
  }

  function showPlanExplanation() {
    const set = Store.planSet();
    const info = PLAN_INFO[set.key] || PLAN_INFO.cut;
    UI.modal(`
      <div class="recipe-detail">
        <h3>${esc(info.title)}</h3>
        <p class="rd-meta">${esc(set.note)}</p>
        ${info.blocks.map(b => `
          <h4>${esc(b.h)}</h4>
          <p style="line-height:1.7;font-size:14px">${esc(b.p)}</p>`).join('')}
        <div class="rd-note">Oben in der Trainingsansicht steht immer, welche Einheit heute dran ist. Du musst dir nichts merken. Der Plan wechselt automatisch mit, wenn du unter Profil dein Ziel oder deine Trainingstage änderst.</div>
      </div>`);
  }

  /* ============================================================
     VIEW: REZEPTE
     ============================================================ */
  let recipeFilter = 'all';

  function renderRecipes() {
    renderWeaknessSection();

    $('#recipeFilters').innerHTML = RECIPE_CATEGORIES.map(c =>
      `<button class="chip ${recipeFilter === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(c.label)}</button>`
    ).join('');

    const p = Store.getProfile() || {};
    const dislikes = (p.dislikes || []).map(d => d.toLowerCase());
    const likes = (p.likes || []).map(l => l.toLowerCase());

    let list = recipeFilter === 'all' ? RECIPES.slice() : RECIPES.filter(r => r.cat === recipeFilter);

    // No-Gos raus: Rezept fliegt, wenn eine Zutat eine abgelehnte enthält
    let hidden = 0;
    list = list.filter(r => {
      const bad = (r.tags || []).some(t =>
        dislikes.some(d => t.toLowerCase().includes(d) || d.includes(t.toLowerCase())));
      if (bad) hidden++;
      return !bad;
    });

    // Lieblingszutaten zuerst
    const score = r => (r.tags || []).filter(t =>
      likes.some(l => t.toLowerCase().includes(l) || l.includes(t.toLowerCase()))).length;
    list.sort((a, b) => score(b) - score(a));

    $('#recipeGrid').innerHTML = list.map(r => `
      <button class="recipe-card ${score(r) >= 2 ? 'match' : ''}" data-recipe="${r.id}">
        <div class="recipe-emoji">${r.emoji}</div>
        <div class="recipe-name">${esc(r.name)}</div>
        <div class="recipe-tags">
          <span class="tag time">${r.minutes === 0 ? 'kein Kochen' : r.minutes + ' Min'}</span>
          ${r.protein >= 20 ? `<span class="tag protein">${r.protein} g Protein</span>` : ''}
        </div>
      </button>`).join('') + (hidden ? `
      <div class="hint" style="grid-column:1/-1">${hidden} ${hidden === 1 ? 'Rezept ist' : 'Rezepte sind'} wegen deiner No-Gos ausgeblendet. Ändern kannst du das unter Fortschritt → Profil.</div>` : '');
  }

  function renderWeaknessSection() {
    const p = Store.getProfile();
    const weak = (p && p.weakness) || [];
    const box = $('#weaknessSection');
    if (!weak.length) { box.innerHTML = ''; return; }
    box.innerHTML = `
      <h2 class="section-title">Deine Schwachstellen</h2>
      <p class="section-hint">Strategien statt Verbote. Antippen für konkrete Tipps.</p>
      <div class="weak-grid">
        ${weak.filter(w => WEAKNESS_TIPS[w]).map(w => `
          <button class="weak-card" data-weak="${esc(w)}">
            <span class="weak-emoji">${WEAKNESS_TIPS[w].emoji}</span>
            <span class="weak-name">${esc(WEAKNESS_TIPS[w].headline)}</span>
          </button>`).join('')}
      </div>`;
  }

  function showWeakness(key) {
    const w = WEAKNESS_TIPS[key];
    if (!w) return;
    UI.modal(`
      <div class="weak-detail">
        <div style="font-size:34px;margin-bottom:6px">${w.emoji}</div>
        <h3>${esc(w.headline)}</h3>
        <p class="intro">${esc(w.intro)}</p>
        <ul>${w.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      </div>`);
  }

  function openRecipe(id) {
    const r = RECIPES.find(x => x.id === id);
    if (!r) return;
    UI.modal(`
      <div class="recipe-detail">
        <div style="font-size:34px;margin-bottom:6px">${r.emoji}</div>
        <h3>${esc(r.name)}</h3>
        <p class="rd-meta">${r.minutes === 0 ? 'Keine Zubereitung nötig' : r.minutes + ' Minuten'}${r.protein ? ` · ca. ${r.protein} g Protein · ca. ${r.kcal} kcal` : ''}</p>
        <h4>${r.cat === 'canteen' ? 'Was du brauchst' : 'Zutaten'}</h4>
        <ul>${r.ingredients.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
        <h4>${r.cat === 'canteen' ? 'So gehst du vor' : 'Zubereitung'}</h4>
        <ol>${r.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>
        <div class="rd-note">${esc(r.note)}</div>
      </div>`);
  }

  /* ============================================================
     VIEW: ESSEN
     ============================================================ */
  let mealDate = Store.todayKey();
  let mealSaveTimer = null;

  function renderMeals() {
    const isToday = mealDate === Store.todayKey();
    const d = Store.parseKey(mealDate);
    $('#mealDateLabel').textContent = isToday
      ? 'Heute'
      : `${DAY_SHORT[(d.getDay() + 6) % 7]}, ${d.getDate()}. ${MONTHS[d.getMonth()]}`;
    $('#mealNextDay').disabled = isToday;
    $('#mealNextDay').style.opacity = isToday ? .35 : 1;

    const day = Store.getDay(mealDate);

    $('#mealSlots').innerHTML = Store.MEAL_SLOTS.map(slot => {
      const entry = day[slot.key] || { text: '', photo: null };
      const filled = !!(entry.text || entry.photo);
      const r = entry.text ? FoodParser.parse(entry.text) : null;
      return `
        <div class="meal-card ${filled ? 'filled' : ''}">
          <div class="meal-head">
            <span class="meal-emoji">${slot.emoji}</span>
            <span class="meal-title">${esc(slot.label)}</span>
            ${r && r.items.length ? `<span class="tag protein">${Math.round(r.protein)} g · ${r.kcal} kcal</span>` : ''}
          </div>
          <textarea class="meal-input" rows="2" data-slot="${slot.key}"
                    placeholder="z. B. Quark mit Erdbeeren, 2 Brötchen mit Käse">${esc(entry.text || '')}</textarea>
          <div class="meal-photo-row">
            <label class="meal-photo-btn" for="mealPhoto-${slot.key}">📷 ${entry.photo ? 'Foto ersetzen' : 'Foto'}</label>
            <input type="file" id="mealPhoto-${slot.key}" accept="image/*" hidden data-photo-slot="${slot.key}">
            ${entry.photo ? `<img class="meal-thumb" src="${entry.photo}" alt="Foto ${esc(slot.label)}" data-view-photo="${slot.key}">` : ''}
            ${entry.photo ? `<button class="btn btn-ghost btn-sm" data-rm-photo="${slot.key}">Foto weg</button>` : ''}
          </div>
        </div>`;
    }).join('');

    $$('#proteinToggle button').forEach(b =>
      b.classList.toggle('on', day.protein === b.dataset.val));

    renderFeedback();
  }

  function renderFeedback() {
    const day = Store.getDay(mealDate);
    const sum = FoodParser.parseDay(day);
    const goal = Store.goals();
    const box = $('#feedbackBox');

    if (!sum.items.length) {
      box.innerHTML = `<div class="empty">Noch nichts eingetippt.<br>Schreib oben rein, was du gegessen hast — Stichworte wie "Hähnchen, Reis, Salat" reichen. Die Auswertung erscheint sofort.</div>`;
      return;
    }

    const filled = Store.MEAL_SLOTS.filter(s => day[s.key] && day[s.key].text).length;
    const complete = filled >= 3 || mealDate < Store.todayKey();
    const fb = Feedback.build(sum, goal, complete);

    box.innerHTML = `
      <div class="fb-card ${fb.tone}">
        <div class="fb-sum">
          <div class="fb-sum-item"><b>${Feedback.range(sum.kcal)}</b><span>kcal von ${goal.kcal}</span></div>
          <div class="fb-sum-item"><b>${Math.round(sum.protein)} g</b><span>Protein von ${goal.protein} g</span></div>
        </div>
        ${fb.lines.map(l => `
          <div class="fb-line"><span class="fb-icon">${l.icon}</span><span>${esc(l.text)}</span></div>`).join('')}
        <details class="fb-items">
          <summary>Was die App erkannt hat (${sum.items.length})</summary>
          ${sum.items.map(i => `
            <div class="fb-item-row">
              <span>${esc(i.name)} · ${i.grams} g</span>
              <span>${i.kcal} kcal · ${i.protein} g P</span>
            </div>`).join('')}
        </details>
        <p class="fb-disclaimer">Schätzung aus Durchschnittswerten, keine Messung — die echte Zahl kann 15 % daneben liegen. Für die Richtung reicht das völlig; zum Abwiegen ist es nicht gedacht.</p>
      </div>`;
  }

  function saveMealText(slot, text) {
    const entry = Store.getDay(mealDate)[slot] || {};
    Store.setMeal(mealDate, slot, { text: text.trim(), photo: entry.photo || null });
  }

  async function saveMealPhoto(slot, file) {
    try {
      const dataUrl = await ImageUtil.compress(file, 700, 0.6);
      const entry = Store.getDay(mealDate)[slot] || {};
      Store.setMeal(mealDate, slot, { text: entry.text || '', photo: dataUrl });
      renderMeals();
      UI.toast('Foto gespeichert.');
    } catch (err) {
      UI.toast(err.message || 'Das Foto konnte nicht gelesen werden.');
    }
  }

  /* ============================================================
     VIEW: FORTSCHRITT
     ============================================================ */
  let calCursor = new Date();

  function renderProgress() {
    renderProfileCard();
    renderCalendar();
    renderStrength();
    renderPhotos();
    renderStorageInfo();
  }

  function renderProfileCard() {
    const p = Store.getProfile();
    const box = $('#profileCard');
    if (!p) {
      box.innerHTML = `<div class="empty" style="margin:0">Kein Profil angelegt.
        <br><button class="btn btn-primary btn-sm" style="margin-top:12px" id="startOnb">Profil anlegen</button></div>`;
      return;
    }
    const c = ProfileCalc.all(p);
    const weights = Store.getWeights();
    const wDelta = weights.length > 1
      ? Math.round((weights[weights.length - 1].kg - weights[0].kg) * 10) / 10 : null;

    box.innerHTML = `
      <div class="profile-top">
        <div class="profile-avatar">${esc((p.name || '?').charAt(0).toUpperCase())}</div>
        <div>
          <div class="profile-name">${esc(p.name || 'Ohne Namen')}</div>
          <div class="profile-meta">${p.age} Jahre · ${p.height} cm · ${p.weight} kg${wDelta !== null && wDelta !== 0 ? ` (${wDelta > 0 ? '+' : ''}${wDelta} kg seit Start)` : ''}</div>
        </div>
      </div>
      <div class="profile-nums">
        <div class="profile-num"><b>${c.kcal}</b><span>kcal Tagesziel</span></div>
        <div class="profile-num"><b>${c.protein} g</b><span>Protein Tagesziel</span></div>
      </div>
      <div class="profile-explain"><b>Trainingsplan:</b> ${esc(Store.planSet().label)} · ${p.trainingDays}× pro Woche</div>
      <div class="profile-explain">${esc(ProfileCalc.explain(p))}</div>
      <div class="data-row">
        <button class="btn btn-ghost btn-sm" id="editProfile">Profil ändern</button>
        <button class="btn btn-ghost btn-sm" id="newProfile">Für jemand anderen einrichten</button>
      </div>`;
  }

  function renderCalendar() {
    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    $('#calTitle').textContent = `${MONTHS[month]} ${year}`;

    const offset = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayK = Store.todayKey();

    let html = DAY_SHORT.map(d => `<div class="cal-head">${d}</div>`).join('');
    for (let i = 0; i < offset; i++) html += '<div class="cal-day empty-cell"></div>';

    for (let day = 1; day <= daysInMonth; day++) {
      const k = Store.dateKey(new Date(year, month, day));
      const dots = [];
      if (Store.workoutsOn(k).length) dots.push('<i class="dot dot-train"></i>');
      if (Store.hasMeals(k))          dots.push('<i class="dot dot-food"></i>');
      if (Store.hasProtein(k))        dots.push('<i class="dot dot-protein"></i>');
      html += `
        <div class="cal-day ${k === todayK ? 'today' : ''} ${k > todayK ? 'future' : ''}">
          <div>${day}</div>
          <div class="cal-dots">${dots.join('')}</div>
        </div>`;
    }
    $('#calendar').innerHTML = html;
  }

  function renderStrength() {
    const keys = Object.keys(EXERCISES).filter(k => Store.historyFor(k).length > 0);
    if (!keys.length) {
      $('#strengthList').innerHTML =
        `<div class="empty">Noch keine Gewichte eingetragen.<br>Trag beim nächsten Training kurz ein, mit wie viel du gearbeitet hast — danach siehst du hier die Kurve.</div>`;
      return;
    }
    $('#strengthList').innerHTML = keys.map(k => {
      const meta = EXERCISES[k];
      const hist = Store.historyFor(k).slice(-10);
      const max = Math.max(...hist.map(h => h.value));
      const first = hist[0].value;
      const last = hist[hist.length - 1].value;
      const delta = Math.round((last - first) * 10) / 10;
      const bars = hist.map(h =>
        `<div class="spark-bar" style="height:${Math.max(8, (h.value / max) * 100)}%" title="${h.date}: ${h.value} ${meta.unit}"></div>`).join('');
      let deltaText = 'Erster Wert erfasst — ab hier wird es eine Kurve.';
      if (hist.length > 1) {
        deltaText = delta > 0 ? `+${delta} ${meta.unit} seit dem ersten Eintrag`
          : delta < 0 ? `${delta} ${meta.unit} seit dem ersten Eintrag`
          : `Stabil auf ${last} ${meta.unit} — Technik sitzt, Zeit für mehr`;
      }
      return `
        <div class="strength-row">
          <div class="strength-top">
            <div class="strength-name">${esc(meta.name)}</div>
            <div class="strength-val">${last} ${esc(meta.unit)}</div>
          </div>
          <div class="strength-spark">${bars}</div>
          <div class="strength-delta ${delta > 0 ? 'up' : ''}">${esc(deltaText)}</div>
        </div>`;
    }).join('');
  }

  function renderPhotos() {
    const photos = Store.getPhotos();
    if (!photos.length) {
      $('#photoGrid').innerHTML =
        `<div class="empty" style="grid-column:1/-1">Noch kein Foto.<br>Mach eins bei gleichem Licht, gleicher Uhrzeit, gleicher Pose — sonst vergleichst du Beleuchtung statt Fortschritt.</div>`;
      return;
    }
    $('#photoGrid').innerHTML = photos.map(p => `
      <div class="photo-card">
        <img src="${p.dataUrl}" alt="Fortschrittsfoto ${esc(p.date)}" data-full-photo="${p.id}">
        <button class="photo-del" data-del-photo="${p.id}" title="Löschen">✕</button>
        <div class="photo-meta">
          <div class="photo-date">${esc(formatDate(p.date))}</div>
          ${p.note ? `<div class="photo-note">${esc(p.note)}</div>` : ''}
        </div>
      </div>`).join('');
  }

  function renderStorageInfo() {
    const kb = Math.round(Store.storageBytes() / 1024);
    $('#storageInfo').textContent =
      `${kb} KB belegt · Alles liegt nur in diesem Browser auf diesem Gerät. Backup exportieren, bevor du den Browser-Cache leerst.`;
  }

  async function addProgressPhoto(file) {
    try {
      const dataUrl = await ImageUtil.compress(file, 1000, 0.75);
      const note = prompt('Kurze Notiz? (optional — z. B. Gewicht, Gefühl, Woche)') || '';
      const ok = Store.addPhoto({ id: Date.now(), date: Store.todayKey(), dataUrl, note: note.trim() });
      if (ok) UI.toast('Foto gespeichert. In vier Wochen wieder.');
      renderProgress();
    } catch (err) {
      UI.toast(err.message || 'Das Foto konnte nicht gelesen werden.');
    }
  }

  /* ============================================================
     Events
     ============================================================ */
  function bindEvents() {

    /* ---- Onboarding ---- */
    $('#onbForm').addEventListener('input', (e) => {
      const input = e.target.closest('[data-field]');
      if (!input) return;
      const f = ONBOARDING.fields.find(x => x.key === input.dataset.field);
      onbDraft[input.dataset.field] = f && f.type === 'number'
        ? (input.value === '' ? '' : Number(input.value))
        : input.value;
      updateOnboardingPreview();
    });

    $('#onbForm').addEventListener('click', (e) => {
      const choice = e.target.closest('[data-choice]');
      if (choice) {
        const key = choice.dataset.choice;
        const raw = choice.dataset.value;
        onbDraft[key] = isNaN(Number(raw)) ? raw : Number(raw);
        $$(`[data-choice="${key}"]`).forEach(b =>
          b.classList.toggle('on', b.dataset.value === raw));
        updateOnboardingPreview();
        return;
      }
      const tag = e.target.closest('[data-tag]');
      if (tag) {
        const key = tag.dataset.tag;
        const val = tag.dataset.value;
        const arr = onbDraft[key] || (onbDraft[key] = []);
        const i = arr.indexOf(val);
        if (i === -1) arr.push(val); else arr.splice(i, 1);
        tag.classList.toggle('on', i === -1);
      }
    });

    $('#onbSubmit').addEventListener('click', submitOnboarding);
    $('#onbCancel').addEventListener('click', () => { closeOnboarding(); render(); });

    /* ---- Tabs ---- */
    $$('.tab').forEach(t => t.addEventListener('click', () => switchView(t.dataset.view)));

    /* ---- Modal ---- */
    $('#modalClose').addEventListener('click', UI.closeModal);
    $('#modalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modalBackdrop') UI.closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#modalBackdrop').hidden) UI.closeModal();
    });

    /* ---- Heute ---- */
    $('#view-heute').addEventListener('click', (e) => {
      const card = e.target.closest('[data-action]');
      if (card) {
        const a = card.dataset.action;
        if (a === 'start-next')    startWorkout(Store.nextPlanId());
        if (a === 'start-express') showExpressPrompt();
        if (a === 'go-essen')      switchView('essen');
        if (a === 'go-rezepte')    switchView('rezepte');
        return;
      }
      const check = e.target.closest('[data-check]');
      if (check) {
        const go = check.dataset.check;
        if (go === 'protein') {
          // direkt hier umschalten, ohne Umweg über den Essen-Tab
          const today = Store.todayKey();
          Store.setProtein(today, 'yes');   // setProtein schaltet um, wenn schon gesetzt
          renderHeute();
          UI.toast(Store.hasProtein(today) ? 'Protein-Haken gesetzt.' : 'Haken entfernt.');
        } else {
          switchView(go);
        }
      }
    });

    /* ---- Plan starten (Liste + Modal) ---- */
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-plan]');
      if (!btn) return;
      UI.closeModal();
      startWorkout(btn.dataset.plan);
    });

    $('#explainPlans').addEventListener('click', showPlanExplanation);

    $('#workoutHistory').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-del-workout]');
      if (!btn) return;
      if (!confirm('Diesen Trainingseintrag löschen?')) return;
      Store.deleteWorkout(Number(btn.dataset.delWorkout));
      render();
    });

    /* ---- Aktives Workout ---- */
    $('#exerciseList').addEventListener('click', (e) => {
      const info = e.target.closest('[data-info]');
      if (info) { showExerciseInfo(info.dataset.info); return; }

      const btn = e.target.closest('[data-toggle-ex]');
      if (!btn) return;
      const w = Store.getActive();
      if (!w) return;
      const ei = Number(btn.dataset.toggleEx), si = Number(btn.dataset.toggleSet);
      const set = w.exercises[ei].sets[si];
      set.done = !set.done;
      const input = $(`.set-input[data-ex="${ei}"][data-set="${si}"]`);
      if (input) set.value = input.value;
      Store.setActive(w);

      btn.classList.toggle('on', set.done);
      btn.closest('.exercise-card').classList.toggle('complete', w.exercises[ei].sets.every(s => s.done));
      const total = w.exercises.reduce((n, ex) => n + ex.sets.length, 0);
      const done  = w.exercises.reduce((n, ex) => n + ex.sets.filter(s => s.done).length, 0);
      $('#activeProgress').textContent = `${done} / ${total} Sätze`;
      $('#workoutProgressFill').style.width = (done / total) * 100 + '%';
    });

    $('#exerciseList').addEventListener('input', (e) => {
      const input = e.target.closest('.set-input');
      if (!input) return;
      const w = Store.getActive();
      if (!w) return;
      w.exercises[Number(input.dataset.ex)].sets[Number(input.dataset.set)].value = input.value;
      Store.setActive(w);
    });

    $('#finishWorkout').addEventListener('click', finishWorkout);
    $('#cancelWorkout').addEventListener('click', cancelWorkout);

    /* ---- Rezepte ---- */
    $('#recipeFilters').addEventListener('click', (e) => {
      const chip = e.target.closest('[data-cat]');
      if (!chip) return;
      recipeFilter = chip.dataset.cat;
      renderRecipes();
    });
    $('#recipeGrid').addEventListener('click', (e) => {
      const card = e.target.closest('[data-recipe]');
      if (card) openRecipe(card.dataset.recipe);
    });
    $('#weaknessSection').addEventListener('click', (e) => {
      const card = e.target.closest('[data-weak]');
      if (card) showWeakness(card.dataset.weak);
    });

    /* ---- Essen ---- */
    $('#mealPrevDay').addEventListener('click', () => {
      mealDate = Store.dateKey(Store.addDays(Store.parseKey(mealDate), -1));
      renderMeals();
    });
    $('#mealNextDay').addEventListener('click', () => {
      if (mealDate >= Store.todayKey()) return;
      mealDate = Store.dateKey(Store.addDays(Store.parseKey(mealDate), 1));
      renderMeals();
    });

    $('#mealSlots').addEventListener('input', (e) => {
      const ta = e.target.closest('.meal-input');
      if (!ta) return;
      clearTimeout(mealSaveTimer);
      mealSaveTimer = setTimeout(() => {
        saveMealText(ta.dataset.slot, ta.value);
        ta.closest('.meal-card').classList.toggle('filled', !!ta.value.trim());
        // Erkannte Werte im Kopf der Karte aktualisieren
        const r = FoodParser.parse(ta.value);
        const head = ta.closest('.meal-card').querySelector('.meal-head');
        const old = head.querySelector('.tag');
        if (old) old.remove();
        if (r.items.length) {
          const span = document.createElement('span');
          span.className = 'tag protein';
          span.textContent = `${Math.round(r.protein)} g · ${r.kcal} kcal`;
          head.appendChild(span);
        }
        renderFeedback();
        renderHeader();
      }, 600);
    });

    $('#mealSlots').addEventListener('change', (e) => {
      const input = e.target.closest('[data-photo-slot]');
      if (!input || !input.files || !input.files[0]) return;
      saveMealPhoto(input.dataset.photoSlot, input.files[0]);
      input.value = '';
    });

    $('#mealSlots').addEventListener('click', (e) => {
      const rm = e.target.closest('[data-rm-photo]');
      if (rm) {
        const slot = rm.dataset.rmPhoto;
        const entry = Store.getDay(mealDate)[slot] || {};
        Store.setMeal(mealDate, slot, { text: entry.text || '', photo: null });
        renderMeals();
        return;
      }
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb) UI.modal(`<img class="full" src="${thumb.src}" alt="Essensfoto">`);
    });

    $('#proteinToggle').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-val]');
      if (!btn) return;
      Store.setProtein(mealDate, btn.dataset.val);
      renderMeals();
      renderHeader();
    });

    /* ---- Fortschritt ---- */
    $('#profileCard').addEventListener('click', (e) => {
      if (e.target.closest('#editProfile') || e.target.closest('#startOnb')) {
        openOnboarding(true);
      }
      if (e.target.closest('#newProfile')) {
        if (!confirm('Neues Profil für eine andere Person einrichten?\n\nDeine Trainings, Mahlzeiten und Fotos bleiben erhalten — nur die Profildaten und Ziele werden überschrieben.\n\nBesser: Exportier vorher dein Backup.')) return;
        Store.setProfile(null);
        openOnboarding(false);
      }
    });

    $('#calPrev').addEventListener('click', () => {
      calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1);
      renderCalendar();
    });
    $('#calNext').addEventListener('click', () => {
      calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1);
      renderCalendar();
    });

    $('#photoInput').addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) addProgressPhoto(e.target.files[0]);
      e.target.value = '';
    });
    $('#photoGrid').addEventListener('click', (e) => {
      const del = e.target.closest('[data-del-photo]');
      if (del) {
        if (!confirm('Dieses Foto löschen?')) return;
        Store.deletePhoto(Number(del.dataset.delPhoto));
        renderProgress();
        return;
      }
      const img = e.target.closest('[data-full-photo]');
      if (img) UI.modal(`<img class="full" src="${img.src}" alt="Fortschrittsfoto">`);
    });

    /* ---- Daten ---- */
    $('#exportData').addEventListener('click', () => {
      const blob = new Blob([Store.exportJson()], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `fit-backup-${Store.todayKey()}.json`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      UI.toast('Backup heruntergeladen.');
    });

    $('#importData').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          Store.importJson(reader.result);
          UI.toast('Backup geladen.');
          if (!Store.hasProfile()) openOnboarding(false); else render();
        } catch (err) {
          UI.toast('Die Datei konnte nicht gelesen werden.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    $('#resetData').addEventListener('click', () => {
      if (!confirm('Wirklich alle Daten löschen? Profil, Trainings, Mahlzeiten und Fotos sind danach weg.')) return;
      if (!confirm('Sicher? Das lässt sich nicht rückgängig machen.')) return;
      Store.reset();
      mealDate = Store.todayKey();
      switchView('heute');
      openOnboarding(false);
    });

    window.addEventListener('pagehide', stopTimerLoop);
  }

  /* ============================================================
     Als App installieren + Speicher dauerhaft machen
     ============================================================ */
  let installPrompt = null;

  function setupInstall() {
    // Android/Chrome meldet sich, wenn die App installierbar ist
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      installPrompt = e;
      $('#installApp').hidden = false;
    });

    $('#installApp').addEventListener('click', async () => {
      if (!installPrompt) return;
      installPrompt.prompt();
      const { outcome } = await installPrompt.userChoice;
      installPrompt = null;
      $('#installApp').hidden = true;
      if (outcome === 'accepted') UI.toast('Installiert. Ab jetzt über das Icon starten.', 3600);
    });

    window.addEventListener('appinstalled', () => {
      $('#installApp').hidden = true;
      requestPersistence();
    });
  }

  /**
   * Bittet den Browser, die Daten nicht automatisch zu löschen.
   * Ohne das räumt der Browser bei Platzmangel auch LocalStorage weg.
   * iOS gewährt das nur für Apps auf dem Home-Bildschirm — ein weiterer
   * Grund, die App dort zu installieren statt sie im Tab zu lassen.
   */
  async function requestPersistence() {
    if (!navigator.storage || !navigator.storage.persist) return;
    try {
      if (await navigator.storage.persisted()) return;
      await navigator.storage.persist();
    } catch (e) { /* nicht unterstützt — kein Problem */ }
  }

  /* ============================================================
     Start
     ============================================================ */
  function init() {
    bindEvents();
    setupInstall();
    requestPersistence();

    const active = Store.getActive();
    if (active && active.date !== Store.todayKey()) Store.clearActive();

    if (!Store.hasProfile()) {
      openOnboarding(false);
      render();
      return;
    }
    if (Store.getActive()) switchView('training');
    else render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
