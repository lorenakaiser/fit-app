/* ============================================================
   data.js — Übungen, Trainingspläne, Rezepte, Strategien
   Alles statisch. Kein Netzwerk, keine Abhängigkeiten.
   ============================================================ */

const EXERCISES = {
  squat: {
    name: 'Kniebeuge (Goblet)',
    alt: 'Alternativ: Beinpresse-Maschine',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Beine, Po',
    cue: 'Kurzhantel vor der Brust halten, Ellbogen zeigen nach unten. Füße schulterbreit, Zehen leicht nach außen. Runter, bis die Oberschenkel etwa parallel zum Boden sind — Knie folgen der Fußrichtung, Rücken bleibt lang. Hoch über die Fersen drücken.',
    lazy: 'Zu wenig Zeit für Aufbau? Nimm die Beinpresse. Gleicher Reiz, null Balance-Aufwand.'
  },
  latpull: {
    name: 'Latzug zur Brust',
    alt: 'Alternativ: Rudern am Kabelzug',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Rücken, Bizeps',
    cue: 'Griff etwas weiter als schulterbreit. Brust raus, Schulterblätter zuerst nach unten ziehen, dann die Arme. Stange bis knapp unters Schlüsselbein. Kontrolliert wieder hoch lassen — das Ablassen ist die halbe Übung.',
    lazy: 'Wenn der Latzug besetzt ist: Rudern am Kabel. Zählt genauso.'
  },
  row: {
    name: 'Rudern (Kabel/Maschine)',
    alt: 'Alternativ: Kurzhantel-Rudern einarmig',
    unit: 'kg',
    sets: 3,
    reps: '10–12',
    muscle: 'Rücken, hintere Schulter',
    cue: 'Aufrecht sitzen, leichte Vorspannung im Bauch. Griff zum Bauchnabel ziehen, Ellbogen eng am Körper, Schulterblätter zusammen. Kein Schwung aus dem Oberkörper.',
    lazy: 'Einarmiges Kurzhantel-Rudern auf der Bank geht immer — dafür braucht es nur eine Hantel.'
  },
  chest: {
    name: 'Brustpresse (Maschine)',
    alt: 'Alternativ: Liegestütze (auch an der Bank erhöht)',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Brust, Trizeps, Schulter',
    cue: 'Griffe etwa auf Brusthöhe einstellen. Schulterblätter hinten an die Lehne, Brust raus. Wegdrücken ohne die Ellbogen komplett durchzustrecken, langsam zurückkommen.',
    lazy: 'Maschine belegt? Liegestütze mit den Händen auf einer Bank — deutlich leichter als am Boden und voll gültig.'
  },
  pushup: {
    name: 'Liegestütze',
    alt: 'Erhöht an der Bank, wenn es am Boden nicht sauber geht',
    unit: 'Wdh',
    sets: 3,
    reps: 'so viele wie sauber gehen',
    muscle: 'Brust, Trizeps, Rumpf',
    cue: 'Hände etwas weiter als schulterbreit, Körper eine gerade Linie von Kopf bis Ferse. Po nicht hochschieben. Lieber 5 saubere als 12 durchhängende.',
    lazy: 'Hände auf eine Bank oder Hantelablage = sofort machbar. Je höher, desto leichter.'
  },
  rdl: {
    name: 'Rumänisches Kreuzheben',
    alt: 'Mit Kurzhanteln, beide Hände',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Beinrückseite, Po, unterer Rücken',
    cue: 'Hanteln vor den Oberschenkeln, Knie ganz leicht gebeugt und bleiben so. Po nach hinten schieben, Oberkörper senkt sich mit geradem Rücken. Hanteln bleiben dicht am Bein. Runter bis es hinten in den Oberschenkeln zieht — nicht tiefer.',
    lazy: 'Leicht anfangen. Diese Übung wirkt bei 8 kg schon, wenn die Technik stimmt.'
  },
  plank: {
    name: 'Plank (Unterarmstütz)',
    alt: 'Auf den Knien, wenn der Rücken durchhängt',
    unit: 'Sek',
    sets: 3,
    reps: '20–45 Sek',
    muscle: 'Rumpf',
    cue: 'Ellbogen unter den Schultern, Bauch fest anspannen, Po leicht nach unten kippen. Gerade Linie. Lieber 20 saubere Sekunden als 60 mit Hohlkreuz.',
    lazy: 'Zeit hochzählen lassen, nicht auf die Uhr starren. Abbrechen, sobald der Rücken durchhängt — das ist kein Versagen, das ist die Grenze für heute.'
  },

  /* ---------- Zusatzübungen für den Muskelaufbau ---------- */
  bench: {
    name: 'Bankdrücken (Kurzhantel)',
    alt: 'Alternativ: Langhantel oder Brustpresse',
    unit: 'kg',
    sets: 4,
    reps: '6–10',
    muscle: 'Brust, Trizeps, vordere Schulter',
    cue: 'Flach auf der Bank, Füße fest am Boden, Schulterblätter zusammen und nach unten. Hanteln auf Brusthöhe, Ellbogen etwa 45 Grad zum Körper — nicht rechtwinklig abspreizen. Kontrolliert bis auf Brusthöhe ab, dann hochdrücken.',
    lazy: 'Kurzhanteln zuerst mit den Knien auf die Oberschenkel legen, dann zusammen mit dem Zurücklehnen hochkippen. So kommst du ohne fremde Hilfe in die Position.'
  },
  shoulderpress: {
    name: 'Schulterdrücken',
    alt: 'Sitzend mit Kurzhanteln oder an der Maschine',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Schultern, Trizeps',
    cue: 'Aufrecht sitzen, Rücken an die Lehne. Hanteln auf Ohrhöhe starten, Handflächen nach vorn. Nach oben drücken, ohne die Ellbogen durchzudrücken. Nicht ins Hohlkreuz ausweichen — wenn das passiert, ist das Gewicht zu hoch.',
    lazy: 'Sitzend mit Rückenlehne ist deutlich einfacher zu kontrollieren als stehend. Fang damit an.'
  },
  lateral: {
    name: 'Seitheben',
    alt: 'Kurzhanteln oder Kabelzug einarmig',
    unit: 'kg',
    sets: 3,
    reps: '12–15',
    muscle: 'Seitliche Schulter',
    cue: 'Leicht vorgebeugt, Ellbogen minimal gebeugt und fixiert. Arme seitlich bis Schulterhöhe heben, kleiner Finger leicht höher als Daumen. Langsam ablassen — hier macht das Ablassen den ganzen Reiz aus.',
    lazy: 'Diese Übung braucht wenig Gewicht. 5 bis 8 kg reichen am Anfang völlig, alles darüber wird zum Schwungholen.'
  },
  bicep: {
    name: 'Bizepscurls',
    alt: 'Kurzhanteln, SZ-Stange oder Kabelzug',
    unit: 'kg',
    sets: 3,
    reps: '8–12',
    muscle: 'Bizeps, Unterarm',
    cue: 'Oberarme bleiben am Körper und bewegen sich nicht. Nur der Unterarm arbeitet. Oben kurz anspannen, langsam ablassen. Kein Schwung aus dem Rücken.',
    lazy: 'Wenn der Oberkörper mitpendelt, ist das Gewicht zu schwer. Mit dem Rücken an eine Wand stellen — dann geht Schummeln nicht mehr.'
  },
  tricep: {
    name: 'Trizepsdrücken am Kabel',
    alt: 'Alternativ: Dips an der Bank',
    unit: 'kg',
    sets: 3,
    reps: '10–12',
    muscle: 'Trizeps',
    cue: 'Aufrecht vor dem Kabelzug, Ellbogen eng am Körper und fixiert. Nur die Unterarme bewegen sich nach unten, unten kurz strecken. Ellbogen wandern nicht nach hinten.',
    lazy: 'Kein Kabelzug frei? Dips mit den Händen auf einer Bank, Füße vorne am Boden. Braucht null Ausrüstung.'
  },
  legpress: {
    name: 'Beinpresse',
    alt: 'Alternativ: Kniebeuge mit Kurzhantel',
    unit: 'kg',
    sets: 4,
    reps: '8–12',
    muscle: 'Beine, Po',
    cue: 'Füße schulterbreit mittig auf die Platte. Knie kommen Richtung Brust, bis etwa 90 Grad erreicht sind — nicht weiter, sonst hebt das Becken ab. Über die ganze Fußsohle drücken, Knie oben nicht ganz durchstrecken.',
    lazy: 'Die Beinpresse verträgt viel Gewicht. Hier kannst du am schnellsten steigern — der beste Ort, um Fortschritt zu sehen.'
  },
  legcurl: {
    name: 'Beinbeuger (Maschine)',
    alt: 'Liegend oder sitzend, je nach Gerät',
    unit: 'kg',
    sets: 3,
    reps: '10–12',
    muscle: 'Beinrückseite',
    cue: 'Polster knapp über der Ferse, nicht auf der Wade. Kontrolliert beugen, oben kurz halten, langsam zurück. Das Becken bleibt auf der Bank.',
    lazy: 'Wird gern weggelassen und ist genau deshalb bei den meisten die Schwachstelle. Drei Sätze, fünf Minuten.'
  },
  lunge: {
    name: 'Ausfallschritte',
    alt: 'Mit Kurzhanteln oder erstmal nur mit Körpergewicht',
    unit: 'kg',
    sets: 3,
    reps: '8–10 je Bein',
    muscle: 'Beine, Po, Balance',
    cue: 'Großer Schritt nach vorn, hinteres Knie senkt sich Richtung Boden. Oberkörper bleibt aufrecht, vorderes Knie über dem Fuß. Über die vordere Ferse hochdrücken.',
    lazy: 'Erst ohne Gewicht, bis du nicht mehr wackelst. Danach Kurzhanteln in beide Hände.'
  },
  calf: {
    name: 'Wadenheben',
    alt: 'An der Maschine oder auf einer Stufe mit Kurzhanteln',
    unit: 'kg',
    sets: 3,
    reps: '12–15',
    muscle: 'Waden',
    cue: 'Fußballen auf der Kante, Fersen frei. Ganz nach unten absenken, dann so hoch wie möglich. Oben eine Sekunde halten — ohne die Pause passiert bei den Waden wenig.',
    lazy: 'Kannst du am Ende jedes Trainings dranhängen, dauert drei Minuten.'
  },
  pullup: {
    name: 'Klimmzüge (unterstützt)',
    alt: 'An der Maschine mit Gegengewicht oder mit Band',
    unit: 'kg',
    sets: 3,
    reps: 'so viele wie sauber gehen',
    muscle: 'Rücken, Bizeps',
    cue: 'Griff etwas weiter als schulterbreit. Erst die Schulterblätter nach unten ziehen, dann hochziehen bis das Kinn über die Stange kommt. Langsam ablassen, ohne durchzuhängen.',
    lazy: 'Bei der unterstützten Maschine gilt: je höher das eingestellte Gewicht, desto leichter wird es. Klingt verkehrt, ist aber so.'
  }
};

