/* ============================================================
   foods.js — Lebensmittel-Erkennung aus freiem Text
   Du tippst "Quark mit Erdbeeren und 2 Brötchen", die App erkennt
   die Zutaten und schätzt. Keine Waage, keine Datenbank-Suche.

   Werte sind Durchschnittswerte pro 100 g bzw. pro Standardportion.
   Das ist eine Schätzung, keine Messung — bewusst so gebaut.
   ============================================================ */

/* per: Werte pro 100 g/ml · portion: übliche Portion in Gramm
   keys: alles, was man tippen könnte (Kleinschreibung, ohne Umlaute) */
const FOODS = [
  /* ---------- Milchprodukte & Eier ---------- */
  { name: 'Magerquark',      keys: ['magerquark', 'quark'],                 per: { kcal: 67,  p: 12  }, portion: 250, unit: 'Becher' },
  { name: 'Skyr',            keys: ['skyr'],                                per: { kcal: 63,  p: 11  }, portion: 150, unit: 'Becher' },
  { name: 'Hüttenkäse',      keys: ['huettenkaese', 'huttenkase', 'cottage cheese', 'koernerfrischkaese'], per: { kcal: 98, p: 12 }, portion: 200, unit: 'Becher' },
  { name: 'Naturjoghurt',    keys: ['naturjoghurt', 'joghurt', 'jogurt'],   per: { kcal: 61,  p: 3.5 }, portion: 150, unit: 'Becher' },
  { name: 'Fruchtjoghurt',   keys: ['fruchtjoghurt'],                       per: { kcal: 95,  p: 3.2 }, portion: 150, unit: 'Becher' },
  { name: 'Ei',              keys: ['ei', 'eier', 'spiegelei', 'ruehrei', 'ruhrei', 'omelett', 'omelette'], per: { kcal: 155, p: 13 }, portion: 60, unit: 'Stück' },
  { name: 'Käse',            keys: ['kaese', 'kase', 'gouda', 'emmentaler', 'bergkaese', 'scheibe kaese'], per: { kcal: 350, p: 25 }, portion: 30, unit: 'Scheibe' },
  { name: 'Feta',            keys: ['feta', 'hirtenkaese', 'schafskaese'],  per: { kcal: 265, p: 14  }, portion: 50, unit: 'Portion' },
  { name: 'Mozzarella',      keys: ['mozzarella'],                          per: { kcal: 250, p: 18  }, portion: 60, unit: 'Portion' },
  { name: 'Frischkäse',      keys: ['frischkaese', 'frischkase'],           per: { kcal: 250, p: 6   }, portion: 30, unit: 'Portion' },
  { name: 'Milch',           keys: ['milch'],                               per: { kcal: 47,  p: 3.4 }, portion: 200, unit: 'Glas' },
  { name: 'Butter',          keys: ['butter'],                              per: { kcal: 740, p: 0.7 }, portion: 10, unit: 'Portion' },
  { name: 'Proteinpulver',   keys: ['proteinpulver', 'eiweisspulver', 'proteinshake', 'whey', 'shake'], per: { kcal: 380, p: 78 }, portion: 30, unit: 'Portion' },
  { name: 'Proteinriegel',   keys: ['proteinriegel', 'eiweissriegel'],      per: { kcal: 370, p: 33  }, portion: 55, unit: 'Riegel' },

  /* ---------- Fleisch & Fisch ---------- */
  { name: 'Hähnchenbrust',   keys: ['haehnchen', 'hahnchen', 'haehnchenbrust', 'huehnchen', 'hunchen', 'putenbrust', 'pute', 'geflugel', 'gefluegel'], per: { kcal: 110, p: 23 }, portion: 150, unit: 'Filet' },
  { name: 'Hackfleisch',     keys: ['hackfleisch', 'hack', 'hackepeter', 'bolognese'], per: { kcal: 210, p: 19 }, portion: 150, unit: 'Portion' },
  { name: 'Rindersteak',     keys: ['steak', 'rindfleisch', 'rind'],        per: { kcal: 190, p: 26  }, portion: 150, unit: 'Portion' },
  { name: 'Schnitzel',       keys: ['schnitzel', 'cordon bleu'],            per: { kcal: 290, p: 18  }, portion: 180, unit: 'Stück' },
  { name: 'Schweinefleisch', keys: ['schwein', 'schweinefleisch', 'braten', 'kotelett'], per: { kcal: 240, p: 22 }, portion: 150, unit: 'Portion' },
  { name: 'Wurst',           keys: ['wurst', 'aufschnitt', 'kabanossi', 'landjaeger'], per: { kcal: 300, p: 13 }, portion: 80, unit: 'Portion' },
  { name: 'Salami',          keys: ['salami'],                              per: { kcal: 380, p: 19  }, portion: 40, unit: 'Portion' },
  { name: 'Bratwurst',       keys: ['bratwurst', 'rostbratwurst', 'nuernberger', 'grillwurst'], per: { kcal: 290, p: 13 }, portion: 100, unit: 'Stück' },
  { name: 'Weißwurst',       keys: ['weisswurst'],                          per: { kcal: 250, p: 12  }, portion: 100, unit: 'Stück' },
  { name: 'Wiener Würstchen',keys: ['wiener', 'wuerstchen', 'saitenwurst', 'frankfurter'], per: { kcal: 280, p: 12 }, portion: 100, unit: 'Paar' },
  { name: 'Currywurst',      keys: ['currywurst'],                          per: { kcal: 300, p: 12  }, portion: 150, unit: 'Portion' },
  { name: 'Leberkäse',       keys: ['leberkaese', 'fleischkaese', 'leberkas'], per: { kcal: 280, p: 13 }, portion: 120, unit: 'Scheibe' },
  { name: 'Frikadelle',      keys: ['frikadelle', 'fleischpflanzerl', 'bulette', 'hackbraten'], per: { kcal: 250, p: 17 }, portion: 100, unit: 'Stück' },
  { name: 'Gulasch',         keys: ['gulasch', 'geschnetzeltes', 'roulade'], per: { kcal: 160, p: 18  }, portion: 250, unit: 'Portion' },
  { name: 'Schweinsbraten',  keys: ['schweinsbraten', 'krustenbraten', 'ente', 'gans'], per: { kcal: 280, p: 25 }, portion: 200, unit: 'Portion' },
  { name: 'Schinken',        keys: ['schinken', 'kochschinken', 'rohschinken'], per: { kcal: 110, p: 20 }, portion: 40, unit: 'Portion' },
  { name: 'Thunfisch',       keys: ['thunfisch', 'tunfisch'],               per: { kcal: 110, p: 24  }, portion: 120, unit: 'Dose' },
  { name: 'Lachs',           keys: ['lachs'],                               per: { kcal: 200, p: 20  }, portion: 130, unit: 'Filet' },
  { name: 'Fisch',           keys: ['fisch', 'seelachs', 'kabeljau', 'dorsch', 'forelle'], per: { kcal: 90, p: 19 }, portion: 150, unit: 'Filet' },
  { name: 'Fischstäbchen',   keys: ['fischstaebchen', 'fischstabchen'],     per: { kcal: 200, p: 12  }, portion: 90, unit: 'Portion' },

  /* ---------- Beilagen & Kohlenhydrate ---------- */
  { name: 'Kartoffeln',      keys: ['kartoffel', 'kartoffeln', 'salzkartoffeln', 'pellkartoffeln', 'ofenkartoffel'], per: { kcal: 77, p: 2 }, portion: 250, unit: 'Portion' },
  { name: 'Kartoffelpüree',  keys: ['kartoffelpueree', 'pueree', 'puree', 'stampf'], per: { kcal: 105, p: 2.5 }, portion: 220, unit: 'Portion' },
  { name: 'Bratkartoffeln',  keys: ['bratkartoffeln', 'roesti', 'rosti'],   per: { kcal: 150, p: 2.5 }, portion: 220, unit: 'Portion' },
  { name: 'Pommes',          keys: ['pommes', 'fritten', 'wedges'],         per: { kcal: 290, p: 3.5 }, portion: 150, unit: 'Portion' },
  { name: 'Nudeln',          keys: ['nudeln', 'pasta', 'spaghetti', 'penne', 'spatzle', 'spaetzle', 'maultaschen'], per: { kcal: 155, p: 5.5 }, portion: 250, unit: 'Portion' },
  { name: 'Reis',            keys: ['reis'],                                per: { kcal: 130, p: 2.7 }, portion: 220, unit: 'Portion' },
  { name: 'Brot',            keys: ['brot', 'vollkornbrot', 'toast', 'toastbrot', 'graubrot', 'mischbrot', 'roggenbrot'], per: { kcal: 250, p: 8 }, portion: 45, unit: 'Scheibe' },
  { name: 'Brötchen',        keys: ['broetchen', 'semmel', 'weckerl', 'baguette', 'laugenstange', 'kaisersemmel'], per: { kcal: 265, p: 8.5 }, portion: 70, unit: 'Stück' },
  { name: 'Brezel',          keys: ['brezel', 'brezn', 'breze', 'laugenbrezel'], per: { kcal: 300, p: 9 }, portion: 90, unit: 'Stück' },
  { name: 'Kartoffelsalat',  keys: ['kartoffelsalat'],                      per: { kcal: 140, p: 2.5 }, portion: 200, unit: 'Portion' },
  { name: 'Nudelsalat',      keys: ['nudelsalat', 'pastasalat'],            per: { kcal: 200, p: 5   }, portion: 200, unit: 'Portion' },
  { name: 'Kroketten',       keys: ['kroketten', 'kroepfe', 'reibekuchen', 'kartoffelpuffer'], per: { kcal: 240, p: 3.5 }, portion: 150, unit: 'Portion' },
  { name: 'Haferflocken',    keys: ['haferflocken', 'porridge', 'oatmeal', 'muesli', 'musli', 'cornflakes'], per: { kcal: 370, p: 13 }, portion: 60, unit: 'Portion' },
  { name: 'Couscous',        keys: ['couscous', 'bulgur', 'quinoa'],        per: { kcal: 130, p: 4.5 }, portion: 200, unit: 'Portion' },
  { name: 'Knödel',          keys: ['knoedel', 'knodel', 'kloesse', 'klose'], per: { kcal: 130, p: 3 }, portion: 200, unit: 'Portion' },

  /* ---------- Gemüse & Salat ---------- */
  { name: 'Salat',           keys: ['salat', 'blattsalat', 'kopfsalat', 'feldsalat', 'rucola', 'gruener salat'], per: { kcal: 18, p: 1.4 }, portion: 100, unit: 'Portion' },
  { name: 'Tomate',          keys: ['tomate', 'tomaten', 'cherrytomaten'],  per: { kcal: 18,  p: 0.9 }, portion: 100, unit: 'Stück' },
  { name: 'Gurke',           keys: ['gurke', 'gurken', 'salatgurke'],       per: { kcal: 15,  p: 0.7 }, portion: 100, unit: 'Portion' },
  { name: 'Paprika',         keys: ['paprika'],                             per: { kcal: 30,  p: 1.2 }, portion: 120, unit: 'Stück' },
  { name: 'Radieschen',      keys: ['radieschen', 'radies'],                per: { kcal: 16,  p: 1.1 }, portion: 60, unit: 'Portion' },
  { name: 'Karotte',         keys: ['karotte', 'karotten', 'moehren', 'mohren', 'mohrruben'], per: { kcal: 40, p: 0.9 }, portion: 100, unit: 'Portion' },
  { name: 'Brokkoli',        keys: ['brokkoli', 'broccoli'],                per: { kcal: 34,  p: 2.8 }, portion: 150, unit: 'Portion' },
  { name: 'Zucchini',        keys: ['zucchini', 'aubergine'],               per: { kcal: 20,  p: 1.2 }, portion: 150, unit: 'Portion' },
  { name: 'Zwiebel',         keys: ['zwiebel', 'zwiebeln', 'lauch'],        per: { kcal: 40,  p: 1.1 }, portion: 60, unit: 'Portion' },
  { name: 'Champignons',     keys: ['champignon', 'champignons', 'pilze'],  per: { kcal: 22,  p: 3   }, portion: 120, unit: 'Portion' },
  { name: 'Mais',            keys: ['mais'],                                per: { kcal: 90,  p: 3.2 }, portion: 80,  unit: 'Portion' },
  { name: 'Gemüse',          keys: ['gemuese', 'gemuse', 'mischgemuese'],   per: { kcal: 35,  p: 2   }, portion: 200, unit: 'Portion' },
  { name: 'Spinat',          keys: ['spinat'],                              per: { kcal: 23,  p: 2.9 }, portion: 150, unit: 'Portion' },
  { name: 'Avocado',         keys: ['avocado'],                             per: { kcal: 160, p: 2   }, portion: 100, unit: 'halbe' },
  { name: 'Blumenkohl',      keys: ['blumenkohl', 'kohlrabi', 'rosenkohl', 'weisskohl', 'rotkohl', 'kraut', 'sauerkraut'], per: { kcal: 30, p: 2.5 }, portion: 200, unit: 'Portion' },
  { name: 'Erbsen',          keys: ['erbsen'],                              per: { kcal: 80,  p: 5.5 }, portion: 150, unit: 'Portion' },
  { name: 'Bohnen',          keys: ['bohnen', 'kidneybohnen', 'gruene bohnen'], per: { kcal: 90, p: 6 }, portion: 150, unit: 'Portion' },
  { name: 'Linsen',          keys: ['linsen', 'kichererbsen', 'hummus'],    per: { kcal: 120, p: 8   }, portion: 150, unit: 'Portion' },
  { name: 'Süßkartoffel',    keys: ['suesskartoffel', 'kuerbis', 'rote bete'], per: { kcal: 85, p: 1.6 }, portion: 200, unit: 'Portion' },
  { name: 'Krautsalat',      keys: ['krautsalat', 'coleslaw'],              per: { kcal: 110, p: 1.2 }, portion: 120, unit: 'Portion' },
  { name: 'Tofu',            keys: ['tofu'],                                per: { kcal: 130, p: 14  }, portion: 150, unit: 'Portion' },

  /* ---------- Obst ---------- */
  { name: 'Banane',          keys: ['banane', 'bananen'],                   per: { kcal: 89,  p: 1.1 }, portion: 120, unit: 'Stück' },
  { name: 'Apfel',           keys: ['apfel', 'aepfel'],                     per: { kcal: 52,  p: 0.3 }, portion: 150, unit: 'Stück' },
  { name: 'Erdbeeren',       keys: ['erdbeere', 'erdbeeren'],               per: { kcal: 32,  p: 0.7 }, portion: 150, unit: 'Handvoll' },
  { name: 'Beeren',          keys: ['beeren', 'himbeeren', 'blaubeeren', 'heidelbeeren', 'brombeeren'], per: { kcal: 45, p: 1 }, portion: 125, unit: 'Handvoll' },
  { name: 'Orange',          keys: ['orange', 'mandarine', 'clementine'],   per: { kcal: 47,  p: 0.9 }, portion: 130, unit: 'Stück' },
  { name: 'Trauben',         keys: ['trauben', 'weintrauben'],              per: { kcal: 70,  p: 0.7 }, portion: 120, unit: 'Handvoll' },
  { name: 'Birne',           keys: ['birne'],                               per: { kcal: 55,  p: 0.4 }, portion: 150, unit: 'Stück' },
  { name: 'Melone',          keys: ['melone', 'wassermelone'],              per: { kcal: 32,  p: 0.6 }, portion: 200, unit: 'Portion' },
  { name: 'Obst',            keys: ['obst', 'obstsalat'],                   per: { kcal: 55,  p: 0.7 }, portion: 150, unit: 'Portion' },
  { name: 'Kirschen',        keys: ['kirschen', 'pflaumen', 'pfirsich', 'nektarine', 'aprikose'], per: { kcal: 55, p: 0.9 }, portion: 150, unit: 'Portion' },
  { name: 'Ananas',          keys: ['ananas', 'kiwi', 'mango'],             per: { kcal: 58,  p: 0.6 }, portion: 150, unit: 'Portion' },
  { name: 'Trockenfrüchte',  keys: ['datteln', 'rosinen', 'trockenfruechte', 'studentenfutter'], per: { kcal: 300, p: 3 }, portion: 40, unit: 'Handvoll' },

  /* ---------- Fett, Nüsse, Saucen ---------- */
  { name: 'Öl',              keys: ['oel', 'olivenoel', 'rapsoel'],         per: { kcal: 880, p: 0   }, portion: 10, unit: 'EL' },
  { name: 'Nüsse',           keys: ['nuesse', 'nusse', 'mandeln', 'walnuesse', 'cashews', 'erdnuesse'], per: { kcal: 600, p: 20 }, portion: 30, unit: 'Handvoll' },
  { name: 'Erdnussbutter',   keys: ['erdnussbutter', 'erdnussmus', 'nussmus'], per: { kcal: 600, p: 25 }, portion: 20, unit: 'EL' },
  { name: 'Mayonnaise',      keys: ['mayo', 'mayonnaise', 'remoulade', 'aioli'], per: { kcal: 700, p: 1 }, portion: 25, unit: 'Portion' },
  { name: 'Ketchup',         keys: ['ketchup'],                             per: { kcal: 110, p: 1.2 }, portion: 25, unit: 'Portion' },
  { name: 'Dressing',        keys: ['dressing', 'salatdressing', 'vinaigrette'], per: { kcal: 300, p: 1 }, portion: 30, unit: 'Portion' },
  { name: 'Sauce',           keys: ['sauce', 'sosse', 'sosse', 'rahmsauce', 'bratensauce'], per: { kcal: 90, p: 1.5 }, portion: 80, unit: 'Portion' },
  { name: 'Honig',           keys: ['honig', 'marmelade', 'konfituere'],    per: { kcal: 300, p: 0.3 }, portion: 20, unit: 'EL' },

  /* ---------- Fast Food & Fertiges ---------- */
  { name: 'Pizza',           keys: ['pizza'],                               per: { kcal: 260, p: 11  }, portion: 350, unit: 'ganze' },
  { name: 'Döner',           keys: ['doener', 'doner', 'kebab', 'duerum', 'durum'], per: { kcal: 215, p: 13 }, portion: 400, unit: 'Stück' },
  { name: 'Burger',          keys: ['burger', 'cheeseburger', 'hamburger', 'whopper'], per: { kcal: 250, p: 13 }, portion: 220, unit: 'Stück' },
  { name: 'Pasta-Fertig',    keys: ['fertiggericht', 'tiefkuehlpizza', 'tiefkuhlpizza'], per: { kcal: 230, p: 9 }, portion: 350, unit: 'Packung' },
  { name: 'Wrap',            keys: ['wrap', 'tortilla', 'burrito'],         per: { kcal: 230, p: 9   }, portion: 250, unit: 'Stück' },
  { name: 'Sushi',           keys: ['sushi', 'maki'],                       per: { kcal: 150, p: 6   }, portion: 250, unit: 'Portion' },
  { name: 'Suppe',           keys: ['suppe', 'eintopf', 'bruehe', 'brühe'], per: { kcal: 55,  p: 2.5 }, portion: 300, unit: 'Teller' },
  { name: 'Auflauf',         keys: ['auflauf', 'gratin', 'lasagne'],        per: { kcal: 150, p: 8   }, portion: 350, unit: 'Portion' },
  // "Spätzle" allein bleibt bei den Nudeln — nur das fertige Gericht zählt hier
  { name: 'Käsespätzle',     keys: ['kaesespaetzle', 'allgaeuer kaesspatzen'], per: { kcal: 210, p: 9 }, portion: 300, unit: 'Portion' },
  { name: 'Risotto',         keys: ['risotto', 'paella'],                   per: { kcal: 145, p: 4.5 }, portion: 300, unit: 'Portion' },
  { name: 'Pizzabrötchen',   keys: ['pizzabroetchen', 'pizzaschnecke'],     per: { kcal: 280, p: 9   }, portion: 150, unit: 'Portion' },
  { name: 'Salatteller',     keys: ['salatteller', 'bowl', 'salatbowl'],    per: { kcal: 70,  p: 4   }, portion: 300, unit: 'Portion' },

  /* ---------- Süßes & Snacks ---------- */
  { name: 'Eis',             keys: ['eis', 'eiscreme', 'eiskugel', 'kugel eis', 'magnum', 'eisbecher'], per: { kcal: 200, p: 3.5 }, portion: 100, unit: 'Portion' },
  { name: 'Schokolade',      keys: ['schokolade', 'schoki', 'schoko', 'riegel', 'snickers', 'kinderriegel'], per: { kcal: 540, p: 6 }, portion: 40, unit: 'Portion' },
  { name: 'Kuchen',          keys: ['kuchen', 'torte', 'muffin', 'donut', 'croissant'], per: { kcal: 380, p: 5 }, portion: 100, unit: 'Stück' },
  { name: 'Kekse',           keys: ['kekse', 'keks', 'plaetzchen', 'platzchen', 'butterkeks'], per: { kcal: 470, p: 6 }, portion: 40, unit: 'Portion' },
  { name: 'Chips',           keys: ['chips', 'flips', 'salzstangen', 'cracker'], per: { kcal: 530, p: 6 }, portion: 50, unit: 'Portion' },
  { name: 'Gummibärchen',    keys: ['gummibaerchen', 'gummibarchen', 'haribo', 'weingummi', 'suessigkeiten'], per: { kcal: 340, p: 6 }, portion: 50, unit: 'Portion' },
  { name: 'Pudding',         keys: ['pudding', 'griessbrei'],               per: { kcal: 120, p: 3.5 }, portion: 200, unit: 'Becher' },
  { name: 'Milchreis',       keys: ['milchreis'],                           per: { kcal: 130, p: 3.6 }, portion: 250, unit: 'Portion' },
  { name: 'Reiswaffeln',     keys: ['reiswaffel'],                          per: { kcal: 380, p: 8   }, portion: 20, unit: 'Portion' },
  { name: 'Nutella',         keys: ['nutella', 'nussnougatcreme'],          per: { kcal: 540, p: 6   }, portion: 20, unit: 'EL' },
  { name: 'Popcorn',         keys: ['popcorn'],                             per: { kcal: 450, p: 8   }, portion: 50, unit: 'Portion' },
  { name: 'Kaiserschmarrn',  keys: ['kaiserschmarrn', 'dampfnudel', 'germknoedel', 'pfannkuchen', 'crepe', 'waffel'], per: { kcal: 260, p: 6 }, portion: 250, unit: 'Portion' },
  { name: 'Käsekuchen',      keys: ['kaesekuchen', 'tiramisu', 'cheesecake'], per: { kcal: 300, p: 7 }, portion: 130, unit: 'Stück' },
  { name: 'Müsliriegel',     keys: ['muesliriegel', 'haferriegel'],         per: { kcal: 420, p: 6   }, portion: 30, unit: 'Riegel' },
  { name: 'Quarkbällchen',   keys: ['quarkbaellchen', 'berliner', 'krapfen'], per: { kcal: 390, p: 6 }, portion: 70, unit: 'Stück' },

  /* ---------- Getränke ---------- */
  { name: 'Cola/Limo',       keys: ['cola', 'limo', 'limonade', 'fanta', 'sprite', 'eistee', 'energydrink', 'energy drink'], per: { kcal: 42, p: 0 }, portion: 330, unit: 'Dose' },
  { name: 'Saft',            keys: ['saft', 'orangensaft', 'apfelsaft', 'smoothie'], per: { kcal: 45, p: 0.5 }, portion: 250, unit: 'Glas' },
  { name: 'Schorle',         keys: ['schorle', 'apfelschorle'],             per: { kcal: 22,  p: 0.2 }, portion: 300, unit: 'Glas' },
  { name: 'Kakao',           keys: ['kakao', 'trinkschokolade'],            per: { kcal: 80,  p: 3.4 }, portion: 250, unit: 'Tasse' },
  { name: 'Buttermilch',     keys: ['buttermilch', 'kefir', 'ayran'],       per: { kcal: 40,  p: 3.5 }, portion: 250, unit: 'Glas' },
  { name: 'Bier',            keys: ['bier', 'radler', 'weizen'],            per: { kcal: 43,  p: 0.5 }, portion: 500, unit: 'Glas' },
  { name: 'Wein',            keys: ['wein', 'weisswein', 'rotwein', 'sekt', 'prosecco', 'aperol'], per: { kcal: 80, p: 0.1 }, portion: 200, unit: 'Glas' },
  { name: 'Cocktail',        keys: ['cocktail', 'longdrink', 'vodka', 'wodka', 'gin', 'schnaps'], per: { kcal: 160, p: 0 }, portion: 200, unit: 'Glas' },
  { name: 'Kaffee mit Milch',keys: ['latte', 'cappuccino', 'milchkaffee', 'kaffee mit milch'], per: { kcal: 45, p: 2.5 }, portion: 250, unit: 'Tasse' },
  { name: 'Kaffee schwarz',  keys: ['kaffee', 'espresso', 'tee', 'wasser'], per: { kcal: 2,   p: 0.1 }, portion: 200, unit: 'Tasse' }
];

