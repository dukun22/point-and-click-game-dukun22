// engine.js — the adventure engine: game state, walking with depth scaling,
// the dialogue runner with branching choices, quest and journal tracking,
// inventory logic, minigames (darts, brake lever, padlock, wayang, gongs),
// save/load, and every hotspot action in the mystery.
"use strict";
var PM = window.PM || (window.PM = {});

// Which flag completes each quest, in story order.
PM.QUEST_DONE = {
  case: "caseExamined", darto: "gotStub", lastri: "gotCoin", rudi: "gotFlashlight",
  batteries: "gotTorch", wheel: "scarfTaken", wulan: "gotPass",
  haunted: "compartmentLooted", padlock: "caravanOpen", dock: "gotCrackers",
  finale: "endingSeen"
};

PM.newGame = function () {
  PM.G = {
    screen: "title", scene: "gate",
    sari: { x: 640, y: 552, tx: 640, ty: 552, walkPhase: 0, facing: 1, moving: false, pending: null },
    flags: {}, inventory: ["magnifier", "notebook"], selectedItem: null,
    questIndex: 0, chapter: 0, journal: [], clues: [],
    dialogue: null, sayLine: null, toast: null, chapterCard: null,
    mirrors: [0, 0, 0], wayangOrder: [2, 3, 0, 1], wayangPick: null,
    wheelAngle: 0.6, wheelStopped: false, carouselPhase: 0.8,
    balloonsPopped: 0, dart: null, brake: null, padlock: null, gongSeq: [],
    hintsUsed: 0, examined: 0, startTime: Date.now(), ending: null,
    highlight: false, hover: null, mouse: { x: 640, y: 360 }, time: 0,
    showJournal: false, showHint: false, menuOpen: false, shotMode: false
  };
  PM.addJournal("The Keris Naga Api was stolen from grandfather's stall at dusk. The market packs up at dawn — I have one night.");
  return PM.G;
};

// Depth scale: characters grow as they walk toward the viewer.
PM.depthScale = function (y) {
  return 0.70 + PM.clamp((y - 440) / 150, 0, 1) * 0.42;
};

// ---- Flags, items, journal, quests ----------------------------------------
PM.setFlag = function (name) { PM.G.flags[name] = true; PM.refreshQuest(); };
PM.hasFlag = function (name) { return !!PM.G.flags[name]; };
PM.hasItem = function (id) { return PM.G.inventory.indexOf(id) >= 0; };
PM.giveItem = function (id) {
  if (!PM.hasItem(id)) {
    PM.G.inventory.push(id);
    PM.toast("Got: " + PM.ITEMS[id].name);
    PM.Audio.pickup();
  }
};
PM.removeItem = function (id) {
  var i = PM.G.inventory.indexOf(id);
  if (i >= 0) PM.G.inventory.splice(i, 1);
  if (PM.G.selectedItem === id) PM.G.selectedItem = null;
};
PM.toast = function (text) {
  PM.G.toast = { text: text, until: PM.G.time + 3.4 };
};
PM.addJournal = function (text) {
  if (PM.G.journal.indexOf(text) < 0) PM.G.journal.push(text);
};
PM.addClue = function (text) {
  if (PM.G.clues.indexOf(text) < 0) {
    PM.G.clues.push(text);
    PM.toast("Clue noted in journal");
    PM.Audio.page();
  }
};
// Advance the quest pointer past every completed quest; announce chapters.
PM.refreshQuest = function () {
  var G = PM.G;
  while (G.questIndex < PM.QUESTS.length) {
    var quest = PM.QUESTS[G.questIndex];
    if (!G.flags[PM.QUEST_DONE[quest.id]]) break;
    G.questIndex++;
    if (G.questIndex < PM.QUESTS.length) {
      PM.addJournal("Done: " + quest.title + ". Next: " + PM.QUESTS[G.questIndex].title + ".");
      PM.toast("Quest complete: " + quest.title);
      PM.Audio.success();
    }
  }
  var chapter = G.questIndex < PM.QUESTS.length ? PM.QUESTS[G.questIndex].chapter : 4;
  if (chapter > G.chapter) {
    G.chapter = chapter;
    G.chapterCard = { chapter: chapter, until: G.time + 3.2 };
    PM.Audio.fanfare();
  }
};
PM.currentQuest = function () {
  return PM.G.questIndex < PM.QUESTS.length ? PM.QUESTS[PM.G.questIndex] : null;
};