const PLANS = {
  A: {
    id: 'A',
    emoji: '🏋️',
    name: 'Training A — an den Maschinen',
    short: 'Training A',
    desc: 'Latzug und Brustpresse führen dich. Weniger Technik, mehr Gewicht.',
    minutes: 45,
    exercises: ['squat', 'latpull', 'chest', 'rdl', 'plank']
  },
  B: {
    id: 'B',
    emoji: '🔁',
    name: 'Training B — mit freien Gewichten',
    short: 'Training B',
    desc: 'Rudern und Liegestütze statt Maschinen. Gleiche Muskeln, mehr Körperspannung.',
    minutes: 45,
    exercises: ['squat', 'row', 'pushup', 'rdl', 'plank']
  },
  E1: {
    id: 'E1',
    emoji: '⚡',
    name: 'Express: Beine + Rücken',
    short: 'Express',
    desc: '2 Übungen, 15 Minuten. Streak gerettet.',
    minutes: 15,
    express: true,
    exercises: ['squat', 'latpull']
  },
  E2: {
    id: 'E2',
    emoji: '⚡',
    name: 'Express: Brust + Beinrückseite',
    short: 'Express',
    desc: '2 Übungen, 15 Minuten. Streak gerettet.',
    minutes: 15,
    express: true,
    exercises: ['chest', 'rdl']
  },
  E3: {
    id: 'E3',
    emoji: '⚡',
    name: 'Express: ohne Geräte',
    short: 'Express',
    desc: '2 Übungen, keine Warteschlange am Gerät.',
    minutes: 15,
    express: true,
    exercises: ['pushup', 'plank']
  },

  /* ---------- Muskelaufbau: Ganzkörper, 2–3× pro Woche ---------- */
  GA: {
    id: 'GA',
    emoji: '💪',
    name: 'Aufbau A — Drücken im Fokus',
    short: 'Aufbau A',
    desc: 'Ganzkörper mit Schwerpunkt Brust und Schulter.',
    minutes: 60,
    sets: 4,
    exercises: ['squat', 'bench', 'latpull', 'shoulderpress', 'rdl', 'bicep']
  },
  GB: {
    id: 'GB',
    emoji: '🔩',
    name: 'Aufbau B — Ziehen im Fokus',
    short: 'Aufbau B',
    desc: 'Ganzkörper mit Schwerpunkt Rücken und Beine.',
    minutes: 60,
    sets: 4,
    exercises: ['legpress', 'row', 'chest', 'lunge', 'lateral', 'tricep']
  },

  /* ---------- Muskelaufbau: Split, 4–5× pro Woche ---------- */
  OA: {
    id: 'OA',
    emoji: '🫱',
    name: 'Oberkörper A',
    short: 'Oberkörper A',
    desc: 'Brust, Rücken, Schulter, Arme — schweres Drücken.',
    minutes: 55,
    sets: 4,
    exercises: ['bench', 'latpull', 'shoulderpress', 'bicep', 'tricep']
  },
  UA: {
    id: 'UA',
    emoji: '🦵',
    name: 'Unterkörper A',
    short: 'Unterkörper A',
    desc: 'Kniebeuge im Zentrum, dazu Beinrückseite und Rumpf.',
    minutes: 50,
    sets: 4,
    exercises: ['squat', 'rdl', 'legpress', 'calf', 'plank']
  },
  OB: {
    id: 'OB',
    emoji: '🫲',
    name: 'Oberkörper B',
    short: 'Oberkörper B',
    desc: 'Gleiche Muskeln, anderer Winkel — mehr Ziehen.',
    minutes: 55,
    sets: 4,
    exercises: ['chest', 'row', 'pullup', 'lateral', 'tricep']
  },
  UB: {
    id: 'UB',
    emoji: '🏃',
    name: 'Unterkörper B',
    short: 'Unterkörper B',
    desc: 'Beinpresse und einbeinige Arbeit gegen Ungleichgewichte.',
    minutes: 50,
    sets: 4,
    exercises: ['legpress', 'legcurl', 'lunge', 'calf', 'plank']
  }
};

/* ============================================================
   Welcher Plan-Satz gilt für wen?
   Hängt am Ziel und an den Trainingstagen aus dem Profil.
   ============================================================ */
const PLAN_SETS = {
  cut: {
    ids: ['A', 'B'],
    label: 'Ganzkörper A/B',
    note: 'Zwei Ganzkörper-Einheiten im Wechsel. Bei 2–3× pro Woche ist das die effizienteste Aufteilung, um Muskeln zu halten, während Fett abgebaut wird.'
  },
  build: {
    ids: ['GA', 'GB'],
    label: 'Aufbau A/B',
    note: 'Ganzkörper mit mehr Volumen: 6 Übungen, 4 Sätze. Bei 2–3× pro Woche wird jeder Muskel so oft genug getroffen, um zu wachsen.'
  },
  buildSplit: {
    ids: ['OA', 'UA', 'OB', 'UB'],
    label: 'Ober-/Unterkörper-Split',
    note: 'Vier Einheiten im Wechsel: Oberkörper, Unterkörper, Oberkörper, Unterkörper. Ab 4× pro Woche schlägt der Split das Ganzkörpertraining, weil pro Einheit mehr Sätze auf weniger Muskeln entfallen.'
  }
};

/** Wählt den passenden Plan-Satz zum Profil */
function planSetKeyFor(profile) {
  if (!profile || profile.goal !== 'aufbauen') return 'cut';
  return (profile.trainingDays || 3) >= 4 ? 'buildSplit' : 'build';
}

const EXPRESS_IDS = ['E1', 'E2', 'E3'];