/* ============================================================
   Parser
   ============================================================ */

const FoodParser = (() => {

  /** Umlaute weg, damit "Hähnchen" und "haehnchen" beide treffen */
  function normalize(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[^\wäöüß\s.,\-/]/g, ' ')
      .replace(/\s+/g, ' ');
  }

  /**
   * Reduziert ein Wort auf seinen Stamm, damit "Bratwürste" und "Bratwurst"
   * zusammenfinden. Zwei Schritte:
   *
   * 1. Umlaut-Rückbildung (ue→u, ae→a, oe→o). Der Plural bildet im Deutschen
   *    oft einen Umlaut — "Wurst" wird zu "Würste". Ohne diesen Schritt haben
   *    Singular und Plural keinen gemeinsamen Buchstaben mehr an der Stelle.
   *
   * 2. Endungen abschneiden (-en, -er, -es, -e, -n, -s).
   *
   * Beides greift erst ab 6 Zeichen und nur, wenn mindestens 4 übrig bleiben.
   * Sonst würde aus "Eis" ein "Ei" — zwei völlig verschiedene Lebensmittel.
   */
  function stem(word) {
    let w = word.replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u');
    if (w.length >= 6) {
      const cut = w.replace(/(en|er|es|n|e|s)$/, '');
      if (cut.length >= 4) w = cut;
    }
    return w;
  }

  /* Alle Suchbegriffe als Stämme, nach Länge sortiert — "magerquark" muss vor
     "quark" greifen, sonst wird der Becher Magerquark als normaler Quark
     verbucht. Mehrwort-Begriffe ("rote bete") werden Wort für Wort gestemmt. */
  const INDEX = (() => {
    const out = [];
    FOODS.forEach(f => f.keys.forEach(k => {
      const s = normalize(k).trim().split(' ').map(stem).join(' ');
      out.push({ key: s, food: f, words: s.split(' ').length });
    }));
    return out.sort((a, b) => b.key.length - a.key.length);
  })();

  /* Ab dieser Stammlänge darf ein Begriff auch als Teil eines zusammengesetzten
     Wortes gelten — "leberkas" in "leberkassemmel". Kürzere Stämme wie "kase"
     bräuchten das auch, greifen aber nur am Wortanfang oder -ende (siehe unten),
     damit "reis" nicht in "preiselbeeren" landet. */
  const MIN_COMPOUND = 4;

  const WORD_NUMBERS = {
    'ein': 1, 'eine': 1, 'einen': 1, 'eins': 1, 'halbe': 0.5, 'halber': 0.5, 'halbes': 0.5,
    'zwei': 2, 'drei': 3, 'vier': 4, 'fuenf': 5, 'sechs': 6, 'sieben': 7, 'acht': 8,
    'neun': 9, 'zehn': 10, 'paar': 2, 'ein paar': 2
  };

  /**
   * Zerlegt den Text in Wörter und merkt sich, wo jedes stand.
   * Die Position wird für die Mengenerkennung gebraucht.
   */
  function tokenize(text) {
    const tokens = [];
    const re = /[a-z0-9]+/g;
    let m;
    while ((m = re.exec(text)) !== null) {
      tokens.push({ raw: m[0], stem: stem(m[0]), start: m.index, end: m.index + m[0].length });
    }
    return tokens;
  }

  /**
   * Sucht direkt vor dem Treffer nach einer Menge.
   * Erkennt: "200g", "2 ", "2x", "zwei", "halbe", "1,5"
   * @returns {{grams:number|null, factor:number}}
   */
  function findQuantity(text, matchStart, food) {
    const before = text.slice(Math.max(0, matchStart - 22), matchStart);

    // Gramm-/Milliliter-Angabe: "200 g", "200g", "150ml"
    const gram = before.match(/(\d+(?:[.,]\d+)?)\s*(g|gramm|ml)\s*$/);
    if (gram) return { grams: parseFloat(gram[1].replace(',', '.')), factor: 1 };

    // Zahl direkt davor: "2 Eier", "3x Brötchen", "1,5 Portionen"
    const num = before.match(/(\d+(?:[.,]\d+)?)\s*(x|stk|stueck|stück|scheiben?|portionen?|becher|glaeser|glas|kugeln?|el|tl)?\s*$/);
    if (num && num[1]) {
      const n = parseFloat(num[1].replace(',', '.'));
      if (n > 0 && n < 100) return { grams: null, factor: n };
    }

    // Zahlwort: "zwei Eier", "halbe Pizza"
    const word = before.match(/(\b[a-z]+)\s*$/);
    if (word && WORD_NUMBERS[word[1]] !== undefined) {
      return { grams: null, factor: WORD_NUMBERS[word[1]] };
    }

    return { grams: null, factor: 1 };
  }

  /**
   * Erkennt Lebensmittel in einem Freitext.
   * @param {string} raw
   * @returns {{items:Array, kcal:number, protein:number, unknown:boolean}}
   */
  function parse(raw) {
    const text = normalize(raw);
    if (!text.trim()) return { items: [], kcal: 0, protein: 0, unknown: false };

    const tokens = tokenize(text);
    if (!tokens.length) return { items: [], kcal: 0, protein: 0, unknown: false };

    /* Belegte Stellen je Token — verhindert, dass ein Wort doppelt zählt.
       In "leberkassemmel" darf "leberkas" und "semmel" je einmal greifen,
       aber "wurst" nicht zusätzlich innerhalb eines schon belegten Bereichs. */
    const used = tokens.map(t => new Array(t.stem.length).fill(false));
    const hits = [];

    const claim = (ti, from, to) => {
      for (let i = from; i < to; i++) if (used[ti][i]) return false;
      for (let i = from; i < to; i++) used[ti][i] = true;
      return true;
    };

    // Längste Begriffe zuerst, damit "magerquark" vor "quark" zieht
    for (const entry of INDEX) {

      /* Mehrwort-Begriffe wie "rote bete": aufeinanderfolgende Tokens prüfen */
      if (entry.words > 1) {
        const parts = entry.key.split(' ');
        for (let i = 0; i + parts.length <= tokens.length; i++) {
          const fits = parts.every((p, k) => tokens[i + k].stem === p);
          if (!fits) continue;
          if (!parts.every((p, k) => claim(i + k, 0, tokens[i + k].stem.length))) continue;
          hits.push({ entry, tokenIndex: i });
        }
        continue;
      }

      const key = entry.key;
      for (let ti = 0; ti < tokens.length; ti++) {
        const s = tokens[ti].stem;

        // 1. Das ganze Wort ist der Begriff
        if (s === key) {
          if (claim(ti, 0, s.length)) hits.push({ entry, tokenIndex: ti });
          continue;
        }

        // 2. Teil eines zusammengesetzten Wortes — aber nur am Anfang oder Ende.
        //    "leberkassemmel" → leberkas + semmel. "preiselbeeren" enthält zwar
        //    "reis", aber mittendrin, also zählt es nicht.
        if (key.length < MIN_COMPOUND || s.length <= key.length) continue;
        if (s.startsWith(key)) {
          if (claim(ti, 0, key.length)) hits.push({ entry, tokenIndex: ti });
        } else if (s.endsWith(key)) {
          if (claim(ti, s.length - key.length, s.length)) hits.push({ entry, tokenIndex: ti });
        }
      }
    }

    // In Lesereihenfolge ausgeben, nicht in Reihenfolge der Begriffslänge
    hits.sort((a, b) => a.tokenIndex - b.tokenIndex);

    const items = hits.map(h => {
      const f = h.entry.food;
      const q = findQuantity(text, tokens[h.tokenIndex].start, f);
      const grams = q.grams !== null ? q.grams : f.portion * q.factor;
      return {
        name: f.name,
        grams: Math.round(grams),
        kcal: Math.round(f.per.kcal * grams / 100),
        protein: Math.round(f.per.p * grams / 100 * 10) / 10,
        unit: f.unit
      };
    });

    const kcal = items.reduce((s, i) => s + i.kcal, 0);
    const protein = Math.round(items.reduce((s, i) => s + i.protein, 0) * 10) / 10;
    const hasWords = text.replace(/[\d\s.,\-/]/g, '').length > 2;

    return { items, kcal, protein, unknown: hasWords && items.length === 0 };
  }

  /** Ganzen Tag auswerten (alle vier Slots zusammen) */
  function parseDay(day) {
    const all = [];
    let unknownSlots = 0;
    ['breakfast', 'lunch', 'dinner', 'snack'].forEach(slot => {
      const entry = day[slot];
      if (!entry || !entry.text) return;
      const r = parse(entry.text);
      if (r.unknown) unknownSlots++;
      r.items.forEach(i => all.push(Object.assign({ slot }, i)));
    });
    return {
      items: all,
      kcal: all.reduce((s, i) => s + i.kcal, 0),
      protein: Math.round(all.reduce((s, i) => s + i.protein, 0) * 10) / 10,
      unknownSlots
    };
  }

  return { parse, parseDay, normalize };
})();