// ---- Speech and dialogue ----------------------------------------------------
// One subtitle line (look text, remarks). Click or wait to dismiss.
PM.say = function (who, text) {
  PM.G.sayLine = { who: who, text: text, shownAt: PM.G.time, chars: 0 };
};
// A full dialogue tree with portraits and branching choices.
PM.startDialogue = function (id) {
  var tree = PM.DIALOGUES[id];
  if (!tree) return;
  PM.Audio.duck(true);
  PM.G.dialogue = {
    id: id, lines: tree.lines.slice(), index: 0, chars: 0,
    choices: tree.choices || null, choosing: false
  };
  PM.G.sayLine = null;
};
PM.dialogueLine = function () {
  var d = PM.G.dialogue;
  if (!d || d.index >= d.lines.length) return null;
  return d.lines[d.index];
};
// Advance dialogue: finish the typewriter, then next line, choices, or end.
PM.advanceDialogue = function () {
  var d = PM.G.dialogue;
  if (!d || d.choosing) return;
  var line = PM.dialogueLine();
  if (line && d.chars < line[1].length) { d.chars = line[1].length; return; }
  d.index++; d.chars = 0;
  PM.Audio.click();
  if (d.index >= d.lines.length) {
    var choices = PM.visibleChoices(d);
    if (choices.length) d.choosing = true;
    else PM.endDialogue();
  }
};
PM.visibleChoices = function (d) {
  if (!d.choices) return [];
  return d.choices.filter(function (choice) {
    if (choice.if && !PM.hasFlag(choice.if)) return false;
    if (choice.unless && PM.hasFlag(choice.unless)) return false;
    return true;
  });
};
PM.pickChoice = function (choice) {
  var d = PM.G.dialogue;
  PM.Audio.click();
  if (choice.give) {
    (Array.isArray(choice.give) ? choice.give : [choice.give]).forEach(PM.giveItem);
  }
  if (choice.set) PM.setFlag(choice.set);
  if (choice.lines && choice.lines.length) {
    // Play the choice's lines first, then jump to the next tree if asked.
    d.lines = choice.lines.slice();
    d.index = 0; d.chars = 0; d.choices = null; d.choosing = false;
    d.pendingGoto = choice.goto || null;
  } else if (choice.goto) {
    PM.startDialogue(choice.goto);
    return;
  } else {
    PM.endDialogue();
  }
  if (choice.then) choice.then();
};
PM.endDialogue = function () {
  var d = PM.G.dialogue;
  var id = d ? d.id : null;
  var pendingGoto = d ? d.pendingGoto : null;
  PM.G.dialogue = null;
  PM.Audio.duck(false);
  if (pendingGoto) { PM.startDialogue(pendingGoto); return; }
  if (id === "opening") PM.toast("Hold SPACE to highlight hotspots · J for journal");
  if (id === "bramantyo_expose") PM.finishEnding("expose");
  if (id === "bramantyo_encore") PM.finishEnding("encore");
  if (id === "wulan_reveal") PM.giveItem("tarot");
  if (id === "karim_ride") PM.setFlag("rodeWheel");
};

// ---- Movement ---------------------------------------------------------------
PM.walkTo = function (x, y, pending) {
  var G = PM.G, scene = PM.SCENES[G.scene];
  G.sari.tx = PM.clamp(x, 36, PM.W - 36);
  G.sari.ty = PM.clamp(y, scene.walkTop, scene.walkBottom);
  G.sari.moving = true;
  G.sari.pending = pending || null;
  if (Math.abs(G.sari.tx - G.sari.x) > 4) G.sari.facing = G.sari.tx > G.sari.x ? 1 : -1;
};
PM.updateSari = function (dt) {
  var s = PM.G.sari;
  if (!s.moving) return;
  var dx = s.tx - s.x, dy = s.ty - s.y;
  var dist = Math.hypot(dx, dy);
  var speed = 300 * PM.depthScale(s.y);
  if (dist < speed * dt + 2) {
    s.x = s.tx; s.y = s.ty; s.moving = false;
    var pending = s.pending; s.pending = null;
    if (pending) pending();
    return;
  }
  s.x += dx / dist * speed * dt;
  s.y += dy / dist * speed * dt;
  var prevPhase = s.walkPhase;
  s.walkPhase += dt * 11;
  // Soft footstep each time a foot lands.
  if (Math.floor(prevPhase / Math.PI) !== Math.floor(s.walkPhase / Math.PI)) PM.Audio.footstep();
  if (Math.abs(dx) > 6) s.facing = dx > 0 ? 1 : -1;
};
PM.changeScene = function (sceneId, enterAt) {
  var G = PM.G;
  G.scene = sceneId;
  G.sari.x = enterAt ? enterAt[0] : 640;
  G.sari.y = enterAt ? enterAt[1] : 552;
  G.sari.tx = G.sari.x; G.sari.ty = G.sari.y;
  G.sari.moving = false; G.sari.pending = null;
  G.selectedItem = null;
  PM.Audio.door();
  if (sceneId === "stage" && !G.flags.finaleStarted) {
    G.flags.finaleStarted = true;
    setTimeout(function () { PM.startDialogue("bramantyo_finale"); }, 700);
  }
};

