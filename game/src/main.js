// main.js — boot, letterboxing, mouse and keyboard input, click routing
// (buttons, overlays, dialogue, minigames, inventory, hotspots, walking),
// and the render loop. Screenshot mode (?shot=cover|booths|tent|stage)
// freezes the clock on a staged frame; see shots.js and shots.json.
"use strict";
var PM = window.PM || (window.PM = {});

PM.boot = function () {
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  PM.canvas = canvas;
  PM.ctx = ctx;
  PM.newGame();

  // Screenshot staging: freeze time on a genuine mid-game frame.
  var params = new URLSearchParams(window.location.search);
  var shot = params.get("shot");
  PM.shotTime = null;
  if (shot) PM.shotTime = PM.stageShot(shot);

  PM.fitCanvas();
  window.addEventListener("resize", PM.fitCanvas);

  function toGameCoords(event) {
    var rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width * PM.W,
      y: (event.clientY - rect.top) / rect.height * PM.H
    };
  }
  canvas.addEventListener("mousemove", function (event) {
    var pos = toGameCoords(event);
    PM.G.mouse = pos;
    PM.updateHover();
  });
  canvas.addEventListener("mousedown", function (event) {
    event.preventDefault();
    var pos = toGameCoords(event);
    PM.G.mouse = pos;
    PM.handleClick(pos.x, pos.y, event.button);
  });
  canvas.addEventListener("contextmenu", function (event) { event.preventDefault(); });
  // Touch: tap acts as a left click, long-press as examine.
  canvas.addEventListener("touchstart", function (event) {
    event.preventDefault();
    var touch = event.changedTouches[0];
    var pos = toGameCoords(touch);
    PM.G.mouse = pos;
    PM.handleClick(pos.x, pos.y, 0);
  }, { passive: false });

  document.addEventListener("keydown", function (event) {
    PM.handleKey(event, true);
  });
  document.addEventListener("keyup", function (event) {
    PM.handleKey(event, false);
  });

  var last = performance.now();
  var ffTimer = 0;
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (PM.shotTime === null) {
      PM.update(dt);
      // Hold Ctrl to fast-forward dialogue.
      if (PM.ctrlHeld && PM.G.dialogue && !PM.G.dialogue.choosing) {
        ffTimer += dt;
        if (ffTimer > 0.14) { ffTimer = 0; PM.advanceDialogue(); }
      }
      PM.render(ctx, PM.G.time);
    } else {
      PM.render(ctx, PM.shotTime);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  PM.announce("Misteri Pasar Malam. Press New Game to begin the mystery.");
};

// Letterbox the 1280x720 canvas into the window, keeping the aspect ratio.
PM.fitCanvas = function () {
  var canvas = PM.canvas;
  var scale = Math.min(window.innerWidth / PM.W, window.innerHeight / PM.H);
  canvas.style.width = Math.floor(PM.W * scale) + "px";
  canvas.style.height = Math.floor(PM.H * scale) + "px";
};
// Screen-reader status line updates.
PM.announce = function (text) {
  var status = document.getElementById("status");
  if (status) status.textContent = text;
};
// Refresh which hotspot the smart cursor is over.
PM.updateHover = function () {
  var G = PM.G;
  if (G.screen !== "play" || G.dialogue || G.padlock || G.showJournal || G.showHint || G.menuOpen) {
    G.hover = null;
    return;
  }
  G.hover = G.mouse.y < PM.SCENE_H ? PM.hotspotAt(G.mouse.x, G.mouse.y) : null;
};

// Central click routing, in priority order.
PM.handleClick = function (x, y, button) {
  var G = PM.G;
  PM.Audio.init();
  // Registered buttons (menus, choices, overlays) win first.
  for (var i = PM.buttons.length - 1; i >= 0; i--) {
    var b = PM.buttons[i];
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      PM.buttonAction(b.action);
      PM.updateHover();
      return;
    }
  }
  if (G.screen !== "play") return;
  if (G.padlock) { PM.padlockClick(x, y); return; }
  if (G.showJournal || G.showHint || G.menuOpen) return;
  if (G.dialogue) {
    if (!G.dialogue.choosing) PM.advanceDialogue();
    return;
  }
  if (G.sayLine) { G.sayLine = null; return; }
  if (G.dart) { PM.throwDart(); return; }
  if (G.brake) { PM.stopBrake(); return; }
  // Inventory slots.
  var slots = PM.inventorySlots();
  for (var s = 0; s < slots.length; s++) {
    var slot = slots[s];
    if (x >= slot.x && x <= slot.x + slot.w && y >= slot.y && y <= slot.y + slot.h) {
      PM.clickInventory(slot.item, button);
      return;
    }
  }
  if (y >= PM.SCENE_H) return;
  if (button === 0 && PM.wayangClick(x, y)) return;
  if (button === 0 && PM.gongClick(x, y)) return;
  var hotspot = PM.hotspotAt(x, y);
  if (hotspot) {
    PM.activateHotspot(hotspot, button);
  } else if (button === 0) {
    G.selectedItem = null;
    PM.walkTo(x, Math.max(y, PM.SCENES[G.scene].walkTop));
  }
  PM.updateHover();
};