/* Erklärung hinter dem "Was ist der Unterschied?"-Button — je nach Plan-Satz */
const PLAN_INFO = {
  cut: {
    title: 'Warum es A und B gibt',
    blocks: [
      {
        h: 'Kurzfassung',
        p: 'A und B trainieren exakt dieselben Muskeln. Sie unterscheiden sich nur in den Geräten. Du wechselst einfach ab: erst A, beim nächsten Mal B, dann wieder A. Mehr musst du dir nicht merken — die App sagt dir oben immer, welches heute dran ist.'
      },
      {
        h: 'Was ist der Unterschied?',
        p: 'In A ziehst du am Latzug und drückst an der Brustpresse. Die Maschine führt die Bewegung, du kannst dich aufs Gewicht konzentrieren. In B machst du stattdessen Rudern und Liegestütze — da hältst du dich selbst stabil. Das trainiert zusätzlich den Rumpf.'
      },
      {
        h: 'Warum nicht immer dasselbe?',
        p: 'Zwei Gründe. Erstens Langeweile: dieselben fünf Übungen über Monate hält kaum jemand durch. Zweitens sind die Geräte im Firmen-Gym manchmal belegt — mit zwei Varianten hast du immer einen Plan B, im Wortsinn.'
      },
      {
        h: 'Und wenn du es vergisst?',
        p: 'Dann nimm irgendeins. Zweimal hintereinander A ist völlig egal. Der Unterschied zwischen A und B ist winzig gegen den Unterschied zwischen Training und keinem Training.'
      }
    ]
  },

  build: {
    title: 'Dein Aufbau-Plan',
    blocks: [
      {
        h: 'Kurzfassung',
        p: 'Zwei Ganzkörper-Einheiten im Wechsel: Aufbau A und Aufbau B. Beide treffen den ganzen Körper, setzen aber unterschiedliche Schwerpunkte. Du wechselst ab, die App zeigt oben, was dran ist.'
      },
      {
        h: 'Warum Ganzkörper und kein Split?',
        p: 'Bei zwei bis drei Einheiten pro Woche wächst du mit Ganzkörpertraining schneller. Jeder Muskel wird so zweimal wöchentlich gereizt statt nur einmal. Ein Split lohnt sich erst ab vier Einheiten — dann stellt die App automatisch um.'
      },
      {
        h: 'Was ist anders als beim Abnehmen?',
        p: 'Mehr Volumen: sechs Übungen statt fünf, vier Sätze statt drei, dazu gezielte Arbeit für Schultern und Arme. Der Wiederholungsbereich liegt tiefer — 6 bis 10 statt 8 bis 12, also schwerere Gewichte.'
      },
      {
        h: 'Das Wichtigste überhaupt',
        p: 'Progressive Überlastung. Muskeln wachsen nur, wenn die Belastung über die Wochen steigt. Trag deshalb jedes Gewicht ein. Wenn du dieselbe Übung zweimal hintereinander mit demselben Gewicht komplett durchziehst, sagt dir die App, dass du steigern sollst.'
      },
      {
        h: 'Und das Essen?',
        p: 'Ohne Kalorienüberschuss kein Aufbau. Die App rechnet dafür etwa 8 % über deinen Verbrauch und 1,9 g Protein pro Kilo. Das ist der zweite Hebel — Training allein reicht nicht.'
      }
    ]
  },

  buildSplit: {
    title: 'Dein Split-Plan',
    blocks: [
      {
        h: 'Kurzfassung',
        p: 'Vier Einheiten im festen Wechsel: Oberkörper A, Unterkörper A, Oberkörper B, Unterkörper B. Dann wieder von vorn. Die App zeigt oben, welche dran ist — du musst nichts zählen.'
      },
      {
        h: 'Warum jetzt ein Split?',
        p: 'Ab vier Einheiten pro Woche wird Ganzkörpertraining zu lang und die Erholung zu knapp. Beim Split trainierst du pro Einheit weniger Muskeln, dafür mit mehr Sätzen. Jeder Muskel kommt trotzdem zweimal die Woche dran — der Bereich, in dem am meisten passiert.'
      },
      {
        h: 'Was ist der Unterschied zwischen A und B?',
        p: 'Dieselben Muskeln, andere Übungen und Winkel. Oberkörper A hat schweres Bankdrücken und Latzug, Oberkörper B setzt auf Brustpresse, Rudern und Klimmzüge. So wird jeder Muskel aus zwei Richtungen getroffen und es bleibt abwechslungsreich.'
      },
      {
        h: 'Wie verteilst du die Tage?',
        p: 'Zum Beispiel Montag, Dienstag, Donnerstag, Freitag. Zwischen zwei gleichen Einheiten sollten mindestens zwei Tage liegen. Wenn eine Einheit ausfällt: nicht nachholen, einfach beim nächsten Mal weitermachen, wo du warst.'
      },
      {
        h: 'Das Wichtigste überhaupt',
        p: 'Progressive Überlastung. Trag jedes Gewicht ein. Wenn du dieselbe Übung zweimal hintereinander mit demselben Gewicht komplett durchziehst, meldet sich die App und sagt, dass du steigern sollst. Ohne Steigerung wächst nichts, egal wie gut der Plan ist.'
      }
    ]
  }
};

/* ============================================================
   REZEPTE
   tags = Zutaten, die mit deinen Vorlieben abgeglichen werden
   ============================================================ */

const RECIPE_CATEGORIES = [
  { id: 'all',       label: 'Alle' },
  { id: 'breakfast', label: 'Frühstück & Snacks' },
  { id: 'main',      label: 'Mittag & Abend' },
  { id: 'swap',      label: 'Lieblingsessen umgebaut' },
  { id: 'canteen',   label: 'Kantinen-Hacks' }
];