// ---- Hotspots ---------------------------------------------------------------
PM.visibleHotspots = function () {
  return PM.SCENES[PM.G.scene].hotspots.filter(function (h) {
    if (h.when && !PM.hasFlag(h.when)) return false;
    if (h.unless && PM.hasFlag(h.unless)) return false;
    return true;
  });
};
PM.hotspotAt = function (x, y) {
  var spots = PM.visibleHotspots();
  var best = null, bestArea = Infinity;
  for (var i = 0; i < spots.length; i++) {
    var r = spots[i].rect;
    if (x >= r[0] && x <= r[0] + r[2] && y >= r[1] && y <= r[1] + r[3]) {
      var area = r[2] * r[3];
      if (area < bestArea) { bestArea = area; best = spots[i]; }
    }
  }
  return best;
};
// The smart-cursor label for a hotspot, honouring a selected inventory item.
PM.hotspotLabel = function (h) {
  var G = PM.G;
  if (G.selectedItem) return "Use " + PM.ITEMS[G.selectedItem].name + " with " + h.name;
  return h.verb + " " + h.name;
};
PM.activateHotspot = function (h, button) {
  var G = PM.G;
  PM.Audio.init();
  if (button === 2) { // right click always examines
    if (h.look) { G.examined++; PM.say("sari", h.look); }
    else if (h.action && PM.ACTIONS[h.action]) PM.walkTo(h.stand[0], h.stand[1], function () { PM.ACTIONS[h.action](h); });
    return;
  }
  if (G.selectedItem) {
    var item = G.selectedItem;
    PM.walkTo(h.stand[0], h.stand[1], function () { PM.useItemOnHotspot(item, h); });
    return;
  }
  PM.walkTo(h.stand[0], h.stand[1], function () {
    if (h.exit) {
      if (h.needs && !PM.hasFlag(h.needs) && !PM.hasItem(h.needs)) {
        PM.say("sari", h.lockedText || "I can't go that way yet.");
        PM.Audio.error();
        return;
      }
      PM.changeScene(h.exit, h.enterAt);
    } else if (h.action && PM.ACTIONS[h.action]) {
      PM.ACTIONS[h.action](h);
    } else if (h.look) {
      G.examined++;
      PM.say("sari", h.look);
    }
  });
};