// What each registered button does.
PM.buttonAction = function (action) {
  var G = PM.G;
  PM.Audio.init();
  PM.Audio.click();
  if (action.indexOf("choice:") === 0) {
    var choices = PM.visibleChoices(G.dialogue);
    var choice = choices[parseInt(action.slice(7), 10)];
    if (choice) PM.pickChoice(choice);
    return;
  }
  switch (action) {
    case "newGame":
      PM.newGame();
      G = PM.G;
      G.screen = "play";
      PM.startDialogue("opening");
      PM.announce("Chapter 1. Examine the empty keris case.");
      break;
    case "continue":
      PM.loadGame();
      break;
    case "howto":
      G.returnScreen = G.screen;
      G.screen = "howto";
      G.menuOpen = false;
      break;
    case "credits":
      G.returnScreen = G.screen;
      G.screen = "credits";
      break;
    case "back":
      G.screen = G.returnScreen === "play" ? "play" : "title";
      break;
    case "title":
      PM.newGame();
      break;
    case "journal":
      G.showJournal = !G.showJournal;
      G.showHint = false;
      PM.Audio.page();
      break;
    case "closeJournal":
      G.showJournal = false;
      break;
    case "hint":
      G.showHint = !G.showHint;
      G.showJournal = false;
      if (G.showHint) { G.hintTier = 0; G.hintsUsed++; }
      break;
    case "closeHint":
      G.showHint = false;
      break;
    case "moreHint":
      G.hintTier = Math.min(2, (G.hintTier || 0) + 1);
      G.hintsUsed++;
      break;
    case "save":
      PM.saveGame();
      G.menuOpen = false;
      break;
    case "load":
      PM.loadGame();
      break;
    case "sound":
      PM.Audio.setMuted(!PM.Audio.muted);
      PM.toast(PM.Audio.muted ? "Sound off" : "Sound on");
      break;
    case "resume":
      G.menuOpen = false;
      break;
    case "padlockOpen":
      PM.padlockClick(640, PM.padlockBox().y + 265);
      break;
  }
};

// Keyboard: highlight, journal, hint, save/load, dialogue choices, menu.
PM.handleKey = function (event, down) {
  var G = PM.G;
  var key = event.key;
  if (key === "Control") { PM.ctrlHeld = down; return; }
  if (key === " " || key === "Tab") {
    event.preventDefault();
    if (G.screen === "play") G.highlight = down;
    return;
  }
  if (!down) return;
  if (key === "F5") { event.preventDefault(); if (G.screen === "play") PM.saveGame(); return; }
  if (key === "F9") { event.preventDefault(); PM.loadGame(); return; }
  if (G.screen !== "play") {
    if (key === "Enter" && G.screen === "title") PM.buttonAction("newGame");
    if (key === "Escape" && (G.screen === "howto" || G.screen === "credits")) PM.buttonAction("back");
    return;
  }
  PM.Audio.init();
  if (key === "Escape") {
    if (G.padlock) G.padlock = null;
    else if (G.showJournal) G.showJournal = false;
    else if (G.showHint) G.showHint = false;
    else if (G.selectedItem) G.selectedItem = null;
    else G.menuOpen = !G.menuOpen;
  } else if (key === "j" || key === "J") {
    PM.buttonAction("journal");
  } else if (key === "h" || key === "H") {
    PM.buttonAction("hint");
  } else if (key === "m" || key === "M") {
    PM.buttonAction("sound");
  } else if (key === "Enter" || key === ".") {
    if (G.dialogue && !G.dialogue.choosing) PM.advanceDialogue();
    else if (G.sayLine) G.sayLine = null;
  } else if (key >= "1" && key <= "4" && G.dialogue && G.dialogue.choosing) {
    PM.buttonAction("choice:" + (parseInt(key, 10) - 1));
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", PM.boot);
} else {
  PM.boot();
}