const RECIPES = [
  /* ---------- Frühstück & Snacks ---------- */
  {
    id: 'quark-beeren', cat: 'breakfast', emoji: '🍓',
    name: 'Magerquark mit Erdbeeren & Banane',
    minutes: 3, protein: 33, kcal: 300,
    tags: ['Magerquark', 'Erdbeeren', 'Bananen'],
    ingredients: ['250 g Magerquark', 'Eine Handvoll Erdbeeren', '1/2 Banane', 'Optional: ein Schuss Wasser oder Milch, damit es cremig wird'],
    steps: ['Quark in eine Schüssel, Schuss Flüssigkeit dazu, kurz durchrühren bis er cremig ist.', 'Erdbeeren halbieren, Banane in Scheiben, drüber.', 'Fertig.'],
    note: 'Rund 33 g Protein in unter 3 Minuten. Das ist das effizienteste Frühstück auf dieser Liste — wenn morgens nichts geht, dann das.'
  },
  {
    id: 'ruehrei-tomate', cat: 'breakfast', emoji: '🍳',
    name: 'Rührei mit Tomaten',
    minutes: 7, protein: 24, kcal: 320,
    tags: ['Eier', 'Tomaten'],
    ingredients: ['3 Eier', '1 Tomate', 'Salz, Pfeffer', 'Etwas Öl oder Butter'],
    steps: ['Tomate grob würfeln.', 'Eier mit Gabel in der Tasse verquirlen, salzen.', 'Pfanne mittelheiß, Öl rein, Tomaten 1 Minute anbraten.', 'Eier drüber, mit dem Pfannenwender langsam zusammenschieben. Vom Herd nehmen, solange es noch leicht glänzt.'],
    note: 'Nicht auf voller Hitze. Rührei wird gummig, wenn die Pfanne zu heiß ist.'
  },
  {
    id: 'huettenkaese-brot', cat: 'breakfast', emoji: '🥒',
    name: 'Hüttenkäse-Brot mit Radieschen & Gurke',
    minutes: 4, protein: 26, kcal: 400,
    tags: ['Hüttenkäse', 'Radieschen', 'Gurken'],
    ingredients: ['2 Scheiben Brot', '150 g Hüttenkäse', '3–4 Radieschen', 'Ein Stück Gurke', 'Salz, Pfeffer'],
    steps: ['Hüttenkäse dick auf das Brot streichen.', 'Radieschen und Gurke in Scheiben schneiden, drauflegen.', 'Salzen, pfeffern.'],
    note: 'Funktioniert auch ohne Brot als Schüssel — Hüttenkäse, Gemüse, fertig.'
  },
  {
    id: 'apfel-quark', cat: 'breakfast', emoji: '🍎',
    name: 'Apfel-Zimt-Quark',
    minutes: 3, protein: 31, kcal: 290,
    tags: ['Magerquark', 'Äpfel'],
    ingredients: ['250 g Magerquark', '1 Apfel', 'Zimt', 'Optional: 1 TL Honig'],
    steps: ['Quark cremig rühren.', 'Apfel klein würfeln (Schale dran lassen), unterheben.', 'Zimt drüber.'],
    note: 'Der Zimt macht es süß, ohne dass Zucker nötig ist. Gute Abendmahlzeit, wenn du noch Hunger hast, aber nichts Schweres willst.'
  },
  {
    id: 'eier-vorrat', cat: 'breakfast', emoji: '🥚',
    name: 'Eier auf Vorrat kochen',
    minutes: 12, protein: 7, kcal: 80,
    tags: ['Eier'],
    ingredients: ['6–8 Eier', 'Wasser', 'Salz'],
    steps: ['Topf mit Wasser aufsetzen, Eier rein, 9 Minuten ab Kochbeginn.', 'Kalt abschrecken, ungeschält in den Kühlschrank.', 'Halten sich eine Woche.'],
    note: 'Das einzige Meal-Prep auf dieser Liste — 12 Minuten einmal, danach hast du eine Woche lang einen Snack mit 7 g Protein griffbereit. Der beste Deal im ganzen Plan.'
  },
  {
    id: 'quark-shake', cat: 'breakfast', emoji: '🥤',
    name: 'Erdbeer-Bananen-Shake',
    minutes: 3, protein: 30, kcal: 340,
    tags: ['Magerquark', 'Erdbeeren', 'Bananen'],
    ingredients: ['200 g Magerquark', '1 Banane', 'Eine Handvoll Erdbeeren', '150 ml Milch oder Wasser'],
    steps: ['Alles in den Mixer.', '30 Sekunden. Trinken.'],
    note: 'Für Tage, an denen selbst Kauen zu viel ist. Direkt nach dem Training gut.'
  },
  {
    id: 'overnight-oats', cat: 'breakfast', emoji: '🌾',
    name: 'Overnight Oats mit Beeren',
    minutes: 3, protein: 22, kcal: 400,
    tags: ['Haferflocken', 'Joghurt', 'Beeren'],
    ingredients: ['50 g Haferflocken', '150 g Joghurt oder Skyr', '100 ml Milch', 'Eine Handvoll Beeren', 'Optional: 1 TL Honig'],
    steps: ['Abends alles außer den Beeren in ein Glas, umrühren, Deckel drauf, Kühlschrank.', 'Morgens Beeren drauf. Fertig.'],
    note: 'Drei Minuten am Abend statt Stress am Morgen. Kannst du direkt für zwei Tage ansetzen.'
  },
  {
    id: 'kaesebrot-tomate', cat: 'breakfast', emoji: '🧀',
    name: 'Käsebrot mit Tomate',
    minutes: 3, protein: 20, kcal: 350,
    tags: ['Käse', 'Tomaten'],
    ingredients: ['2 Scheiben Brot', '2 Scheiben Käse', '1 Tomate', 'Salz, Pfeffer'],
    steps: ['Käse aufs Brot.', 'Tomate in Scheiben drauf, salzen, pfeffern.', 'Wer Zeit hat: 3 Minuten unter den Grill oder in den Toaster.'],
    note: 'Kein Rezept, eher eine Erinnerung: das geht schneller als jeder Bäcker-Umweg auf dem Weg zur Arbeit.'
  },
  {
    id: 'skyr-nuesse', cat: 'breakfast', emoji: '🥜',
    name: 'Skyr mit Nüssen & Honig',
    minutes: 2, protein: 24, kcal: 350,
    tags: ['Joghurt', 'Nüsse'],
    ingredients: ['150 g Skyr', 'Eine kleine Handvoll Nüsse', '1 TL Honig'],
    steps: ['Skyr in die Schüssel.', 'Nüsse und Honig drauf.'],
    note: 'Der beste Nachmittags-Snack im Büro. Hält bis zum Abendessen und ersetzt den Griff zur Schokolade.'
  },
  {
    id: 'bananen-pfannkuchen', cat: 'breakfast', emoji: '🥞',
    name: 'Bananen-Pfannkuchen aus 2 Zutaten',
    minutes: 8, protein: 15, kcal: 300,
    tags: ['Bananen', 'Eier'],
    ingredients: ['1 reife Banane', '2 Eier', 'Etwas Öl', 'Optional: Zimt'],
    steps: ['Banane mit der Gabel zu Brei zerdrücken.', 'Eier dazu, verrühren. Mehr Teig gibt es nicht.', 'In der Pfanne bei mittlerer Hitze kleine Pfannkuchen ausbacken, je 2 Minuten pro Seite.'],
    note: 'Klingt komisch, funktioniert. Klein ausbacken — große lassen sich nicht wenden.'
  },
  {
    id: 'thunfisch-brot', cat: 'breakfast', emoji: '🐟',
    name: 'Thunfisch-Aufstrich',
    minutes: 4, protein: 32, kcal: 380,
    tags: ['Thunfisch', 'Gurken'],
    ingredients: ['1 Dose Thunfisch im eigenen Saft', '2 EL Hüttenkäse oder Joghurt', 'Salz, Pfeffer, Zitrone', '2 Scheiben Brot', 'Gurke'],
    steps: ['Thunfisch abtropfen, mit dem Hüttenkäse verrühren.', 'Würzen, aufs Brot, Gurkenscheiben drauf.'],
    note: 'Über 30 g Protein. Die Dose hält im Schrank ewig — gutes Notfall-Essen.'
  },
  {
    id: 'huettenkaese-bowl', cat: 'breakfast', emoji: '🥣',
    name: 'Hüttenkäse-Bowl mit Obst',
    minutes: 3, protein: 26, kcal: 320,
    tags: ['Hüttenkäse', 'Beeren', 'Bananen'],
    ingredients: ['200 g Hüttenkäse', 'Beeren oder halbe Banane', '1 TL Honig', 'Optional: ein paar Haferflocken'],
    steps: ['Hüttenkäse in die Schüssel, Obst drauf, Honig drüber.'],
    note: 'Hüttenkäse süß statt herzhaft überrascht viele. Probier es einmal, bevor du es abtust.'
  },

  /* ---------- Mittag & Abend ---------- */
  {
    id: 'hack-kartoffel', cat: 'main', emoji: '🥔',
    name: 'Hack-Kartoffel-Pfanne',
    minutes: 15, protein: 38, kcal: 650,
    tags: ['Hackfleisch', 'Kartoffeln', 'Paprika'],
    ingredients: ['200 g Hackfleisch', '1 Packung vorgekochte Kartoffeln (Kühlregal) oder Reste vom Vortag', '1 Paprika', 'Salz, Pfeffer, Paprikapulver', 'Optional: geriebener Käse'],
    steps: ['Pfanne heiß, Hack rein, mit dem Pfannenwender zerkleinern, 5 Minuten scharf anbraten.', 'Kartoffeln in Scheiben dazu, Paprika in Streifen dazu.', 'Weitere 6–7 Minuten braten, bis die Kartoffeln Farbe haben.', 'Kräftig würzen. Optional Käse drüber, Deckel drauf, 1 Minute schmelzen lassen.'],
    note: 'Vorgekochte Kartoffeln aus dem Kühlregal sind der ganze Trick — sie sparen die 20 Minuten Kochzeit. Eine Portion sättigt lange.'
  },
  {
    id: 'gefluegelsalat', cat: 'main', emoji: '🥗',
    name: 'Bunter Geflügelsalat',
    minutes: 12, protein: 40, kcal: 450,
    tags: ['Hähnchen', 'Salat', 'Tomaten', 'Gurken', 'Radieschen', 'Paprika'],
    ingredients: ['1 Hähnchenbrustfilet', 'Salat (Beutel geht völlig in Ordnung)', '1 Tomate, 1/2 Gurke, 3 Radieschen, 1/2 Paprika', 'Öl, Essig, Salz, Pfeffer', 'Optional: Feta oder geriebener Käse'],
    steps: ['Hähnchen in Streifen schneiden, salzen, pfeffern.', 'Pfanne heiß, 6–8 Minuten braten, bis nichts mehr glasig ist.', 'Währenddessen Gemüse schneiden und mit dem Salat in eine Schüssel.', 'Öl und Essig drüber, Hähnchen warm dazu.'],
    note: 'Das Hähnchen kommt warm auf den kalten Salat — das macht den Unterschied zum traurigen Kantinen-Salat.'
  },
  {
    id: 'ofenkartoffel', cat: 'main', emoji: '🧀',
    name: 'Mikrowellen-Kartoffel mit Hüttenkäse',
    minutes: 10, protein: 26, kcal: 420,
    tags: ['Kartoffeln', 'Hüttenkäse', 'Radieschen'],
    ingredients: ['2 mittelgroße Kartoffeln', '150 g Hüttenkäse', 'Salz, Pfeffer, Schnittlauch falls da', 'Optional: Radieschen, Gurke'],
    steps: ['Kartoffeln waschen, mehrfach mit der Gabel einstechen.', '7–8 Minuten in der Mikrowelle bei voller Leistung, nach der Hälfte wenden.', 'Aufschneiden, Hüttenkäse rein, würzen.', 'Gemüse klein geschnitten drüber.'],
    note: 'Kein Ofen, kein Vorheizen, kein Warten. Wenn die Kartoffel beim Reinstechen weich ist, ist sie fertig.'
  },
  {
    id: 'haehnchen-paprika', cat: 'main', emoji: '🌶️',
    name: 'Hähnchen-Paprika-Pfanne',
    minutes: 13, protein: 38, kcal: 380,
    tags: ['Hähnchen', 'Paprika', 'Tomaten'],
    ingredients: ['1 Hähnchenbrustfilet', '2 Paprika', '1 Tomate', 'Salz, Pfeffer, Paprikapulver', 'Öl'],
    steps: ['Hähnchen in mundgerechte Stücke, salzen und pfeffern.', 'Pfanne heiß, Hähnchen 5 Minuten anbraten.', 'Paprika in Streifen dazu, 5 Minuten mitbraten.', 'Tomate gewürfelt am Ende dazu, 2 Minuten. Würzen.'],
    note: 'Braucht keine Beilage. Wenn doch Hunger bleibt: vorgekochte Kartoffeln mit reinwerfen.'
  },
  {
    id: 'kaese-omelett', cat: 'main', emoji: '🧈',
    name: 'Käse-Omelett mit Salat',
    minutes: 8, protein: 28, kcal: 450,
    tags: ['Eier', 'Käse', 'Salat', 'Tomaten'],
    ingredients: ['3 Eier', 'Eine Handvoll geriebener Käse', 'Salat, Tomate, Gurke', 'Salz, Pfeffer, Öl'],
    steps: ['Eier verquirlen, salzen.', 'Pfanne mittelheiß, Eier rein, 2 Minuten stocken lassen ohne zu rühren.', 'Käse auf eine Hälfte, zusammenklappen, 1 Minute.', 'Salat daneben, Öl und Essig drüber.'],
    note: 'Klassiker unter 10 Minuten, rund 28 g Protein. Wenn nichts mehr im Kühlschrank ist, sind Eier meistens noch da.'
  },
  {
    id: 'hack-paprika', cat: 'main', emoji: '🍲',
    name: 'Hack-Paprika-Pfanne ohne alles',
    minutes: 12, protein: 36, kcal: 480,
    tags: ['Hackfleisch', 'Paprika', 'Tomaten'],
    ingredients: ['200 g Hackfleisch', '2 Paprika', '2 Tomaten', 'Salz, Pfeffer, Paprikapulver'],
    steps: ['Hack in der heißen Pfanne krümelig braten, 5 Minuten.', 'Paprika in Streifen dazu, 4 Minuten.', 'Tomaten gewürfelt dazu, 3 Minuten köcheln lassen — die Tomaten machen die Sauce von selbst.', 'Kräftig würzen.'],
    note: 'Ein Topf, eine Pfanne, kein Abwiegen. Reste schmecken am nächsten Tag kalt genauso.'
  },
  {
    id: 'bauernfruehstueck', cat: 'main', emoji: '🥘',
    name: 'Kartoffel-Ei-Pfanne',
    minutes: 12, protein: 30, kcal: 600,
    tags: ['Kartoffeln', 'Eier', 'Käse', 'Tomaten'],
    ingredients: ['1 Packung vorgekochte Kartoffeln', '3 Eier', '1 Tomate', 'Käse nach Gefühl', 'Salz, Pfeffer'],
    steps: ['Kartoffelscheiben in der Pfanne 6 Minuten knusprig braten.', 'Tomatenwürfel dazu, 1 Minute.', 'Verquirlte Eier drübergießen, Hitze runter, stocken lassen.', 'Käse drauf, Deckel drauf, 2 Minuten.'],
    note: 'Das Abendessen für Tage, an denen der Kühlschrank leer wirkt. Sättigt und liefert trotzdem Protein.'
  },
  {
    id: 'haehnchen-reis', cat: 'main', emoji: '🍚',
    name: 'Hähnchen-Reispfanne',
    minutes: 15, protein: 42, kcal: 600,
    tags: ['Hähnchen', 'Reis', 'Paprika', 'Karotten'],
    ingredients: ['1 Hähnchenbrustfilet', '1 Beutel Fertigreis (2 Min Mikrowelle)', '1 Paprika', 'Sojasauce, Salz, Pfeffer'],
    steps: ['Hähnchen würfeln, in der heißen Pfanne 6 Minuten braten.', 'Paprika dazu, 4 Minuten.', 'Reis dazu, alles mischen, 2 Minuten.', 'Mit Sojasauce abschmecken.'],
    note: 'Fertigreis im Beutel ist die faule Version und völlig in Ordnung. Reis vom Vortag geht auch — der wird sogar knuspriger.'
  },
  {
    id: 'nudeln-hack', cat: 'main', emoji: '🍝',
    name: 'Tomaten-Nudeln mit Hackfleisch',
    minutes: 15, protein: 40, kcal: 700,
    tags: ['Nudeln', 'Hackfleisch', 'Tomaten'],
    ingredients: ['100 g Nudeln', '200 g Hackfleisch', '1 Dose stückige Tomaten oder 3 frische', 'Salz, Pfeffer, italienische Kräuter', 'Optional: Käse'],
    steps: ['Nudelwasser aufsetzen, Nudeln nach Packung kochen.', 'Parallel Hack in der Pfanne krümelig braten, 5 Minuten.', 'Tomaten dazu, würzen, köcheln lassen bis die Nudeln fertig sind.', 'Zusammenkippen.'],
    note: 'Nudeln sind nicht das Problem. Die Menge ist es — 100 g trocken sind eine gute Portion, auch wenn es im Topf wenig aussieht.'
  },
  {
    id: 'ofengemuese-feta', cat: 'main', emoji: '🔥',
    name: 'Blech-Gemüse mit Feta',
    minutes: 10, protein: 22, kcal: 480,
    tags: ['Paprika', 'Kartoffeln', 'Tomaten', 'Käse'],
    ingredients: ['2 Paprika', '3 Kartoffeln', 'Cherrytomaten', '100 g Feta', 'Öl, Salz, Pfeffer, Paprikapulver'],
    steps: ['Ofen auf 200 °C.', 'Alles in mundgerechte Stücke schneiden, aufs Blech, Öl drüber, würzen, mischen.', 'Feta in Würfeln dazwischen verteilen.', '25 Minuten Ofen. In der Zeit machst du was anderes.'],
    note: '10 Minuten Arbeit, 25 Minuten Warten ohne dich. Die Wartezeit zählt nicht als Aufwand — mach in der Zeit deinen Plank.'
  },
  {
    id: 'steak-salat', cat: 'main', emoji: '🥩',
    name: 'Steak mit Salat',
    minutes: 12, protein: 42, kcal: 500,
    tags: ['Rind', 'Salat', 'Tomaten', 'Gurken'],
    ingredients: ['1 Steak (ca. 180 g)', 'Salat, Tomate, Gurke', 'Öl, Essig, Salz, Pfeffer'],
    steps: ['Steak 20 Minuten vorher aus dem Kühlschrank, salzen.', 'Pfanne richtig heiß, pro Seite 3 Minuten für medium.', 'Rausnehmen, 3 Minuten ruhen lassen — währenddessen Salat anmachen.', 'In Streifen schneiden, auf den Salat.'],
    note: 'Das Ruhenlassen ist kein Küchen-Schnickschnack. Schneidest du sofort, läuft der ganze Saft raus.'
  },
  {
    id: 'kartoffelsalat-ei', cat: 'main', emoji: '🥗',
    name: 'Kartoffelsalat mit Ei',
    minutes: 10, protein: 24, kcal: 500,
    tags: ['Kartoffeln', 'Eier', 'Gurken', 'Radieschen'],
    ingredients: ['1 Packung vorgekochte Kartoffeln', '2 gekochte Eier (aus dem Vorrat)', 'Gurke, Radieschen', '2 EL Joghurt, 1 TL Senf, Essig, Salz, Pfeffer'],
    steps: ['Kartoffeln und Eier in Scheiben, Gurke und Radieschen klein.', 'Joghurt, Senf, Essig, Salz, Pfeffer verrühren.', 'Alles mischen, 5 Minuten stehen lassen.'],
    note: 'Joghurt statt Mayonnaise spart rund 200 kcal und schmeckt frischer. Der Senf macht den Unterschied — nicht weglassen.'
  },
  {
    id: 'thunfisch-nudelsalat', cat: 'main', emoji: '🥫',
    name: 'Thunfisch-Nudelsalat',
    minutes: 15, protein: 38, kcal: 550,
    tags: ['Thunfisch', 'Nudeln', 'Tomaten', 'Paprika'],
    ingredients: ['100 g Nudeln', '1 Dose Thunfisch', '1 Tomate, 1/2 Paprika', 'Mais nach Wunsch', '2 EL Joghurt, Öl, Essig, Salz, Pfeffer'],
    steps: ['Nudeln kochen, kalt abschrecken.', 'Gemüse klein schneiden, Thunfisch abtropfen.', 'Alles mischen, Dressing drüber.'],
    note: 'Hält zwei Tage im Kühlschrank und schmeckt kalt. Die einzige Vorratslösung, die auch am Tag zwei noch gut ist.'
  },
  {
    id: 'haehnchen-wrap', cat: 'main', emoji: '🌯',
    name: 'Hähnchen-Wrap',
    minutes: 12, protein: 40, kcal: 550,
    tags: ['Hähnchen', 'Salat', 'Tomaten', 'Käse'],
    ingredients: ['1 Hähnchenbrustfilet', '2 Wraps', 'Salat, Tomate, Gurke', '2 EL Joghurt mit Senf und Kräutern', 'Optional: Käse'],
    steps: ['Hähnchen in Streifen braten, 7 Minuten, würzen.', 'Joghurt-Sauce auf den Wrap streichen.', 'Salat, Gemüse, Hähnchen drauf, einrollen.'],
    note: 'Die Sauce aus Joghurt und Senf ersetzt jede fertige Dressing-Flasche und hat einen Bruchteil der Kalorien.'
  },
  {
    id: 'frikadellen', cat: 'main', emoji: '🍖',
    name: 'Frikadellen auf Vorrat',
    minutes: 15, protein: 30, kcal: 400,
    tags: ['Hackfleisch', 'Eier'],
    ingredients: ['500 g Hackfleisch', '1 Ei', '2 EL Semmelbrösel oder Haferflocken', 'Salz, Pfeffer, Senf, Paprikapulver'],
    steps: ['Alles in einer Schüssel mit der Hand vermengen.', 'Zu 8 flachen Buletten formen.', 'In der Pfanne pro Seite 4–5 Minuten braten.'],
    note: 'Einmal machen, drei Tage essen. Kalt aus dem Kühlschrank mit Senf ist der beste Snack nach dem Training.'
  },
  {
    id: 'gefuellte-paprika', cat: 'main', emoji: '🫑',
    name: 'Gefüllte Paprika aus der Mikrowelle',
    minutes: 15, protein: 34, kcal: 450,
    tags: ['Paprika', 'Hackfleisch', 'Käse'],
    ingredients: ['2 Paprika', '200 g Hackfleisch', 'Salz, Pfeffer, Paprikapulver', 'Geriebener Käse'],
    steps: ['Hack in der Pfanne 5 Minuten anbraten, kräftig würzen.', 'Paprika halbieren, Kerne raus, mit Hack füllen.', 'In eine Mikrowellenschale, Deckel drauf, 8 Minuten bei voller Leistung.', 'Käse drüber, 1 Minute ohne Deckel.'],
    note: 'Sieht nach Aufwand aus, ist aber eine Pfanne und eine Mikrowelle. Gut für Tage, an denen du dich nach was Gekochtem fühlst.'
  },
  {
    id: 'kartoffel-auflauf', cat: 'main', emoji: '🍮',
    name: 'Kartoffel-Käse-Auflauf',
    minutes: 8, protein: 32, kcal: 620,
    tags: ['Kartoffeln', 'Käse', 'Eier'],
    ingredients: ['1 Packung vorgekochte Kartoffeln', '3 Eier', '100 ml Milch', 'Geriebener Käse', 'Salz, Pfeffer, Muskat'],
    steps: ['Ofen auf 200 °C.', 'Kartoffelscheiben in eine Auflaufform.', 'Eier mit Milch und Gewürzen verquirlen, drübergießen.', 'Käse drauf, 25 Minuten in den Ofen.'],
    note: '8 Minuten Arbeit. Der Rest passiert ohne dich. Reicht für zwei Portionen — die zweite ist morgen dein Mittagessen.'
  },

  /* ---------- Lieblingsessen umgebaut ---------- */
  {
    id: 'protein-eis', cat: 'swap', emoji: '🍦',
    name: 'Protein-Eis aus 3 Zutaten',
    minutes: 5, protein: 28, kcal: 280,
    tags: ['Magerquark', 'Bananen', 'Beeren'],
    ingredients: ['250 g Magerquark', '1 gefrorene Banane', 'Eine Handvoll gefrorene Beeren oder Erdbeeren', 'Optional: 1 TL Honig'],
    steps: ['Banane vorher in Scheiben schneiden und einfrieren — einmal machen, dann ist immer welche da.', 'Alles zusammen in den Mixer oder mit dem Pürierstab bearbeiten.', 'Sofort essen, solange es cremig ist.'],
    note: 'Schmeckt wie Softeis, hat aber 28 g Protein und ein Drittel der Kalorien einer Kugel Eisdiele. Das ist kein Ersatz-Eis aus Verzicht — das ist einfach gutes Eis.'
  },
  {
    id: 'pizza-umbau', cat: 'swap', emoji: '🍕',
    name: 'Blitz-Pizza auf Wrap-Boden',
    minutes: 12, protein: 32, kcal: 480,
    tags: ['Käse', 'Tomaten', 'Paprika', 'Hähnchen'],
    ingredients: ['1 großer Wrap oder Fladenbrot', '3 EL passierte Tomaten', '80 g geriebener Käse oder Mozzarella', 'Belag: Hähnchen, Paprika, Tomate, Zwiebel', 'Oregano, Salz'],
    steps: ['Ofen auf 220 °C.', 'Wrap aufs Blech, Tomaten drauf streichen, würzen.', 'Belag verteilen, Käse drüber.', '8–10 Minuten backen, bis der Rand knusprig ist.'],
    note: 'Der dünne Boden spart die Hälfte der Kalorien gegenüber der Tiefkühlpizza, und mit Hähnchen drauf hast du echtes Protein statt nur Teig und Fett. Das ersetzt Pizza nicht — aber es ersetzt die Tiefkühlpizza an vier von fünf Abenden.'
  },
  {
    id: 'ofen-pommes', cat: 'swap', emoji: '🍟',
    name: 'Kartoffelspalten aus dem Ofen',
    minutes: 8, protein: 6, kcal: 320,
    tags: ['Kartoffeln'],
    ingredients: ['4 Kartoffeln', '1 EL Öl', 'Salz, Paprikapulver, Knoblauchpulver', 'Dip: Joghurt mit Kräutern'],
    steps: ['Ofen auf 220 °C.', 'Kartoffeln ungeschält in Spalten schneiden, mit Öl und Gewürzen in einer Schüssel mischen.', 'Aufs Blech, 25–30 Minuten. Nach der Hälfte wenden.', 'Dip aus Joghurt, Salz und Kräutern anrühren.'],
    note: 'Ein Esslöffel Öl statt Fritteuse. Der Joghurt-Dip statt Mayo spart nochmal 150 kcal. Schmeckt nach Pommes, wenn du sie dünn genug schneidest.'
  },
  {
    id: 'schoko-quark', cat: 'swap', emoji: '🍫',
    name: 'Schoko-Protein-Pudding',
    minutes: 3, protein: 32, kcal: 300,
    tags: ['Magerquark', 'Bananen'],
    ingredients: ['250 g Magerquark', '1 EL Backkakao (ungesüßt)', '1 TL Honig oder Süßstoff', 'Schuss Milch', 'Optional: Banane in Scheiben'],
    steps: ['Alles verrühren, bis es cremig ist.', '10 Minuten kalt stellen, wenn du Geduld hast — dann wird es fester.'],
    note: 'Der Abend-Retter. Wenn dich um 21 Uhr die Lust auf Schokolade packt, ist das in drei Minuten fertig und du gehst mit 32 g Protein ins Bett statt mit einer halben Tafel.'
  },
  {
    id: 'burger-selbst', cat: 'swap', emoji: '🍔',
    name: 'Burger selbst gemacht',
    minutes: 15, protein: 42, kcal: 600,
    tags: ['Hackfleisch', 'Käse', 'Salat', 'Tomaten'],
    ingredients: ['200 g Hackfleisch', '1 Vollkornbrötchen', '1 Scheibe Käse', 'Salat, Tomate, Zwiebel, Gurke', 'Senf, Ketchup, Joghurt'],
    steps: ['Hack mit Salz und Pfeffer zu einem flachen Patty formen, in der heißen Pfanne pro Seite 4 Minuten.', 'Käse in der letzten Minute drauf, Deckel drauf.', 'Brötchen kurz in der Pfanne rösten.', 'Zusammenbauen. Sauce: Joghurt mit Senf und Ketchup mischen.'],
    note: 'Rund 600 kcal statt 1200 beim Lieferdienst, mit doppelt so viel Protein. Und er ist in 15 Minuten fertig — schneller als die Lieferung.'
  },
  {
    id: 'quark-eis-stiel', cat: 'swap', emoji: '🧊',
    name: 'Quark-Eis am Stiel',
    minutes: 5, protein: 18, kcal: 130,
    tags: ['Magerquark', 'Erdbeeren', 'Beeren'],
    ingredients: ['250 g Magerquark', '150 g Beeren oder Erdbeeren', '1 EL Honig', 'Eisformen oder kleine Becher mit Löffel als Stiel'],
    steps: ['Beeren pürieren, mit Quark und Honig mischen.', 'In Formen füllen, mindestens 4 Stunden ins Gefrierfach.'],
    note: 'Fünf Minuten Arbeit für vier Portionen Eis à 130 kcal. Wenn im Gefrierfach welches liegt, greifst du abends dahin statt zum Magnum.'
  },

  /* ---------- Kantinen-Hacks ---------- */
  {
    id: 'teller-trick', cat: 'canteen', emoji: '🍽️',
    name: 'Der Teller-Trick',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Ein normaler Kantinenteller', 'Kein Verzicht nötig'],
    steps: ['Die Hälfte des Tellers: Gemüse oder Salat.', 'Ein Viertel: das Fleisch, der Fisch, die Eierspeise — die Proteinquelle.', 'Ein Viertel: Kartoffeln, Reis, Nudeln.', 'Sauce separat oder nur ein Löffel drüber.'],
    note: 'Kein Zählen, kein Rechnen, kein Nein-Sagen. Du änderst nur die Verhältnisse auf dem Teller. Das ist der einzige Kantinen-Hack, den du wirklich brauchst.'
  },
  {
    id: 'salatbar', cat: 'canteen', emoji: '🥬',
    name: 'Salatbar-Strategie',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Salatbar', 'Ein zweiter Blick auf die Proteinquellen'],
    steps: ['Grundlage: Blattsalat, Tomate, Gurke, Paprika, Radieschen.', 'Dann gezielt suchen: Eier, Hüttenkäse, Feta, Thunfisch, Hähnchenstreifen. Mindestens eins davon drauf.', 'Dressing: Öl und Essig statt Joghurt- oder Cocktailsauce.'],
    note: 'Ein Salat ohne Proteinquelle macht nach zwei Stunden Hunger auf Süßes. Genau das ist der Moment, in dem die meisten Diäten kippen — nicht beim Mittagessen.'
  },
  {
    id: 'panade-regel', cat: 'canteen', emoji: '🍗',
    name: 'Die Panade-Regel',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Die Auswahl an der Theke'],
    steps: ['Frage nur eine Sache: Ist es paniert oder frittiert?', 'Wenn ja und es gibt eine gebratene oder gegrillte Alternative — nimm die.', 'Wenn nein — es gibt nichts weiter zu entscheiden.'],
    note: 'Einmal die Woche das Schnitzel ist völlig okay. Diese Regel ist kein Verbot, sondern eine Standardeinstellung, über die du nicht jedes Mal neu nachdenken musst.'
  },
  {
    id: 'nachtisch-swap', cat: 'canteen', emoji: '🍮',
    name: 'Nachtisch-Swap',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Das Kühlregal am Ende der Ausgabe'],
    steps: ['Statt Pudding oder Kuchen: Quarkspeise, Skyr, Naturjoghurt oder Obst.', 'Wenn es nur Süßes gibt: nimm es und iss dafür eine Proteinquelle mehr zum Hauptgang.'],
    note: 'Nachtisch streichen funktioniert bei niemandem dauerhaft. Tauschen funktioniert.'
  },
  {
    id: 'notfall-kiosk', cat: 'canteen', emoji: '🆘',
    name: 'Notfall: nichts Passendes da',
    minutes: 2, protein: 0, kcal: 0, tags: [],
    ingredients: ['Kiosk, Automat oder Kühlschrank im Büro'],
    steps: ['Suche in dieser Reihenfolge: Skyr oder Quark → gekochte Eier → Käsebrot → Banane mit Nüssen.', 'Nimm das Erste, was du findest, und iss es.', 'Notiere es in der App und geh weiter.'],
    note: 'Eine schlechte Mahlzeit ist kein Rückschritt. Gar nichts essen und abends deshalb den halben Kühlschrank leeren — das ist einer.'
  },
  {
    id: 'beilagen-tausch', cat: 'canteen', emoji: '🔄',
    name: 'Beilagen-Tausch',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Ein Satz an der Ausgabe'],
    steps: ['Sag: "Statt Pommes bitte Salzkartoffeln" oder "Statt Reis bitte Salat".', 'Wenn es nicht geht: Beilage nehmen, aber die Hälfte auf dem Teller lassen.', 'Nach der doppelten Portion Gemüse fragen — das kostet meistens nichts extra.'],
    note: 'Der Satz ist unangenehm beim ersten Mal und danach nie wieder. Fünf Sekunden Überwindung sparen dir über ein Jahr etwa 15.000 kcal.'
  },
  {
    id: 'reihenfolge', cat: 'canteen', emoji: '1️⃣',
    name: 'Der Reihenfolge-Trick',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Nur dein Teller und etwas Geduld'],
    steps: ['Iss zuerst das Gemüse und den Salat.', 'Dann das Fleisch oder die Proteinquelle.', 'Erst danach die Beilage.'],
    note: 'Du isst dasselbe, nur in anderer Reihenfolge — und bist bei der Beilage schon halb satt. Bei den meisten bleibt dann von selbst etwas übrig, ohne dass es sich nach Verzicht anfühlt.'
  },
  {
    id: 'freitags-deal', cat: 'canteen', emoji: '📅',
    name: 'Der Freitags-Deal',
    minutes: 0, protein: 0, kcal: 0, tags: [],
    ingredients: ['Ein Tag in der Woche'],
    steps: ['Such dir einen Tag aus, an dem du in der Kantine nimmst, worauf du Lust hast. Ohne Regeln.', 'An den anderen vier Tagen gilt der Teller-Trick.', 'Der Tag ist gesetzt — nicht spontan, sondern geplant.'],
    note: 'Vier von fünf Tagen reichen völlig für Fettabbau. Ein geplanter Ausnahme-Tag verhindert, dass du am Mittwoch spontan kippst und dich dann schlecht fühlst.'
  }
];