// ---- Hotspot actions ---------------------------------------------------------
// Every named action a hotspot can trigger, in story order.
PM.ACTIONS = {
  examineCase: function () {
    var G = PM.G;
    if (!G.flags.caseExamined) {
      G.flags.caseExamined = true;
      PM.giveItem("thread");
      PM.addClue("Red silk costume thread snagged on the case latch.");
      PM.addClue("A muddy footprint by the stall, pointing toward the food row.");
      PM.say("sari", "The lid was lifted gently — no break-in. But look: red silk thread on the latch, and a muddy footprint heading for the food row.");
      PM.refreshQuest();
    } else {
      PM.say("sari", "Empty velvet, red thread, one muddy footprint. The case has told me everything it knows.");
    }
  },
  talkDarto: function () {
    if (!PM.hasFlag("caseExamined")) PM.startDialogue("darto_intro");
    else if (!PM.hasFlag("gotStub")) PM.startDialogue("darto_thief");
    else PM.startDialogue("darto_market");
  },
  talkWiryo: function () { PM.startDialogue("wiryo_intro"); },
  talkLastri: function () {
    if (PM.hasItem("chili") && !PM.hasFlag("gotCoin")) {
      PM.removeItem("chili");
      PM.startDialogue("lastri_chili");
    } else if (PM.hasFlag("gotCoin")) PM.startDialogue("lastri_thief");
    else PM.startDialogue("lastri_intro");
  },
  searchCrates: function () {
    if (!PM.hasFlag("gotChili") && !PM.hasFlag("gotCoin")) {
      PM.setFlag("gotChili");
      PM.giveItem("chili");
      PM.say("sari", "One bottle of Bu Lastri's famous sambal, right where she left it. Handle with respect.");
    } else {
      PM.say("sari", "Bottles, banana leaves, and the faint smell of a hundred dinners.");
    }
  },
  talkRudi: function () { PM.startDialogue("rudi_intro"); },
  playDarts: function () {
    var G = PM.G;
    if (G.flags.gotFlashlight) {
      PM.say("sari", "I already beat the balloon wall. Colonel Fluff can keep his dignity.");
      return;
    }
    if (!PM.hasItem("dart")) {
      PM.say("rudi", "No dart, no game, detective! Show me something interesting first — like that coin Bu Lastri mentioned.");
      return;
    }
    G.dart = { markerX: 478, dir: 1, speed: 520, throws: 0, pops: G.balloonsPopped };
    PM.toast("Click when the marker crosses a balloon — pop 3!");
  },
  talkJoko: function () {
    if (PM.hasFlag("gotBatteries")) PM.startDialogue("joko_batteries");
    else PM.startDialogue("joko_intro");
  },
  talkSinta: function () { PM.startDialogue("sinta_intro"); },
  searchCarousel: function () {
    if (!PM.hasFlag("gotBatteries")) {
      PM.setFlag("gotBatteries");
      PM.giveItem("batteries");
      PM.say("sari", "Two fat batteries in the dust by the carousel base — dropped by a man in a hurry. Joko was right.");
    } else {
      PM.say("sari", "Confetti, dust, and one lost sandal. The carousel keeps the rest.");
    }
  },
  talkKarim: function () { PM.startDialogue("karim_intro"); },
  rideWheel: function () {
    if (!PM.hasFlag("rodeWheel")) {
      if (PM.hasItem("coin")) PM.startDialogue("karim_ride");
      else PM.say("karim", "One coin for the top of the world, detective. Pak Karim's prices are fair and final.");
    } else {
      PM.say("sari", "I've seen what the top of the wheel had to show me: a cape, the caravans, and a red scarf.");
    }
  },
  useBrake: function () {
    var G = PM.G;
    if (G.flags.scarfTaken) { PM.say("sari", "The scarf is rescued. The wheel can turn in peace."); return; }
    if (!G.flags.rodeWheel) {
      PM.say("karim", "Hands off my brake, detective — ride first, rescue scarves second. House rules.");
      return;
    }
    G.brake = { active: true };
    PM.toast("Click when a gondola swings beside the red scarf!");
  },
  talkWulan: function () {
    if (PM.hasFlag("gotPass")) PM.startDialogue("wulan_cards");
    else PM.startDialogue("wulan_intro");
  },
  enterHaunted: function () {
    if (!PM.hasItem("torch")) {
      PM.say("sari", "Pitch black in there, and something just whispered my name. I need a lit flashlight before I go in.");
      PM.Audio.error();
      return;
    }
    PM.changeScene("hauntedin", [110, 562]);
    if (!PM.hasFlag("enteredHaunted")) {
      PM.setFlag("enteredHaunted");
      setTimeout(function () {
        PM.say("sari", "Mirrors, a portrait, and an oil lamp. Wulan said lamplight knows the way. Let's tilt some mirrors.");
      }, 600);
    }
  },
  tiltMirror1: function () { PM.tiltMirror(0); },
  tiltMirror2: function () { PM.tiltMirror(1); },
  tiltMirror3: function () { PM.tiltMirror(2); },
  openCompartment: function () {
    var G = PM.G;
    if (!G.flags.compartmentLooted) {
      G.flags.compartmentOpen = true;
      G.flags.compartmentLooted = true;
      PM.giveItem("wayang");
      PM.giveItem("brasskey");
      PM.giveItem("poster");
      PM.addClue("Poster scrap: Pasar Malam Nusantara, since 12.07.1971.");
      PM.say("sari", "A wayang puppet, a brass key, and a poster scrap: 'since 12.07.1971'. The market's birthday — Wulan's padlock hint!");
      PM.refreshQuest();
    } else {
      PM.say("sari", "Empty now, except for dust shaped like secrets.");
    }
  },
  takeShard: function () {
    PM.setFlag("shardTaken");
    PM.giveItem("mirror");
    PM.say("sari", "A mirror shard. Seven years of bad luck, or one very good trick. We'll see.");
  },
  openPadlock: function () {
    PM.G.padlock = { digits: [0, 0, 0, 0] };
    PM.Audio.click();
  },
  wayangPuzzle: function () {
    var G = PM.G;
    if (G.flags.wayangSolved) {
      PM.say("sari", "King, hero, servant, ogre — the story stands in order, and the prop box gave up its secret.");
      return;
    }
    PM.say("sari", "Four puppets out of story order. Sinta said: king, hero, servant, ogre. Click two puppets to swap them.");
    G.wayangPick = null;
  },
  searchProps: function () {
    if (!PM.hasFlag("propsSearched")) {
      PM.setFlag("propsSearched");
      PM.addClue("Prop crate stencil: 'Bramantyo — finale, midnight, do not shake'.");
      PM.say("sari", "Smoke pellets, fake flowers, a rubber chicken of unusual size. No keris. The trunk in his caravan, then.");
    } else {
      PM.say("sari", "The rubber chicken judges me silently. Moving on.");
    }
  },
  goStage: function () {
    var G = PM.G;
    if (!G.flags.sheathTaken) {
      PM.say("sari", "Not yet. If I confront Bramantyo without evidence, he'll vanish the keris and the truth with it. His caravan first.");
      PM.Audio.error();
      return;
    }
    PM.changeScene("stage", [180, 556]);
  },
  examineMakeup: function () {
    if (!PM.hasFlag("makeupChecked")) {
      PM.setFlag("makeupChecked");
      PM.addClue("Bramantyo's makeup table: greasepaint and clove cigarettes — the satay-stall smell.");
      PM.say("sari", "Greasepaint and kretek clove cigarettes. Exactly what Bu Lastri smelled on the caped man. Case tightening.");
    } else {
      PM.say("sari", "Greasepaint, brushes, clove smoke. A performer's fingerprints, in smell form.");
    }
  },
  searchRack: function () {
    PM.say("sari", "Capes and tailcoats. One hanger is empty — where a red silk scarf used to live, I'd bet.");
  },
  openTrunk: function () {
    var G = PM.G;
    if (G.flags.trunkOpen) {
      if (!G.flags.sheathTaken) {
        G.flags.sheathTaken = true;
        PM.giveItem("sheath");
        PM.addClue("The empty keris sheath was hidden in Bramantyo's trunk.");
        PM.say("sari", "The carved sheath of the Keris Naga Api — empty. He kept the sheath here and the keris for his trick. Evidence complete.");
        PM.refreshQuest();
      } else {
        PM.say("sari", "Costumes and a top hat. The sheath was the only honest thing in here.");
      }
      return;
    }
    if (PM.hasItem("brasskey")) {
      G.flags.trunkOpen = true;
      PM.Audio.success();
      PM.say("sari", "The brass key turns like it was oiled yesterday. Let's see what a magician hides...");
    } else {
      PM.say("sari", "Locked tight. A small brass key would fit this keyhole beautifully.");
      PM.Audio.error();
    }
  },
  talkBurhan: function () {
    if (PM.hasFlag("gotCrackers")) PM.startDialogue("burhan_crate");
    else PM.startDialogue("burhan_intro");
  },
  takeRope: function () {
    PM.setFlag("ropeTaken");
    PM.giveItem("rope");
    PM.say("sari", "Good river rope. Pak Burhan won't mind — he offered, in his way.");
  },
  takeHook: function () {
    PM.setFlag("hookTaken");
    PM.giveItem("hook");
    PM.say("sari", "A boat hook. Too short alone, but with rope it could fish the whole river.");
  },
  fishCrate: function () {
    if (!PM.hasItem("grapple")) {
      PM.say("sari", "Too far to reach, and the river is not lending me its arms. Rope plus boat hook — that's the tool.");
      return;
    }
    PM.Audio.splash();
    PM.setFlag("crateRetrieved");
    PM.setFlag("gotCrackers");
    PM.giveItem("crackers");
    PM.addClue("Bramantyo threw a crate of firecrackers in the river before the finale.");
    PM.say("sari", "Got it! A crate of firecrackers. Bramantyo threw these away — a magician who fears a loud noise at the wrong moment.");
    PM.refreshQuest();
  },
  talkBramantyo: function () {
    if (!PM.hasFlag("finaleStarted")) PM.startDialogue("bramantyo_finale");
    else PM.say("bramantyo", "Choose, detective. The crowd grows restless, and so does destiny.");
  },
  talkWiryoStage: function () { PM.startDialogue("wiryo_stage"); },
  playGongs: function () {
    PM.say("sari", "King, hero, servant, ogre — deep, bright, middle, deep. Click the gongs in story order.");
    PM.G.gongSeq = [];
  }
};

