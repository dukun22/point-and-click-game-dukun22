// shots.js — screenshot staging behind ?shot=cover|booths|tent|stage.
// Each shot sets up a genuine mid-game state (scene, inventory, dialogue,
// minigame) and freezes the clock, so the frame is a real render of the game
// exactly as a player would see it. See shots.json for the shot list.
"use strict";
var PM = window.PM || (window.PM = {});

// Put Sari somewhere, facing a way, standing still.
function stageSari(x, y, facing) {
  var s = PM.G.sari;
  s.x = x; s.y = y; s.tx = x; s.ty = y;
  s.facing = facing; s.moving = false; s.pending = null;
}
// Open a dialogue tree at a given line with the typewriter already finished.
function stageDialogue(id, lineIndex, choosing) {
  PM.startDialogue(id);
  var d = PM.G.dialogue;
  d.index = lineIndex || 0;
  var line = PM.dialogueLine();
  d.chars = line ? line[1].length : 0;
  if (choosing) { d.index = d.lines.length; d.choosing = true; }
}

PM.stageShot = function (name) {
  PM.newGame();
  var G = PM.G;
  G.screen = "play";
  G.shotMode = true;
  G.showCursor = true;
  G.toast = null;
  G.chapterCard = null;
  if (name === "booths") {
    // Mid balloon-dart game: marker sweeping, one balloon already popped,
    // Rudi's dialogue on screen, coin and dart in the satchel.
    G.scene = "booths";
    G.chapter = 1; G.questIndex = 3;
    G.flags = { caseExamined: true, gotStub: true, gotCoin: true, gotDart: true };
    G.inventory = ["magnifier", "notebook", "stub", "thread", "coin", "dart"];
    G.balloonsPopped = 13;
    G.dart = { markerX: 642, dir: 1, speed: 520, throws: 1, pops: 1 };
    stageSari(222, 560, 1);
    G.mouse = { x: 642, y: 404 };
    G.hover = PM.hotspotAt(642, 404);
    G.toast = { text: "Pop! 1 of 3 — Rudi's flashlight is within reach", until: 9999 };
    return 14.2;
  }
  if (name === "tent") {
    // The deduction: Mbak Wulan's tent, three choices on screen.
    G.scene = "tentin";
    G.chapter = 2; G.questIndex = 6;
    G.flags = { caseExamined: true, gotStub: true, gotCoin: true, gotFlashlight: true,
                gotTorch: true, scarfTaken: true, rodeWheel: true };
    G.inventory = ["magnifier", "notebook", "thread", "scarf", "torch", "stub"];
    stageSari(212, 566, 1);
    G.mouse = { x: 640, y: 512 };
    stageDialogue("wulan_deduction", 0, true);
    return 22.6;
  }
  if (name === "stage") {
    // The grand finale confrontation under the spotlights.
    G.scene = "stage";
    G.chapter = 4; G.questIndex = 10;
    G.flags = { caseExamined: true, gotStub: true, gotCoin: true, gotFlashlight: true,
                gotTorch: true, scarfTaken: true, gotPass: true, compartmentLooted: true,
                caravanOpen: true, sheathTaken: true, gotCrackers: true, finaleStarted: true };
    G.inventory = ["magnifier", "notebook", "thread", "scarf", "sheath", "crackers", "pass"];
    stageSari(252, 556, 1);
    G.mouse = { x: 760, y: 392 };
    stageDialogue("bramantyo_finale", 1);
    return 31.4;
  }
  // Cover: the market gate at dusk — Sari in full view, Pak Darto mid-line,
  // every hotspot highlighted with its label, satchel stocked.
  G.scene = "gate";
  G.chapter = 0; G.questIndex = 1;
  G.flags = { caseExamined: true };
  G.inventory = ["magnifier", "notebook", "thread", "stub"];
  G.highlight = true;
  stageSari(215, 560, 1);
  G.mouse = { x: 1024, y: 410 };
  G.hover = PM.hotspotAt(1024, 410);
  stageDialogue("darto_thief", 1);
  return 8.4;
};