/* ============================================================
   STRATEGIEN gegen die üblichen Schwachstellen
   Kein Verbot. Verbote halten drei Wochen, dann ist der Ofen aus.
   ============================================================ */

const WEAKNESS_TIPS = {
  'Eis': {
    emoji: '🍦',
    headline: 'Eis',
    intro: 'Eis ist kein Problem. Eine Kugel hat etwa 120 kcal — das ist weniger als ein Müsliriegel. Zum Problem wird die Packung vor dem Fernseher.',
    tips: [
      'Kauf keine Familienpackung für zu Hause. Kauf einzelne Portionen oder geh zur Eisdiele — der Weg dorthin ist die eingebaute Bremse.',
      'Halte selbstgemachtes Protein-Eis im Gefrierfach (Rezept in "Lieblingsessen umgebaut"). Wenn abends was da ist, greifst du dahin.',
      'Wenn du Eis aus der Packung isst: nimm eine Schüssel und stell die Packung zurück ins Fach, bevor du dich hinsetzt. Der Weg zurück zum Gefrierfach entscheidet.',
      'Zwei Kugeln in der Eisdiele im Sommer sind kein Rückschritt. Plan sie ein, dann sind sie kein Ausrutscher, sondern Teil des Tages.'
    ]
  },
  'Pizza': {
    emoji: '🍕',
    headline: 'Pizza',
    intro: 'Eine ganze Tiefkühlpizza hat 900 bis 1100 kcal und kaum Protein. Nicht weil Pizza schlecht ist, sondern weil es fast nur Teig, Fett und Käse ist.',
    tips: [
      'Bau sie um: Wrap oder Fladenbrot als Boden, Hähnchen drauf. 480 kcal statt 1000, und du bist satt statt schwer. Rezept ist in der App.',
      'Wenn es die richtige Pizza sein soll: iss vorher einen Teller Salat. Klingt banal, funktioniert — du isst dann meistens drei Viertel statt alles.',
      'Bestell mit extra Belag statt extra Käse. Schinken, Hähnchen, Thunfisch, Gemüse.',
      'Pizza am Trainingstag statt am Sofa-Tag. Nach dem Training landen die Kohlenhydrate eher in den Muskeln.'
    ]
  },
  'Schokolade': {
    emoji: '🍫',
    headline: 'Schokolade',
    intro: 'Das klassische Muster: eine Rippe ist nie eine Rippe, weil die Tafel offen daneben liegt.',
    tips: [
      'Kauf keine Tafeln, kauf einzeln verpackte Riegel. Die Verpackung ist die Portionsgrenze.',
      'Der Schoko-Protein-Pudding aus der App deckt das gleiche Bedürfnis mit 32 g Protein. Drei Minuten.',
      'Wenn du Tafeln kaufst: Zartbitter ab 70 %. Davon isst kaum jemand mehr als zwei Rippen.',
      'Häufigste Ursache ist nicht Appetit, sondern zu wenig gegessen tagsüber. Wenn du abends Heißhunger hast, war das Mittagessen zu klein.'
    ]
  },
  'Chips': {
    emoji: '🥔',
    headline: 'Chips',
    intro: 'Eine Tüte hat 800 bis 900 kcal und macht null satt. Von allen Punkten auf dieser Liste ist das der teuerste.',
    tips: [
      'Nie aus der Tüte essen. Schüssel füllen, Tüte zuklammern, weglegen.',
      'Ofen-Kartoffelspalten mit Joghurt-Dip decken das Knusper-Salzige für ein Drittel. Rezept ist in der App.',
      'Salzstangen oder Popcorn statt Chips halbiert die Kalorien bei gleichem Knabber-Gefühl.',
      'Am besten gar nicht erst einkaufen. Was nicht im Schrank liegt, isst du um 22 Uhr auch nicht.'
    ]
  },
  'Fast Food': {
    emoji: '🍔',
    headline: 'Fast Food',
    intro: 'Ein Menü mit Pommes und Cola liegt bei 1200 bis 1400 kcal. Das Essen selbst ist selten das Problem — die Beilagen sind es.',
    tips: [
      'Burger ja, Menü nein. Burger einzeln bestellen, Wasser dazu. Spart sofort 500 kcal.',
      'Beim Döner: ohne Sauce oder nur mit Joghurtsauce, dafür extra Salat. Ein Dürüm mit viel Fleisch und Salat ist eine der besseren Fast-Food-Optionen.',
      'Selbst gemachter Burger ist in 15 Minuten fertig — schneller als jede Lieferung und mit doppelt so viel Protein.',
      'Hunger nach dem Weggehen ist ein anderes Thema. Iss vorher etwas mit Protein, dann fällt die Entscheidung um zwei Uhr nachts leichter.'
    ]
  },
  'Kuchen': {
    emoji: '🍰',
    headline: 'Kuchen',
    intro: 'Kuchen im Büro ist selten eine Hunger-Entscheidung, sondern eine soziale.',
    tips: [
      'Nimm ein kleines Stück und iss es bewusst. Ablehnen erzeugt Diskussionen, ein halbes Stück nicht.',
      'Wenn jede Woche Geburtstag ist: leg dir eine Regel fest, etwa jeden zweiten. Dann musst du nicht jedes Mal neu entscheiden.',
      'Zum Kuchen einen Kaffee ohne Zucker und danach etwas mit Protein — sonst kommt der nächste Hunger in einer Stunde.',
      'Kuchen zum Mittagessen statt zusätzlich. Ein Stück ersetzt die Beilage, nicht das ganze Essen.'
    ]
  },
  'Gummibärchen': {
    emoji: '🐻',
    headline: 'Gummibärchen',
    intro: 'Keine Sättigung, kein Protein, aber eine Tüte hat 900 kcal. Das ist der unauffälligste Kalorienposten überhaupt.',
    tips: [
      'Halte sie aus dem Schreibtisch fern. Griffnähe ist bei Süßem der einzige echte Faktor.',
      'Obst mit etwas Süße daneben: Trauben, Beeren, Banane. Deckt das Bedürfnis nach süß mit Ballaststoffen.',
      'Wenn du naschst: kleine Portion in eine Schüssel, Tüte zurück in den Schrank.'
    ]
  },
  'Cola & Limo': {
    emoji: '🥤',
    headline: 'Cola & Limo',
    intro: 'Ein halber Liter Cola hat 210 kcal, die dich nicht ein Prozent sättigen. Das ist der einfachste Posten, den du streichen kannst.',
    tips: [
      'Zero-Varianten sind hier ein echter, einfacher Gewinn. Keine Diskussion nötig.',
      'Wasser mit Zitrone, Minze oder Gurke im Kühlschrank. Wenn es griffbereit ist, trinkst du es.',
      'Saftschorle statt Saft: ein Drittel Saft, zwei Drittel Wasser.',
      'Wenn du täglich Limo trinkst, ist das oft der schnellste Fortschritt überhaupt — ohne dass du am Essen etwas ändern musst.'
    ]
  },
  'Alkohol': {
    emoji: '🍺',
    headline: 'Alkohol',
    intro: 'Zwei, drei Getränke am Abend sind schnell 500 kcal. Dazu bremst Alkohol die Regeneration und den Fettabbau in der Nacht danach.',
    tips: [
      'Zwischen jedem Getränk ein Glas Wasser. Halbiert die Menge fast von selbst.',
      'Wein oder Bier statt Cocktails und Longdrinks — die Mixer sind der eigentliche Kalorienposten.',
      'Vorher richtig essen, mit Protein. Der Kebab um zwei Uhr ist meistens die Folge eines ausgelassenen Abendessens.',
      'Am Tag danach nicht hungern, sondern normal essen und viel trinken. Ausgleichen durch Weglassen macht es schlimmer.'
    ]
  },
  'Abends naschen': {
    emoji: '🌙',
    headline: 'Abends naschen',
    intro: 'Das ist fast nie mangelnde Disziplin. Es ist meistens die Rechnung für zu wenig Essen am Tag.',
    tips: [
      'Prüf zuerst dein Mittagessen. Wer mittags Salat ohne Protein isst, hat abends Heißhunger — das ist Biologie, nicht Willensschwäche.',
      'Plane den Abend-Snack ein statt ihn zu bekämpfen. Quark mit Beeren, Skyr, Protein-Pudding — dann isst du bewusst statt heimlich.',
      'Zähne putzen nach dem Abendessen. Simpel, aber die Hemmschwelle wirkt bei vielen.',
      'Wenn du merkst, dass du aus Langeweile isst und nicht aus Hunger: das ist eine Information, kein Fehler. Notier es in der App und schau dir das Muster nach zwei Wochen an.'
    ]
  },
  'Kantinen-Nachtisch': {
    emoji: '🍮',
    headline: 'Kantinen-Nachtisch',
    intro: 'Der Griff ins Kühlregal beim Anstehen ist Gewohnheit, keine Entscheidung.',
    tips: [
      'Quarkspeise oder Skyr statt Pudding — meist gleich teuer, dreimal so viel Protein.',
      'Nimm den Nachtisch erst nach dem Hauptgang, nicht vorher aufs Tablett. Nach dem Essen willst du ihn oft nicht mehr.',
      'Obst zählt auch als Nachtisch. Wenn es welches gibt, nimm eins mit.'
    ]
  },
  'Bäcker morgens': {
    emoji: '🥐',
    headline: 'Bäcker morgens',
    intro: 'Ein Croissant und ein Milchkaffee sind 450 kcal, die dich um zehn Uhr wieder hungrig machen. Das ist der schlechteste Tageseinstieg.',
    tips: [
      'Quark mit Obst zu Hause dauert drei Minuten und hält bis mittags. Das ist der ganze Trick.',
      'Wenn Bäcker sein muss: belegtes Vollkornbrötchen mit Käse oder Schinken statt Süßteilchen.',
      'Overnight Oats am Vorabend ansetzen. Drei Minuten Aufwand, und morgens ist die Entscheidung schon getroffen.',
      'Der Umweg zum Bäcker ist die Gewohnheit, nicht der Hunger. Eine Woche lang bewusst den anderen Weg nehmen bricht sie.'
    ]
  }
};