// Tilting a mirror cycles its angle; the right combination lights the portrait.
PM.tiltMirror = function (index) {
  var G = PM.G;
  G.mirrors[index] = (G.mirrors[index] + 1) % 3;
  PM.Audio.click();
  var solution = [2, 0, 2];
  var aligned = G.mirrors.every(function (angle, i) { return angle === solution[i]; });
  G.flags.mirrorsAligned = aligned;
  if (aligned && !G.flags.portraitLit) {
    G.flags.portraitLit = true;
    G.flags.compartmentOpen = true;
    PM.Audio.success();
    PM.addClue("Mirror room inscription: 12 · 07 — 'the day we were born'.");
    PM.say("sari", "The beam lands on the portrait — and words glow beneath it: '12 · 07, the day we were born.' Something clicked open below!");
  } else if (!aligned) {
    PM.say("sari", "The beam scatters into the dark. Angles: " + G.mirrors.map(function (a) { return a + 1; }).join(", ") + ". Keep tilting.");
  }
};

// Using an inventory item on a hotspot, with story-specific outcomes.
PM.useItemOnHotspot = function (item, h) {
  var G = PM.G;
  G.selectedItem = null;
  var key = item + ":" + h.id;
  var handled = true;
  if (key === "chili:lastri") PM.ACTIONS.talkLastri();
  else if (key === "coin:rudi") PM.startDialogue("rudi_coin");
  else if (key === "coin:karim" || key === "coin:gondola") PM.ACTIONS.rideWheel();
  else if (key === "grapple:crate") PM.ACTIONS.fishCrate();
  else if (key === "brasskey:trunk") PM.ACTIONS.openTrunk();
  else if (key === "magnifier:case") PM.ACTIONS.examineCase();
  else if (key === "dart:balloonwall") PM.ACTIONS.playDarts();
  else if (key === "crackers:bramantyo") {
    PM.say("sari", "Not yet. Firecrackers are a finale argument, and I want the crowd listening first.");
  } else if (key === "thread:scarfspot" || key === "scarf:case") {
    PM.say("sari", "Same red silk. The thread, the scarf, the cape — one costume, one thief.");
  } else if (item === "notebook") {
    G.showJournal = true; PM.Audio.page();
  } else handled = false;
  if (!handled) {
    var refusals = [
      "That won't help here, detective brain. Think like a magician: what's the trick?",
      "No. The " + PM.ITEMS[item].name.toLowerCase() + " has done nothing to deserve this.",
      "I try it. The market remains unimpressed. Another way, Sari."
    ];
    PM.say("sari", refusals[(Math.random() * refusals.length) | 0]);
    PM.Audio.error();
  }
};

