/* ============================================================
   profile.js — Onboarding-Fragen und persönliche Zielwerte
   ============================================================ */

const ProfileCalc = {

  /**
   * Grundumsatz nach Mifflin-St Jeor — die Formel mit der besten
   * Trefferquote für gesunde Erwachsene ohne Körperfettmessung.
   */
  bmr(p) {
    const base = 10 * p.weight + 6.25 * p.height - 5 * p.age;
    if (p.sex === 'm') return base + 5;
    if (p.sex === 'w') return base - 161;
    return base - 78; // divers/keine Angabe: Mittelwert
  },

  /** Alltagsbewegung ohne Training */
  pal(p) {
    const map = { sitzend: 1.35, gemischt: 1.5, aktiv: 1.65 };
    return map[p.activity] || 1.45;
  },

  /**
   * Gesamtumsatz: Alltag plus die Trainingseinheiten.
   * Ein Krafttraining verbrennt real 250–350 kcal — über die Woche
   * gemittelt, nicht am Trainingstag draufgeschlagen. Das verhindert
   * das klassische "heute darf ich mehr"-Loch.
   */
  tdee(p) {
    const perSession = 280;
    const fromTraining = (p.trainingDays || 0) * perSession / 7;
    return Math.round(this.bmr(p) * this.pal(p) + fromTraining);
  },

  /** Kalorienziel je nach Vorhaben */
  kcalGoal(p) {
    const tdee = this.tdee(p);
    let target;
    if (p.goal === 'abnehmen')      target = tdee * 0.85;   // moderat, muskelerhaltend
    else if (p.goal === 'aufbauen') target = tdee * 1.08;
    else                            target = tdee;

    // Harte Untergrenze: nie unter den Grundumsatz und nie unter 1400 kcal.
    // Alles darunter baut Muskeln ab statt Fett und endet im Jojo.
    const floor = Math.max(this.bmr(p), p.sex === 'm' ? 1600 : 1400);
    return Math.round(Math.max(target, floor) / 10) * 10;
  },

  /**
   * Protein: 1,8 g pro kg im Defizit — der Bereich, ab dem Studien
   * konsistent Muskelerhalt beim Abnehmen zeigen.
   */
  proteinGoal(p) {
    const perKg = p.goal === 'abnehmen' ? 1.8 : p.goal === 'aufbauen' ? 1.9 : 1.5;
    return Math.round(p.weight * perKg);
  },

  /** Alles auf einmal */
  all(p) {
    if (!p || !p.weight || !p.height || !p.age) return null;
    return {
      bmr: Math.round(this.bmr(p)),
      tdee: this.tdee(p),
      kcal: this.kcalGoal(p),
      protein: this.proteinGoal(p)
    };
  },

  /** Erklärtext für den Profil-Bereich */
  explain(p) {
    const c = this.all(p);
    if (!c) return '';
    const goalText = {
      abnehmen: 'Fett abbauen, Muskeln halten',
      halten: 'Gewicht halten, definierter werden',
      aufbauen: 'Muskeln aufbauen'
    }[p.goal] || '';
    return `Dein Körper verbraucht im Ruhezustand rund ${c.bmr} kcal. Mit Alltag und `
      + `${p.trainingDays}× Training pro Woche kommst du auf etwa ${c.tdee} kcal. `
      + `Für "${goalText}" liegt dein Ziel bei ${c.kcal} kcal und ${c.protein} g Protein am Tag.`;
  }
};

/* ============================================================
   Onboarding-Fragen
   ============================================================ */