/* ============================================================
   MOTIVATION
   ============================================================ */

const QUOTES = [
  'Die 45 Minuten heute sind billiger als die Ausrede morgen.',
  'Definition entsteht nicht in einer Woche. Aber sie entsteht nur, wenn diese Woche stattfindet.',
  'Du musst keine Lust haben. Du musst nur hingehen.',
  'Zwei Übungen an einem schlechten Tag schlagen fünf Übungen, die nie stattfinden.',
  'Der Spiegel ist ehrlicher als die Waage. Und langsamer.',
  'Protein und Schlaf halten deine Muskeln. Das Training gibt ihnen den Grund zu bleiben.',
  'Kein perfekter Tag nötig. Nur ein dokumentierter.',
  'Muskeln erhält man mit Krafttraining, nicht mit weniger Essen.',
  'Der schwerste Satz ist der, bei dem du noch in Straßenkleidung bist.',
  'Konsequenz ist unspektakulär. Deshalb funktioniert sie.',
  'Ein Stolperer ist kein Rückschritt, sondern eine Information.',
  'Was du dreimal die Woche tust, formt dich. Was du einmal tust, nicht.',
  'Die Kantine entscheidet mehr über deine Definition als das Gym.',
  'Heute reicht: hingehen, anfangen, abhaken.',
  'Fortschritt heißt: dasselbe Gewicht fühlt sich leichter an als vor vier Wochen.',
  'Nichts ist verboten. Manches ist nur teurer als es schmeckt.',
  'Vier gute Tage von fünf reichen. Perfektion war nie die Bedingung.'
];

const FINISH_LINES = [
  'Erledigt. Das zählt.',
  'Stark. Streak hält.',
  'Abgehakt — genau so läuft das.',
  'Fertig. Das Training von heute kann dir keiner mehr nehmen.',
  'Gemacht statt geplant. Weiter so.',
  'Wieder eine Einheit näher dran.'
];

const EXPRESS_LINES = [
  'Keine Lust ist ein Gefühl, kein Grund. 15 Minuten, dann bist du raus.',
  '15 Minuten. Danach darfst du dich zu Recht gut fühlen.',
  'Zwei Übungen. Das ist alles, was heute nötig ist.'
];