// Clicking an inventory slot: select, combine, or examine (right click).
PM.clickInventory = function (itemId, button) {
  var G = PM.G;
  PM.Audio.init();
  if (button === 2) {
    G.examined++;
    PM.say("sari", PM.ITEMS[itemId].look);
    return;
  }
  if (G.selectedItem && G.selectedItem !== itemId) {
    var first = G.selectedItem;
    G.selectedItem = null;
    PM.combineItems(first, itemId);
    return;
  }
  G.selectedItem = G.selectedItem === itemId ? null : itemId;
  PM.Audio.click();
  if (itemId === "notebook" && G.selectedItem) {
    G.selectedItem = null;
    G.showJournal = true;
    PM.Audio.page();
  }
};
PM.combineItems = function (a, b) {
  for (var i = 0; i < PM.COMBOS.length; i++) {
    var combo = PM.COMBOS[i];
    if ((combo.a === a && combo.b === b) || (combo.a === b && combo.b === a)) {
      if (combo.gives) {
        PM.removeItem(combo.a); PM.removeItem(combo.b);
        PM.giveItem(combo.gives);
        if (combo.gives === "torch") { PM.setFlag("gotTorch"); }
        PM.Audio.success();
      }
      PM.say("sari", combo.line);
      PM.refreshQuest();
      return;
    }
  }
  PM.say("sari", "Those two refuse to cooperate. Like most witnesses.");
  PM.Audio.error();
};