/* ============================================================
   Feedback — aus Zahlen werden Sätze
   Keine Punktebewertung, kein "gut/schlecht" für einzelne Lebensmittel.
   ============================================================ */

const Feedback = {
  /**
   * @param {{kcal:number, protein:number, items:Array, unknownSlots:number}} sum
   * @param {{kcal:number, protein:number}} goal
   * @param {boolean} complete  sind alle vier Slots gefüllt?
   */
  build(sum, goal, complete) {
    const out = { lines: [], tone: 'neutral', kcalPct: 0, proteinPct: 0 };
    if (!sum.items.length) return out;

    out.kcalPct = goal.kcal ? Math.round(sum.kcal / goal.kcal * 100) : 0;
    out.proteinPct = goal.protein ? Math.round(sum.protein / goal.protein * 100) : 0;

    const kcalLeft = goal.kcal - sum.kcal;
    const pLeft = Math.round(goal.protein - sum.protein);

    /* ---- Protein ---- */
    if (pLeft <= 0) {
      out.lines.push({
        icon: '💪', type: 'good',
        text: `Protein sitzt: rund ${Math.round(sum.protein)} g. Genau das hält deine Muskeln, während Fett abgebaut wird.`
      });
    } else if (pLeft <= 20) {
      out.lines.push({
        icon: '💪', type: 'ok',
        text: `Noch etwa ${pLeft} g Protein bis zum Ziel. Ein Becher Magerquark oder zwei Eier schließen die Lücke.`
      });
    } else if (complete) {
      out.lines.push({
        icon: '⚠️', type: 'warn',
        text: `Deutlich zu wenig Protein — es fehlen rund ${pLeft} g. Das ist der Punkt, an dem beim Abnehmen Muskeln mit verloren gehen. Morgen bei jeder Mahlzeit eine Proteinquelle einplanen.`
      });
    } else {
      out.lines.push({
        icon: '🥚', type: 'ok',
        text: `Bisher ${Math.round(sum.protein)} g Protein, ${pLeft} g fehlen noch. Bau sie in die nächste Mahlzeit ein, dann passt der Tag.`
      });
    }

    /* ---- Kalorien ---- */
    if (!complete) {
      out.lines.push({
        icon: '📊', type: 'neutral',
        text: `Bisher etwa ${this.range(sum.kcal)} kcal. Für heute hast du noch rund ${Math.max(0, kcalLeft)} kcal Spielraum.`
      });
    } else if (out.kcalPct < 70) {
      out.lines.push({
        icon: '🍽️', type: 'warn',
        text: `Nur etwa ${this.range(sum.kcal)} kcal — das ist zu wenig. Zu wenig essen bremst den Fettabbau, weil dein Körper Muskeln abbaut und du abends heißhungrig wirst. Iss mehr, nicht weniger.`
      });
    } else if (out.kcalPct <= 110) {
      out.lines.push({
        icon: '✅', type: 'good',
        text: `Etwa ${this.range(sum.kcal)} kcal — im Zielbereich. Genau so sieht ein Tag aus, der funktioniert.`
      });
    } else if (out.kcalPct <= 130) {
      out.lines.push({
        icon: '📈', type: 'ok',
        text: `Etwa ${this.range(sum.kcal)} kcal, ein Stück über dem Ziel. Ein einzelner Tag ändert nichts — entscheidend ist die Woche.`
      });
    } else {
      out.lines.push({
        icon: '📈', type: 'warn',
        text: `Etwa ${this.range(sum.kcal)} kcal, deutlich über dem Ziel. Kein Drama und kein Grund, morgen zu hungern — morgen einfach wieder normal essen.`
      });
    }

    /* ---- Auffälligkeiten ---- */
    const names = sum.items.map(i => i.name);
    const heavy = sum.items.filter(i => i.kcal > 350).sort((a, b) => b.kcal - a.kcal)[0];
    if (heavy && out.kcalPct > 110) {
      out.lines.push({
        icon: '🔍', type: 'neutral',
        text: `Größter Posten: ${heavy.name} mit rund ${heavy.kcal} kcal. Nicht streichen — beim nächsten Mal die Portion halbieren und Gemüse dazu.`
      });
    }

    const gemuese = ['Salat','Tomate','Gurke','Paprika','Radieschen','Karotte','Brokkoli','Zucchini','Gemüse','Spinat','Champignons'];
    if (complete && !names.some(n => gemuese.includes(n))) {
      out.lines.push({
        icon: '🥬', type: 'ok',
        text: 'Heute kein Gemüse dabei. Gemüse füllt den Magen bei fast keinen Kalorien — das ist der billigste Trick gegen Hunger am Abend.'
      });
    }

    const treats = ['Eis','Schokolade','Kuchen','Kekse','Chips','Gummibärchen','Nutella','Pizza','Pommes','Burger','Döner'];
    const foundTreats = sum.items.filter(i => treats.includes(i.name));
    if (foundTreats.length && out.kcalPct <= 110) {
      out.lines.push({
        icon: '🍕', type: 'good',
        text: `${foundTreats[0].name} war dabei und der Tag passt trotzdem. Genau so geht das — nichts verbieten, nur einplanen.`
      });
    }

    if (sum.unknownSlots) {
      out.lines.push({
        icon: '❓', type: 'neutral',
        text: `${sum.unknownSlots === 1 ? 'Eine Mahlzeit konnte ich' : sum.unknownSlots + ' Mahlzeiten konnte ich'} nicht zuordnen. Schreib die Zutaten einzeln, dann erkennt die App sie — "Hähnchen, Reis, Salat" statt "Reste von gestern".`
      });
    }

    const worst = out.lines.find(l => l.type === 'warn');
    out.tone = worst ? 'warn' : (out.lines.some(l => l.type === 'good') ? 'good' : 'ok');
    return out;
  },

  /** Schätzung als Spanne ausgeben — Scheingenauigkeit wäre gelogen */
  range(kcal) {
    const lo = Math.round(kcal * 0.88 / 10) * 10;
    const hi = Math.round(kcal * 1.12 / 10) * 10;
    return `${lo}–${hi}`;
  }
};