const ONBOARDING = {
  intro: {
    title: 'Kurz zu dir',
    text: 'Sieben Angaben, dann rechnet die App deine Ziele aus. Alles bleibt auf diesem Gerät — nichts wird verschickt. Du kannst später jederzeit alles ändern.'
  },
  fields: [
    {
      key: 'name', type: 'text', label: 'Wie heißt du?',
      placeholder: 'Vorname', required: true
    },
    {
      key: 'sex', type: 'choice', label: 'Geschlecht',
      hint: 'Beeinflusst nur die Formel für den Kalorienbedarf.',
      options: [
        { value: 'w', label: 'weiblich' },
        { value: 'm', label: 'männlich' },
        { value: 'd', label: 'divers' }
      ],
      required: true
    },
    {
      key: 'age', type: 'number', label: 'Alter', suffix: 'Jahre',
      min: 14, max: 99, required: true
    },
    {
      key: 'height', type: 'number', label: 'Größe', suffix: 'cm',
      min: 130, max: 220, required: true
    },
    {
      key: 'weight', type: 'number', label: 'Gewicht', suffix: 'kg',
      min: 35, max: 200, step: 0.5, required: true
    },
    {
      key: 'goal', type: 'choice', label: 'Was willst du erreichen?',
      options: [
        { value: 'abnehmen', label: 'Fett abbauen', desc: 'Muskeln halten, definierter werden' },
        { value: 'halten',   label: 'Gewicht halten', desc: 'Fitter und straffer werden' },
        { value: 'aufbauen', label: 'Muskeln aufbauen', desc: 'Kraft und Masse zulegen' }
      ],
      required: true
    },
    {
      key: 'activity', type: 'choice', label: 'Wie sieht dein Alltag aus?',
      hint: 'Ohne Training gerechnet.',
      options: [
        { value: 'sitzend',  label: 'Überwiegend sitzend', desc: 'Büro, wenig Wege' },
        { value: 'gemischt', label: 'Gemischt',            desc: 'Sitzen und Stehen, ein paar tausend Schritte' },
        { value: 'aktiv',    label: 'Viel auf den Beinen', desc: 'Werkstatt, Produktion, ständig unterwegs' }
      ],
      required: true
    },
    {
      key: 'trainingDays', type: 'choice', label: 'Wie oft willst du trainieren?',
      options: [
        { value: 2, label: '2× pro Woche' },
        { value: 3, label: '3× pro Woche' },
        { value: 4, label: '4× pro Woche' },
        { value: 5, label: '5× pro Woche' }
      ],
      required: true
    },
    {
      key: 'likes', type: 'tags', label: 'Was isst du gerne?',
      hint: 'Antippen. Danach werden Rezepte mit diesen Zutaten zuerst gezeigt.',
      options: ['Kartoffeln','Reis','Nudeln','Salat','Tomaten','Gurken','Paprika','Radieschen',
                'Brokkoli','Karotten','Bananen','Äpfel','Erdbeeren','Beeren','Eier','Käse',
                'Hüttenkäse','Magerquark','Joghurt','Hackfleisch','Hähnchen','Rind','Fisch',
                'Thunfisch','Haferflocken','Nüsse','Avocado']
    },
    {
      key: 'dislikes', type: 'tags', label: 'Was geht gar nicht?',
      hint: 'Rezepte damit werden ausgeblendet.',
      options: ['Kohl','Linsen','Bohnen','Fisch','Pilze','Avocado','Zwiebeln','Spinat',
                'Rosenkohl','Tofu','Quark','Eier','Scharfes','Aufwendiges Kochen']
    },
    {
      key: 'weakness', type: 'tags', label: 'Wobei wirst du schwach?',
      hint: 'Dazu bekommst du gezielte Strategien statt Verbote.',
      options: ['Eis','Pizza','Schokolade','Chips','Fast Food','Kuchen','Gummibärchen',
                'Cola & Limo','Alkohol','Abends naschen','Kantinen-Nachtisch','Bäcker morgens']
    }
  ],

  /* Neutrale Vorbelegung — hier stehen bewusst keine echten Werte drin,
     damit der Code geteilt werden kann, ohne persönliche Daten preiszugeben.
     Alles Persönliche wird beim ersten Start eingegeben und bleibt im Browser. */
  defaults: {
    name: '', sex: '', age: '', height: '', weight: '',
    goal: 'abnehmen', activity: 'gemischt', trainingDays: 3,
    likes: [], dislikes: [], weakness: []
  }
};