// ---- Minigames ----------------------------------------------------------------
// Balloon darts: a marker sweeps the balloon wall; click to throw. Pop three
// balloons to win the flashlight. Misses cost a throw, never the game.
PM.throwDart = function () {
  var G = PM.G, dart = G.dart;
  if (!dart) return;
  dart.throws++;
  var cols = 8, rows = 4, wallX = 478, wallY = 318;
  var hit = -1;
  for (var idx = 0; idx < cols * rows; idx++) {
    if (idx < G.balloonsPopped) continue;
    var px = wallX + (idx % cols) * 41 + 20;
    if (Math.abs(px - dart.markerX) < 19) { hit = idx; break; }
  }
  if (hit >= 0) {
    // Pop the lowest unpopped balloon in that column for a satisfying cascade.
    var col = hit % cols;
    for (var r = rows - 1; r >= 0; r--) {
      if (r * cols + col >= G.balloonsPopped) { hit = r * cols + col; break; }
    }
    G.balloonsPopped = Math.max(G.balloonsPopped, hit + 1);
    dart.pops++;
    PM.Audio.pop();
    if (dart.pops >= 3) {
      G.dart = null;
      G.flags.gotFlashlight = true;
      PM.giveItem("flashlight");
      PM.say("rudi", "Three pops! The flashlight is yours, detective. Mind you — it has no batteries. Prizes are prizes.");
      PM.refreshQuest();
      return;
    }
    PM.toast("Pop! " + dart.pops + " of 3");
  } else {
    PM.Audio.error();
    PM.toast("Thud. The wall wins that one.");
  }
  if (dart.throws >= 6 && dart.pops < 3) {
    G.dart = null;
    PM.say("rudi", "Out of throws! Take a breath, watch the marker, and step up again. The balloons believe in you.");
  }
};
// Brake lever: the wheel spins; stop it with a gondola beside the scarf.
PM.stopBrake = function () {
  var G = PM.G;
  if (!G.brake) return;
  var gondolas = 12;
  var phase = ((G.wheelAngle % (Math.PI * 2 / gondolas)) + Math.PI * 2 / gondolas) % (Math.PI * 2 / gondolas);
  var near = Math.min(phase, Math.PI * 2 / gondolas - phase);
  if (near < 0.16) {
    G.brake = null;
    G.wheelStopped = true;
    G.flags.scarfTaken = true;
    PM.giveItem("scarf");
    PM.addClue("Red silk scarf rescued from the bianglala — matches the case thread.");
    PM.Audio.success();
    PM.startDialogue("karim_scarf");
    PM.refreshQuest();
  } else {
    PM.Audio.error();
    PM.toast("Too soon — the gondola swings past the scarf. Again!");
  }
};
// Padlock: four wheels, the market's birthday opens it.
PM.padlockClick = function (x, y) {
  var G = PM.G, lock = G.padlock;
  if (!lock) return;
  var box = PM.padlockBox();
  for (var i = 0; i < 4; i++) {
    var wx = box.x + 58 + i * 76;
    if (x > wx - 30 && x < wx + 30) {
      if (y > box.y + 58 && y < box.y + 108) {
        lock.digits[i] = (lock.digits[i] + 1) % 10; PM.Audio.click(); return;
      }
      if (y > box.y + 168 && y < box.y + 218) {
        lock.digits[i] = (lock.digits[i] + 9) % 10; PM.Audio.click(); return;
      }
    }
  }
  if (x > box.x + 108 && x < box.x + 292 && y > box.y + 238 && y < box.y + 292) {
    if (lock.digits.join("") === "1207") {
      G.padlock = null;
      G.flags.caravanOpen = true;
      PM.Audio.success();
      PM.say("sari", "1-2-0-7. The market's birthday. The padlock opens like it was waiting for an excuse.");
      PM.refreshQuest();
    } else {
      PM.Audio.error();
      PM.toast("Click. Nothing. Wrong date, detective.");
    }
  }
  if (x > box.x + box.w - 52 && x < box.x + box.w - 8 && y > box.y + 8 && y < box.y + 52) {
    G.padlock = null;
  }
};
PM.padlockBox = function () { return { x: 440, y: 150, w: 400, h: 330 }; };
// Wayang: click two puppets to swap them into story order.
PM.wayangClick = function (x, y) {
  var G = PM.G;
  if (G.scene !== "backstage" || G.flags.wayangSolved) return false;
  for (var slot = 0; slot < 4; slot++) {
    var px = 566 + slot * 42;
    if (Math.abs(x - px) < 24 && y > 330 && y < 486) {
      if (G.wayangPick === null) {
        G.wayangPick = slot;
        PM.Audio.click();
      } else if (G.wayangPick === slot) {
        G.wayangPick = null;
      } else {
        var tmp = G.wayangOrder[G.wayangPick];
        G.wayangOrder[G.wayangPick] = G.wayangOrder[slot];
        G.wayangOrder[slot] = tmp;
        G.wayangPick = null;
        PM.Audio.page();
        if (G.wayangOrder.join(",") === "0,1,2,3") {
          G.flags.wayangSolved = true;
          PM.Audio.success();
          PM.addClue("Wayang order: king, hero, servant, ogre — the finale gong pattern.");
          PM.say("sari", "King, hero, servant, ogre — the story stands straight, and the prop box clicks open. Inside: the finale gong pattern, written in chalk.");
        }
      }
      return true;
    }
  }
  return false;
};
// Gongs: deep, bright, middle, deep — the wayang story in bronze.
PM.gongClick = function (x, y) {
  var G = PM.G;
  if (G.scene !== "stage") return false;
  var gongs = [[300, 392, 34], [368, 404, 26], [424, 412, 19]];
  for (var i = 0; i < 3; i++) {
    if (Math.hypot(x - gongs[i][0], y - gongs[i][1]) < gongs[i][2] + 8) {
      PM.Audio.gongHit([0, 4, 2][i]);
      G.gongSeq.push(i);
      var pattern = [0, 2, 1, 0];
      var ok = G.gongSeq.every(function (g, gi) { return g === pattern[gi]; });
      if (!ok) { G.gongSeq = []; PM.toast("The gongs grumble. King, hero, servant, ogre."); }
      else if (G.gongSeq.length === 4) {
        G.gongSeq = [];
        if (!G.flags.gongsPlayed) {
          G.flags.gongsPlayed = true;
          PM.Audio.fanfare();
          PM.say("sari", "Deep, bright, middle, deep — the crowd applauds the warm-up act. Bramantyo looks nervous. Good.");
        }
      }
      return true;
    }
  }
  return false;
};

// ---- Endings ------------------------------------------------------------------
PM.finishEnding = function (kind) {
  var G = PM.G;
  G.ending = kind;
  G.flags.endingSeen = true;
  PM.giveItem("keris");
  PM.refreshQuest();
  PM.Audio.fanfare();
  setTimeout(function () { PM.G.screen = "ending"; }, 1600);
};
PM.endingText = function () {
  if (PM.G.ending === "expose") {
    return [
      "ENDING A — THE EXPOSURE",
      "The evidence did the talking: red silk, a rescued scarf, an empty sheath.",
      "Bramantyo confessed before the whole market, returned the Keris Naga Api,",
      "and finished the show with card tricks and humility. Grandfather forgave him",
      "over satay at dawn, as the lanterns came down and the trucks rolled in.",
      "The keris is home. The market moves on. Case closed, detective."
    ];
  }
  return [
    "ENDING B — THE ENCORE",
    "Firecrackers cracked, the mirror shard flashed, and the keris 'reappeared'",
    "in grandfather's hands to the loudest gasp of the season.",
    "Bramantyo kept his secret and his dignity; Sari kept the keris, the truth,",
    "and a standing invitation to every finale on the circuit.",
    "Some tricks are lies. This one became a gift. Case closed, detective."
  ];
};

// ---- Save and load --------------------------------------------------------------
PM.saveGame = function () {
  var G = PM.G;
  try {
    localStorage.setItem("pasar-malam-save", JSON.stringify({
      scene: G.scene, sariX: G.sari.x, sariY: G.sari.y, flags: G.flags,
      inventory: G.inventory, questIndex: G.questIndex, chapter: G.chapter,
      journal: G.journal, clues: G.clues, mirrors: G.mirrors,
      wayangOrder: G.wayangOrder, balloonsPopped: G.balloonsPopped,
      hintsUsed: G.hintsUsed, examined: G.examined, ending: G.ending
    }));
    PM.toast("Saved. The market remembers.");
    PM.Audio.page();
  } catch (e) { PM.toast("Save failed — storage is full or blocked."); }
};
PM.loadGame = function () {
  try {
    var raw = localStorage.getItem("pasar-malam-save");
    if (!raw) { PM.toast("No saved game yet."); return false; }
    var data = JSON.parse(raw);
    PM.newGame();
    var G = PM.G;
    G.scene = data.scene; G.sari.x = data.sariX; G.sari.y = data.sariY;
    G.sari.tx = G.sari.x; G.sari.ty = G.sari.y;
    G.flags = data.flags; G.inventory = data.inventory;
    G.questIndex = data.questIndex; G.chapter = data.chapter;
    G.journal = data.journal; G.clues = data.clues;
    G.mirrors = data.mirrors; G.wayangOrder = data.wayangOrder;
    G.balloonsPopped = data.balloonsPopped;
    G.hintsUsed = data.hintsUsed; G.examined = data.examined;
    G.ending = data.ending;
    G.screen = "play";
    PM.toast("Loaded. Back to the market.");
    return true;
  } catch (e) { PM.toast("That save could not be read."); return false; }
};
PM.hasSave = function () {
  try { return !!localStorage.getItem("pasar-malam-save"); } catch (e) { return false; }
};

// ---- Per-frame update -------------------------------------------------------------
PM.update = function (dt) {
  var G = PM.G;
  G.time += dt;
  if (G.screen !== "play") return;
  PM.updateSari(dt);
  // Ambient motion: wheel and carousel always turn (unless braked).
  if (!G.wheelStopped || G.brake) G.wheelAngle += dt * (G.brake ? 0.55 : 0.07);
  G.carouselPhase += dt * 0.32;
  // Dart marker sweeps the balloon wall.
  if (G.dart) {
    G.dart.markerX += G.dart.dir * G.dart.speed * dt;
    if (G.dart.markerX > 806) { G.dart.markerX = 806; G.dart.dir = -1; }
    if (G.dart.markerX < 478) { G.dart.markerX = 478; G.dart.dir = 1; }
  }
  // Typewriter reveal for dialogue and subtitle lines.
  var line = PM.dialogueLine();
  if (line && !G.dialogue.choosing) {
    G.dialogue.chars = Math.min(line[1].length, G.dialogue.chars + dt * 55);
  }
  if (G.sayLine) {
    G.sayLine.chars = Math.min(G.sayLine.text.length, G.sayLine.chars + dt * 55);
    if (G.time - G.sayLine.shownAt > 3.2 + G.sayLine.text.length * 0.045) G.sayLine = null;
  }
  if (G.toast && G.time > G.toast.until) G.toast = null;
  if (G.chapterCard && G.time > G.chapterCard.until) G.chapterCard = null;
};
