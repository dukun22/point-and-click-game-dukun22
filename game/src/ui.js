// ui.js — everything the player reads and clicks: the chapter ribbon, smart
// cursor with verb labels, hotspot highlighting, the inventory strip, dialogue
// box with portraits and choices, journal, tiered hints, padlock overlay,
// title / how-to-play / credits / ending screens.
"use strict";
var PM = window.PM || (window.PM = {});
PM.buttons = [];

// Register a clickable button for this frame and paint it.
PM.button = function (c, x, y, w, h, label, action, opts) {
  opts = opts || {};
  PM.buttons.push({ x: x, y: y, w: w, h: h, action: action });
  var hover = PM.G.mouse.x >= x && PM.G.mouse.x <= x + w && PM.G.mouse.y >= y && PM.G.mouse.y <= y + h;
  var g = c.createLinearGradient(0, y, 0, y + h);
  if (opts.primary) { g.addColorStop(0, "#c22e3e"); g.addColorStop(1, "#7a1f2b"); }
  else { g.addColorStop(0, hover ? "#4a2a6e" : "#38204f"); g.addColorStop(1, hover ? "#38204f" : "#28163c"); }
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 10); c.fill();
  c.strokeStyle = hover ? PM.PAL.gold : "rgba(242,179,61,0.55)";
  c.lineWidth = hover ? 2.8 : 1.8;
  PM.rr(c, x, y, w, h, 10); c.stroke();
  c.fillStyle = PM.PAL.cream;
  c.font = "bold " + (opts.size || 17) + "px Georgia, 'Times New Roman', serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 3; c.shadowOffsetY = 2;
  c.fillText(label, x + w / 2, y + h / 2 + 1);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  return hover;
};
// A small round icon button in the top bar.
PM.iconButton = function (c, cx, cy, r, glyph, action, active) {
  PM.buttons.push({ x: cx - r, y: cy - r, w: r * 2, h: r * 2, action: action });
  var hover = Math.hypot(PM.G.mouse.x - cx, PM.G.mouse.y - cy) <= r;
  c.fillStyle = hover || active ? "#4a2a6e" : "rgba(40,22,60,0.88)";
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.fill();
  c.strokeStyle = hover ? PM.PAL.gold : "rgba(242,179,61,0.6)";
  c.lineWidth = hover ? 2.8 : 1.8;
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  c.fillStyle = PM.PAL.cream;
  c.font = "bold " + (r * 0.92) + "px Georgia, serif";
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(glyph, cx, cy + 1);
};
// Word-wrap text into lines that fit maxWidth; returns the line count.
PM.wrapText = function (c, text, x, y, maxWidth, lineHeight, maxLines) {
  var words = text.split(" "), line = "", lines = [];
  for (var i = 0; i < words.length; i++) {
    var test = line ? line + " " + words[i] : words[i];
    if (c.measureText(test).width > maxWidth && line) { lines.push(line); line = words[i]; }
    else line = test;
  }
  if (line) lines.push(line);
  if (maxLines) lines = lines.slice(0, maxLines);
  lines.forEach(function (l, li) { c.fillText(l, x, y + li * lineHeight); });
  return lines.length;
};

// The top ribbon: chapter title and current objective, plus icon buttons.
PM.drawTopBar = function (c, t) {
  var G = PM.G;
  var quest = PM.currentQuest();
  c.fillStyle = "rgba(22,12,38,0.82)";
  PM.rr(c, 14, 12, 620, 58, 12); c.fill();
  c.strokeStyle = "rgba(242,179,61,0.5)"; c.lineWidth = 1.8;
  PM.rr(c, 14, 12, 620, 58, 12); c.stroke();
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 19px Georgia, 'Times New Roman', serif";
  c.fillText(PM.CHAPTERS[G.chapter].title, 30, 38);
  c.fillStyle = PM.PAL.cream;
  c.font = "15.5px Verdana, Geneva, sans-serif";
  var objective = quest ? quest.title + " — " + PM.CHAPTERS[G.chapter].objective : "Case closed.";
  while (c.measureText(objective).width > 588 && objective.length > 10) objective = objective.slice(0, -2);
  c.fillText(objective, 30, 60);
  // Scene name, centre top.
  c.textAlign = "center";
  c.fillStyle = "rgba(255,243,214,0.92)";
  c.font = "italic bold 17px Georgia, serif";
  c.shadowColor = "rgba(0,0,0,0.7)"; c.shadowBlur = 4;
  c.fillText(PM.SCENES[G.scene].name, 880, 34);
  c.shadowBlur = 0;
  // Icon buttons: journal, hint, save, load, sound, menu.
  var bx = 1046;
  PM.iconButton(c, bx, 38, 21, "J", "journal", G.showJournal);
  PM.iconButton(c, bx + 50, 38, 21, "?", "hint", G.showHint);
  PM.iconButton(c, bx + 100, 38, 21, "S", "save", false);
  PM.iconButton(c, bx + 150, 38, 21, "L", "load", false);
  PM.iconButton(c, bx + 200, 38, 21, PM.Audio.muted ? "×" : "♪", "sound", PM.Audio.muted);
};

// Inventory slot geometry, shared by painting and clicking. Slots shrink
// gracefully as the satchel fills toward its eighteen-item maximum.
PM.inventorySlots = function () {
  var count = PM.G.inventory.length;
  var size = count <= 11 ? 74 : 50;
  var gap = count <= 11 ? 8 : 5;
  var x = count <= 11 ? 318 : 282;
  var y = count <= 11 ? 634 : 642;
  var slots = [];
  PM.G.inventory.forEach(function (item, i) {
    slots.push({ item: item, x: x + i * (size + gap), y: y, w: size, h: size });
  });
  return slots;
};
// The inventory strip: action sentence, item slots, selected-item glow.
PM.drawInventory = function (c, t) {
  var G = PM.G;
  PM.gradRect(c, 0, PM.SCENE_H, PM.W, PM.H - PM.SCENE_H, [[0, "#2c1847"], [1, "#180e2a"]]);
  c.fillStyle = PM.PAL.gold;
  c.fillRect(0, PM.SCENE_H, PM.W, 3);
  c.fillStyle = "rgba(242,179,61,0.35)";
  c.fillRect(0, PM.SCENE_H + 3, PM.W, 1.6);
  // Detective satchel emblem and the action sentence.
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 15px Georgia, serif";
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.fillText("SARI'S SATCHEL", 24, 626);
  var sentence = "Click to walk · right-click examines";
  if (G.selectedItem) sentence = "Use " + PM.ITEMS[G.selectedItem].name + " with…";
  else if (G.hover) sentence = PM.hotspotLabel(G.hover);
  c.fillStyle = PM.PAL.cream;
  c.font = "bold 19px Georgia, 'Times New Roman', serif";
  c.fillText(sentence, 24, 656);
  c.fillStyle = "rgba(255,243,214,0.66)";
  c.font = "14px Verdana, Geneva, sans-serif";
  c.fillText("J journal · H hint · F5 save · F9 load · M sound · Esc menu", 24, 684);
  // Item slots.
  PM.inventorySlots().forEach(function (slot) {
    var selected = G.selectedItem === slot.item;
    var hover = G.mouse.x >= slot.x && G.mouse.x <= slot.x + slot.w &&
                G.mouse.y >= slot.y && G.mouse.y <= slot.y + slot.h;
    var g = c.createLinearGradient(0, slot.y, 0, slot.y + slot.h);
    g.addColorStop(0, selected ? "#6e3f7d" : hover ? "#4a2a6e" : "#38204f");
    g.addColorStop(1, selected ? "#4a2478" : "#241638");
    c.fillStyle = g;
    PM.rr(c, slot.x, slot.y, slot.w, slot.h, 12); c.fill();
    c.strokeStyle = selected ? PM.PAL.gold : hover ? "rgba(255,217,138,0.9)" : "rgba(242,179,61,0.45)";
    c.lineWidth = selected ? 3.4 : 2;
    PM.rr(c, slot.x, slot.y, slot.w, slot.h, 12); c.stroke();
    if (selected) PM.glow(c, slot.x + slot.w / 2, slot.y + slot.h / 2, 52, "rgba(255,214,140,0.9)", 0.4);
    PM.drawItemIcon(c, slot.item, slot.x + slot.w / 2, slot.y + slot.h / 2 - 3, slot.w * 0.84, t);
    if (hover || selected) {
      c.fillStyle = PM.PAL.cream;
      c.font = "bold 13.5px Verdana, Geneva, sans-serif";
      c.textAlign = "center";
      var name = PM.ITEMS[slot.item].name;
      var tw = c.measureText(name).width + 18;
      c.fillStyle = "rgba(22,12,38,0.92)";
      PM.rr(c, slot.x + slot.w / 2 - tw / 2, slot.y - 34, tw, 26, 8); c.fill();
      c.strokeStyle = "rgba(242,179,61,0.6)"; c.lineWidth = 1.6;
      PM.rr(c, slot.x + slot.w / 2 - tw / 2, slot.y - 34, tw, 26, 8); c.stroke();
      c.fillStyle = PM.PAL.cream;
      c.fillText(name, slot.x + slot.w / 2, slot.y - 16);
      c.textAlign = "left";
    }
  });
  // Empty-slot ghosts so the strip reads as a satchel with room to grow.
  var used = PM.G.inventory.length;
  if (used <= 11) {
    for (var i = used; i < Math.min(used + 3, 11); i++) {
      var gx = 318 + i * 82;
      c.strokeStyle = "rgba(242,179,61,0.18)"; c.lineWidth = 1.8;
      PM.rr(c, gx, 634, 74, 74, 12); c.stroke();
    }
  }
};

// Hotspot highlighting: gold outline and name label for every usable thing.
PM.drawHotspotHighlights = function (c, t) {
  var pulse = 0.72 + 0.28 * Math.sin(t * 5);
  PM.visibleHotspots().forEach(function (h) {
    var r = h.rect;
    c.strokeStyle = "rgba(255,217,138," + pulse + ")";
    c.lineWidth = 2.6;
    c.setLineDash([8, 6]);
    PM.rr(c, r[0], r[1], r[2], r[3], 10); c.stroke();
    c.setLineDash([]);
    c.fillStyle = "rgba(22,12,38,0.88)";
    c.font = "bold 14.5px Verdana, Geneva, sans-serif";
    var label = h.verb + " " + h.name;
    var tw = c.measureText(label).width + 20;
    var lx = PM.clamp(r[0] + r[2] / 2 - tw / 2, 6, PM.W - tw - 6);
    var ly = Math.max(76, r[1] - 34);
    PM.rr(c, lx, ly, tw, 27, 8); c.fill();
    c.strokeStyle = "rgba(242,179,61,0.75)"; c.lineWidth = 1.6;
    PM.rr(c, lx, ly, tw, 27, 8); c.stroke();
    c.fillStyle = PM.PAL.cream;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(label, lx + tw / 2, ly + 14);
    c.textAlign = "left"; c.textBaseline = "alphabetic";
  });
};
// Hover outline for the single hotspot under the cursor.
PM.drawHover = function (c, t) {
  var h = PM.G.hover;
  if (!h || PM.G.highlight) return;
  var r = h.rect;
  c.strokeStyle = "rgba(255,243,214,0.85)";
  c.lineWidth = 2.4;
  PM.rr(c, r[0], r[1], r[2], r[3], 10); c.stroke();
  PM.glow(c, r[0] + r[2] / 2, r[1] + r[3] / 2, Math.max(r[2], r[3]) * 0.62, "rgba(255,214,140,0.8)", 0.16);
};

// The smart cursor: a gold pointer with the verb label riding beside it.
PM.drawCursor = function (c, t) {
  var G = PM.G, m = G.mouse;
  if (G.shotMode && !G.showCursor) return;
  c.save();
  c.translate(m.x, m.y);
  PM.glow(c, 0, 0, 30, "rgba(255,214,140,0.9)", 0.35);
  c.fillStyle = PM.PAL.gold;
  c.strokeStyle = "#5e3a08"; c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(0, 0); c.lineTo(17, 17); c.lineTo(9.4, 18.6); c.lineTo(13.4, 27);
  c.lineTo(8.6, 29.4); c.lineTo(4.8, 21.4); c.lineTo(0, 26);
  c.closePath(); c.fill(); c.stroke();
  c.restore();
  // Verb label beside the cursor when hovering a hotspot or item.
  var label = null;
  if (G.screen === "play" && G.hover && m.y < PM.SCENE_H) label = PM.hotspotLabel(G.hover);
  if (label) {
    c.font = "bold 16.5px Verdana, Geneva, sans-serif";
    var tw = c.measureText(label).width + 22;
    var lx = PM.clamp(m.x + 22, 8, PM.W - tw - 8);
    var ly = PM.clamp(m.y - 40, 76, PM.SCENE_H - 40);
    c.fillStyle = "rgba(22,12,38,0.92)";
    PM.rr(c, lx, ly, tw, 32, 9); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 1.8;
    PM.rr(c, lx, ly, tw, 32, 9); c.stroke();
    c.fillStyle = PM.PAL.cream;
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText(label, lx + tw / 2, ly + 17);
    c.textAlign = "left"; c.textBaseline = "alphabetic";
  }
};

// Toast pill and chapter card.
PM.drawToast = function (c) {
  var G = PM.G;
  if (!G.toast) return;
  c.font = "bold 17px Georgia, serif";
  var tw = c.measureText(G.toast.text).width + 44;
  var x = (PM.W - tw) / 2, y = 84;
  c.fillStyle = "rgba(22,12,38,0.92)";
  PM.rr(c, x, y, tw, 40, 20); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2;
  PM.rr(c, x, y, tw, 40, 20); c.stroke();
  c.fillStyle = PM.PAL.goldSoft;
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(G.toast.text, PM.W / 2, y + 21);
  c.textAlign = "left"; c.textBaseline = "alphabetic";
};
PM.drawChapterCard = function (c, t) {
  var G = PM.G;
  if (!G.chapterCard) return;
  var remain = G.chapterCard.until - G.time;
  var alpha = PM.clamp(Math.min(remain, 3.2 - remain) / 0.5, 0, 1);
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = "rgba(14,7,26,0.55)";
  c.fillRect(0, 218, PM.W, 150);
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(240, 244); c.lineTo(1040, 244); c.stroke();
  c.beginPath(); c.moveTo(240, 342); c.lineTo(1040, 342); c.stroke();
  c.textAlign = "center";
  c.fillStyle = PM.PAL.cream;
  c.font = "bold 44px Georgia, 'Times New Roman', serif";
  c.shadowColor = "rgba(0,0,0,0.8)"; c.shadowBlur = 8;
  c.fillText(PM.CHAPTERS[G.chapterCard.chapter].title, PM.W / 2, 302);
  c.font = "italic 20px Georgia, serif";
  c.fillStyle = PM.PAL.goldSoft;
  c.fillText(PM.CHAPTERS[G.chapterCard.chapter].objective, PM.W / 2, 332);
  c.restore();
};

// The dialogue box: portrait, name plate, typewriter text, branching choices.
// Anchored to the lower right so Sari and the scene stay visible on the left.
PM.drawDialogue = function (c, t) {
  var G = PM.G, d = G.dialogue;
  if (!d) return;
  var boxX = 330, boxY = 416, boxW = 950, boxH = PM.SCENE_H - boxY;
  var line = PM.dialogueLine();
  var who = d.choosing ? "sari" : (line ? line[0] : "sari");
  // Panel with a gold rule.
  var g = c.createLinearGradient(0, boxY, 0, PM.SCENE_H);
  g.addColorStop(0, "rgba(34,20,56,0.96)");
  g.addColorStop(1, "rgba(20,11,36,0.97)");
  c.fillStyle = g;
  PM.rr(c, boxX, boxY, boxW, boxH + 8, 16); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, boxX, boxY, boxW, boxH + 8, 16); c.stroke();
  // Portrait of whoever is speaking.
  PM.drawPortrait(c, who, boxX + 18, boxY + 16, 122, boxH - 32, t, !d.choosing);
  // Name plate.
  var textX = boxX + 162;
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 21px Georgia, 'Times New Roman', serif";
  c.textAlign = "left"; c.textBaseline = "alphabetic";
  c.fillText(d.choosing ? "Sari — choose:" : PM.PEOPLE[who].name, textX, boxY + 42);
  c.strokeStyle = "rgba(242,179,61,0.5)"; c.lineWidth = 1.6;
  c.beginPath(); c.moveTo(textX, boxY + 52); c.lineTo(boxX + boxW - 24, boxY + 52); c.stroke();
  if (d.choosing) {
    var choices = PM.visibleChoices(d);
    choices.forEach(function (choice, i) {
      var cy = boxY + 66 + i * 34;
      PM.buttons.push({ x: textX, y: cy - 4, w: 760, h: 32, action: "choice:" + i });
      var hover = G.mouse.x >= textX && G.mouse.x <= textX + 760 && G.mouse.y >= cy - 4 && G.mouse.y <= cy + 28;
      if (hover) {
        c.fillStyle = "rgba(242,179,61,0.18)";
        PM.rr(c, textX - 6, cy - 4, 772, 32, 8); c.fill();
      }
      c.fillStyle = hover ? PM.PAL.goldSoft : PM.PAL.cream;
      c.font = "bold 19px Georgia, serif";
      c.fillText((i + 1) + ".  " + choice.text, textX + 12, cy + 19);
    });
  } else if (line) {
    var shown = line[1].slice(0, Math.floor(d.chars));
    c.fillStyle = "#fff8e8";
    c.font = "21.5px Georgia, 'Times New Roman', serif";
    PM.wrapText(c, shown, textX, boxY + 88, 756, 30, 3);
    // Continue indicator, bobbing.
    if (d.chars >= line[1].length) {
      var bob = Math.sin(t * 5) * 3;
      var ix = boxX + boxW - 44;
      c.fillStyle = PM.PAL.gold;
      c.beginPath();
      c.moveTo(ix, boxY + boxH - 30 + bob);
      c.lineTo(ix + 20, boxY + boxH - 30 + bob);
      c.lineTo(ix + 10, boxY + boxH - 16 + bob);
      c.closePath(); c.fill();
      c.font = "13px Verdana, Geneva, sans-serif";
      c.textAlign = "right";
      c.fillStyle = "rgba(255,243,214,0.6)";
      c.fillText("click to continue", ix - 10, boxY + boxH - 18);
      c.textAlign = "left";
    }
  }
};
// A single subtitle line for look text and remarks, with a small portrait,
// anchored lower-right like the dialogue box.
PM.drawSayLine = function (c, t) {
  var G = PM.G, say = G.sayLine;
  if (!say || G.dialogue) return;
  var boxX = 330, boxY = 482, boxW = 950, boxH = PM.SCENE_H - boxY;
  var g = c.createLinearGradient(0, boxY, 0, PM.SCENE_H);
  g.addColorStop(0, "rgba(34,20,56,0.94)");
  g.addColorStop(1, "rgba(20,11,36,0.96)");
  c.fillStyle = g;
  PM.rr(c, boxX, boxY, boxW, boxH + 8, 16); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, boxX, boxY, boxW, boxH + 8, 16); c.stroke();
  PM.drawPortrait(c, say.who, boxX + 16, boxY + 10, 84, boxH - 20, t, true);
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 18px Georgia, serif";
  c.textAlign = "left";
  c.fillText(PM.PEOPLE[say.who].name, boxX + 120, boxY + 32);
  c.fillStyle = "#fff8e8";
  c.font = "20px Georgia, 'Times New Roman', serif";
  PM.wrapText(c, say.text.slice(0, Math.floor(say.chars)), boxX + 120, boxY + 62, 800, 27, 2);
};

// The detective notebook: objective, quest checklist, clues, journal entries.
PM.drawJournal = function (c, t) {
  var G = PM.G;
  c.fillStyle = "rgba(12,6,22,0.72)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 190, y = 56, w = 900, h = 608;
  // Notebook cover and pages.
  c.fillStyle = "#7a1f2b";
  PM.rr(c, x - 12, y - 12, w + 24, h + 24, 18); c.fill();
  PM.gradRect(c, x, y, w, h, [[0, "#fdf6e0"], [1, "#f0deb4"]]);
  c.strokeStyle = "rgba(160,130,90,0.5)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x + w / 2, y + 10); c.lineTo(x + w / 2, y + h - 10); c.stroke();
  // Spiral rings.
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
  for (var ring = 0; ring < 9; ring++) {
    c.beginPath(); c.arc(x + w / 2, y + 44 + ring * 64, 10, 0, Math.PI * 2); c.stroke();
  }
  c.fillStyle = "#5e2a3a";
  c.font = "bold 27px Georgia, 'Times New Roman', serif";
  c.textAlign = "left";
  c.fillText("Detective Notebook", x + 36, y + 50);
  c.font = "italic 16.5px Georgia, serif";
  c.fillStyle = "#8a5a6a";
  c.fillText(PM.CHAPTERS[G.chapter].title, x + 36, y + 78);
  // Quest checklist, left page.
  c.fillStyle = "#3a2a4a";
  c.font = "bold 17px Georgia, serif";
  c.fillText("THE CASE", x + 36, y + 116);
  PM.QUESTS.forEach(function (quest, i) {
    var qy = y + 146 + i * 30;
    var done = i < G.questIndex, current = i === G.questIndex;
    c.fillStyle = done ? "#7a9a6a" : current ? "#b01e2e" : "#9a8a7a";
    c.font = "bold 16px Georgia, serif";
    c.fillText(done ? "✓" : current ? "➤" : "·", x + 40, qy);
    c.fillStyle = done ? "#8a9a7a" : current ? "#3a2a4a" : "#7a6a5e";
    c.font = (current ? "bold " : "") + "16.5px Georgia, serif";
    c.fillText(quest.title, x + 66, qy);
  });
  var quest = PM.currentQuest();
  if (quest) {
    c.fillStyle = "#5e2a3a";
    c.font = "italic 16px Georgia, serif";
    PM.wrapText(c, quest.text, x + 36, y + 146 + PM.QUESTS.length * 30 + 16, w / 2 - 66, 22, 4);
  }
  // Clues, right page.
  c.fillStyle = "#3a2a4a";
  c.font = "bold 17px Georgia, serif";
  c.fillText("CLUES", x + w / 2 + 36, y + 116);
  c.font = "15.5px Georgia, serif";
  var cy = y + 146;
  if (!G.clues.length) {
    c.fillStyle = "#8a7a6a";
    c.fillText("No clues yet. The case is young.", x + w / 2 + 36, cy);
  }
  G.clues.slice(-6).forEach(function (clue) {
    c.fillStyle = "#b01e2e";
    c.fillText("•", x + w / 2 + 36, cy);
    c.fillStyle = "#3a2a4a";
    cy += PM.wrapText(c, clue, x + w / 2 + 56, cy, w / 2 - 92, 21, 3) * 21 + 8;
  });
  PM.button(c, x + w - 196, y + h - 64, 160, 46, "Close (J)", "closeJournal", { primary: true });
};

// Tiered hints for the current quest: gentle, firmer, then the answer.
PM.drawHint = function (c, t) {
  var G = PM.G, quest = PM.currentQuest();
  c.fillStyle = "rgba(12,6,22,0.72)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 340, y = 170, w = 600, h = 330;
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#38204f"); g.addColorStop(1, "#221238");
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 18); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
  PM.rr(c, x, y, w, h, 18); c.stroke();
  PM.lantern(c, x + 64, y + 78, 24, PM.PAL.goldSoft, t, 2);
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 25px Georgia, serif";
  c.textAlign = "left";
  c.fillText("A lantern of advice", x + 116, y + 62);
  c.fillStyle = PM.PAL.cream;
  c.font = "italic 17px Georgia, serif";
  c.fillText(quest ? quest.title : "The case is closed.", x + 116, y + 90);
  if (quest) {
    var tier = Math.min(G.hintTier || 0, 2);
    c.fillStyle = "#fff8e8";
    c.font = "20px Georgia, 'Times New Roman', serif";
    PM.wrapText(c, quest.hints[tier], x + 44, y + 156, w - 88, 29, 4);
    c.fillStyle = "rgba(255,243,214,0.6)";
    c.font = "14px Verdana, Geneva, sans-serif";
    c.fillText("Hint " + (tier + 1) + " of 3 · hints used this case: " + G.hintsUsed, x + 44, y + h - 86);
    if (tier < 2) {
      PM.button(c, x + 44, y + h - 68, 220, 46, "Tell me more", "moreHint");
    }
  }
  PM.button(c, x + w - 204, y + h - 68, 160, 46, "Close (H)", "closeHint", { primary: true });
};

// The four-wheel padlock overlay.
PM.drawPadlock = function (c, t) {
  var G = PM.G;
  if (!G.padlock) return;
  c.fillStyle = "rgba(12,6,22,0.66)";
  c.fillRect(0, 0, PM.W, PM.H);
  var box = PM.padlockBox();
  var g = c.createLinearGradient(0, box.y, 0, box.y + box.h);
  g.addColorStop(0, "#4a2a6e"); g.addColorStop(1, "#28163c");
  c.fillStyle = g;
  PM.rr(c, box.x, box.y, box.w, box.h, 20); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, box.x, box.y, box.w, box.h, 20); c.stroke();
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 24px Georgia, serif";
  c.textAlign = "center";
  c.fillText("Bramantyo's padlock", box.x + box.w / 2, box.y + 44);
  c.fillStyle = "rgba(255,243,214,0.75)";
  c.font = "italic 15.5px Georgia, serif";
  c.fillText("Four wheels. A date the market remembers.", box.x + box.w / 2, box.y + 70);
  // Shackle.
  c.strokeStyle = "#c9c9d4"; c.lineWidth = 13;
  c.beginPath(); c.arc(box.x + box.w / 2, box.y + 96, 58, Math.PI, 0); c.stroke();
  // Number wheels with up/down chevrons.
  G.padlock.digits.forEach(function (digit, i) {
    var wx = box.x + 58 + i * 76;
    c.fillStyle = "#180e2a";
    PM.rr(c, wx - 30, box.y + 108, 60, 60, 10); c.fill();
    c.strokeStyle = "rgba(242,179,61,0.65)"; c.lineWidth = 2.2;
    PM.rr(c, wx - 30, box.y + 108, 60, 60, 10); c.stroke();
    c.fillStyle = PM.PAL.cream;
    c.font = "bold 42px Georgia, serif";
    c.textBaseline = "middle";
    c.fillText(String(digit), wx, box.y + 140);
    c.textBaseline = "alphabetic";
    c.fillStyle = PM.PAL.gold;
    c.beginPath();
    c.moveTo(wx - 13, box.y + 100); c.lineTo(wx + 13, box.y + 100); c.lineTo(wx, box.y + 84);
    c.closePath(); c.fill();
    c.beginPath();
    c.moveTo(wx - 13, box.y + 176); c.lineTo(wx + 13, box.y + 176); c.lineTo(wx, box.y + 192);
    c.closePath(); c.fill();
    if (i < 3) {
      c.fillStyle = "rgba(255,243,214,0.6)";
      c.font = "bold 26px Georgia, serif";
      c.fillText("·", wx + 38, box.y + 148);
    }
  });
  PM.button(c, box.x + 108, box.y + 238, 184, 54, "Open", "padlockOpen", { primary: true, size: 21 });
  c.fillStyle = PM.PAL.cream;
  c.font = "bold 24px Georgia, serif";
  c.fillText("×", box.x + box.w - 30, box.y + 38);
  c.textAlign = "left";
};

// Minigame banners: dart marker, brake target, wayang pick.
PM.drawMinigames = function (c, t) {
  var G = PM.G;
  if (G.dart) {
    var mx = G.dart.markerX;
    PM.glow(c, mx, 404, 60, "rgba(255,214,140,0.9)", 0.4);
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
    c.setLineDash([10, 7]);
    c.beginPath(); c.moveTo(mx, 292); c.lineTo(mx, 516); c.stroke();
    c.setLineDash([]);
    PM.drawItemIcon(c, "dart", mx, 262, 58, t);
    PM.minigameBanner(c, "Pop 3 balloons!  Pops: " + G.dart.pops + " / 3 · Throws left: " + (6 - G.dart.throws) + " · click to throw");
  }
  if (G.brake) {
    PM.glow(c, 654, 362, 70, "rgba(232,69,44,0.95)", 0.45 + 0.25 * Math.sin(t * 6));
    c.strokeStyle = PM.PAL.lanternRed; c.lineWidth = 3.4;
    c.beginPath(); c.arc(654, 362, 46 + Math.sin(t * 6) * 5, 0, Math.PI * 2); c.stroke();
    PM.minigameBanner(c, "Stop the wheel with a gondola beside the red scarf — click to brake!");
  }
  if (G.scene === "backstage" && G.wayangPick !== null && !G.flags.wayangSolved) {
    var px = 566 + G.wayangPick * 42;
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
    PM.rr(c, px - 24, 338, 48, 142, 10); c.stroke();
    PM.minigameBanner(c, "Now click the puppet to swap with — king, hero, servant, ogre.");
  }
};
PM.minigameBanner = function (c, text) {
  c.font = "bold 19px Georgia, serif";
  var tw = c.measureText(text).width + 48;
  var x = (PM.W - tw) / 2;
  c.fillStyle = "rgba(22,12,38,0.92)";
  PM.rr(c, x, PM.SCENE_H - 58, tw, 44, 22); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.2;
  PM.rr(c, x, PM.SCENE_H - 58, tw, 44, 22); c.stroke();
  c.fillStyle = PM.PAL.cream;
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(text, PM.W / 2, PM.SCENE_H - 35);
  c.textAlign = "left"; c.textBaseline = "alphabetic";
};

// Pause menu overlay.
PM.drawMenu = function (c, t) {
  if (!PM.G.menuOpen) return;
  c.fillStyle = "rgba(12,6,22,0.72)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 440, y = 150, w = 400, h = 430;
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#38204f"); g.addColorStop(1, "#221238");
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 20); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
  PM.rr(c, x, y, w, h, 20); c.stroke();
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 30px Georgia, serif";
  c.textAlign = "center";
  c.fillText("Pasar Malam", x + w / 2, y + 58);
  c.font = "italic 16px Georgia, serif";
  c.fillStyle = "rgba(255,243,214,0.75)";
  c.fillText("the market waits for you", x + w / 2, y + 86);
  var items = [
    ["Resume", "resume"], ["Save game", "save"], ["Load game", "load"],
    ["How to play", "howto"], ["Sound: " + (PM.Audio.muted ? "off" : "on"), "sound"],
    ["Title screen", "title"]
  ];
  items.forEach(function (item, i) {
    PM.button(c, x + 70, y + 116 + i * 52, w - 140, 44, item[0], item[1], { size: 18 });
  });
  c.textAlign = "left";
};

// Title screen: the gate at dusk, Sari front and centre, menu below.
PM.drawTitle = function (c, t) {
  PM.gradRect(c, 0, 0, PM.W, PM.H, [[0, "#241243"], [0.82, "#2c1847"], [1, "#160d24"]]);
  PM.paintScene(c, "gate", t, PM.G);
  PM.stringLights(c, 60, 636, 640, 612, 34, 13, t, 91);
  PM.stringLights(c, 640, 612, 1220, 640, 34, 13, t, 97);
  PM.drawPerson(c, "sari", 296, 574, 1.28, t, { facing: 1 });
  PM.drawPerson(c, "wiryo", 1146, 572, 1.08, t, { facing: -1 });
  // Title block with a soft dark halo for legibility.
  var g = c.createRadialGradient(640, 215, 60, 640, 215, 520);
  g.addColorStop(0, "rgba(16,8,30,0.72)");
  g.addColorStop(1, "rgba(16,8,30,0)");
  c.fillStyle = g;
  c.fillRect(120, 40, 1040, 360);
  c.textAlign = "center";
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 26px Georgia, serif";
  c.shadowColor = "rgba(0,0,0,0.8)"; c.shadowBlur = 6;
  c.fillText("✦  A POINT-AND-CLICK MYSTERY  ✦", 640, 128);
  c.fillStyle = PM.PAL.cream;
  c.font = "bold 92px Georgia, 'Times New Roman', serif";
  c.shadowBlur = 14; c.shadowOffsetY = 5;
  c.fillText("Misteri Pasar Malam", 640, 218);
  c.font = "italic bold 30px Georgia, serif";
  c.fillStyle = PM.PAL.goldSoft;
  c.fillText("Night Market Mystery — find the stolen keris before dawn", 640, 268);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  c.font = "17.5px Verdana, Geneva, sans-serif";
  c.fillStyle = "rgba(255,243,214,0.92)";
  c.fillText("13 painted scenes · 104 hotspots · 23 items · 31 dialogues · 8 puzzles · 2 endings", 640, 308);
  var bx = 490, by = 356, bw = 300, bh = 54;
  PM.button(c, bx, by, bw, bh, "▶  New Game", "newGame", { primary: true, size: 23 });
  if (PM.hasSave()) PM.button(c, bx, by + 68, bw, bh, "Continue", "continue", { size: 21 });
  PM.button(c, bx, by + (PM.hasSave() ? 136 : 68), bw, bh, "How to Play", "howto", { size: 21 });
  PM.button(c, bx, by + (PM.hasSave() ? 204 : 136), bw, bh, "Credits", "credits", { size: 21 });
  c.textAlign = "left";
};
// How-to-play panel over the gate scene.
PM.drawHowTo = function (c, t) {
  PM.paintScene(c, "gate", t, PM.G);
  c.fillStyle = "rgba(12,6,22,0.74)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 290, y = 64, w = 700, h = 592;
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#38204f"); g.addColorStop(1, "#221238");
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 20); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
  PM.rr(c, x, y, w, h, 20); c.stroke();
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 32px Georgia, serif";
  c.textAlign = "center";
  c.fillText("How to Play", x + w / 2, y + 56);
  c.textAlign = "left";
  c.fillStyle = "#fff8e8";
  c.font = "19px Georgia, 'Times New Roman', serif";
  var lines = [
    "You are Sari, a young detective. Grandfather's heirloom keris was",
    "stolen at dusk; the pasar malam packs up at dawn. One night,",
    "thirteen scenes, one thief in a magician's cape.",
    "",
    "🖱  Left-click — walk, talk, use. The cursor names what a click does.",
    "🖱  Right-click — examine anything, including inventory items.",
    "🎒  Click an item, then a hotspot to use it — or another item to combine.",
    "␣  Hold SPACE — highlight every hotspot with its label.",
    "📓  J — detective notebook: quests, clues and objectives.",
    "💡  H — tiered hints, from a nudge to the answer.",
    "💾  F5 / F9 — save and load.  M — sound.  Esc — menu.",
    "💬  Click to advance dialogue; number keys pick choices.",
    "",
    "Question everyone. Examine everything. The red thread knows."
  ];
  lines.forEach(function (line, i) {
    c.fillText(line, x + 52, y + 112 + i * 31);
  });
  PM.button(c, x + w / 2 - 110, y + h - 72, 220, 50, "Back", "back", { primary: true, size: 20 });
};
// Credits panel.
PM.drawCredits = function (c, t) {
  PM.paintScene(c, "stage", t, PM.G);
  c.fillStyle = "rgba(12,6,22,0.74)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 340, y = 84, w = 600, h = 552;
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "#38204f"); g.addColorStop(1, "#221238");
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 20); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
  PM.rr(c, x, y, w, h, 20); c.stroke();
  c.textAlign = "center";
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 32px Georgia, serif";
  c.fillText("Credits", x + w / 2, y + 58);
  c.fillStyle = "#fff8e8";
  c.font = "19.5px Georgia, 'Times New Roman', serif";
  var lines = [
    "Misteri Pasar Malam",
    "a point-and-click mystery in one night",
    "",
    "Story, art, code and music — painted and",
    "synthesised entirely in the browser.",
    "No image files. No audio files. Just canvas,",
    "WebAudio, and a travelling night market.",
    "",
    "Starring Sari, Mbah Wiryo, Pak Darto,",
    "Bu Lastri, Rudi, Joko, Sinta, Pak Karim,",
    "Mbak Wulan, Pak Burhan,",
    "and The Great Bramantyo.",
    "",
    "13 scenes · 104 hotspots · 23 items",
    "31 dialogues · 8 puzzles · 2 endings",
    "",
    "Terima kasih — thank you for playing."
  ];
  lines.forEach(function (line, i) {
    c.fillText(line, x + w / 2, y + 116 + i * 27);
  });
  PM.button(c, x + w / 2 - 110, y + h - 72, 220, 50, "Back", "back", { primary: true, size: 20 });
  c.textAlign = "left";
};
// Ending screen: epilogue over the stage, case statistics, play again.
PM.drawEnding = function (c, t) {
  var G = PM.G;
  PM.paintScene(c, "stage", t, G);
  PM.paintForeground(c, "stage", t);
  c.fillStyle = "rgba(12,6,22,0.62)";
  c.fillRect(0, 0, PM.W, PM.H);
  var x = 240, y = 52, w = 800, h = 448;
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, "rgba(56,32,79,0.97)"); g.addColorStop(1, "rgba(34,18,56,0.97)");
  c.fillStyle = g;
  PM.rr(c, x, y, w, h, 22); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, x, y, w, h, 22); c.stroke();
  PM.drawItemIcon(c, "keris", x + w / 2, y + 74, 104, t);
  c.textAlign = "center";
  var text = PM.endingText();
  c.fillStyle = PM.PAL.goldSoft;
  c.font = "bold 34px Georgia, 'Times New Roman', serif";
  c.fillText(text[0], x + w / 2, y + 162);
  c.fillStyle = "#fff8e8";
  c.font = "20px Georgia, 'Times New Roman', serif";
  for (var i = 1; i < text.length; i++) {
    c.fillText(text[i], x + w / 2, y + 162 + i * 33);
  }
  var minutes = Math.max(1, Math.round((Date.now() - G.startTime) / 60000));
  c.fillStyle = "rgba(255,243,214,0.8)";
  c.font = "16.5px Verdana, Geneva, sans-serif";
  c.fillText("Case time: " + minutes + " min · Hints used: " + G.hintsUsed +
             " · Things examined: " + G.examined + " · Clues found: " + G.clues.length,
             x + w / 2, y + h - 96);
  PM.drawPerson(c, "sari", 300, 606, 1.12, t, { facing: 1 });
  PM.drawPerson(c, "wiryo", 980, 606, 1.06, t, { facing: -1 });
  PM.button(c, x + w / 2 - 250, y + h - 72, 230, 50, "Play Again", "newGame", { primary: true, size: 20 });
  PM.button(c, x + w / 2 + 20, y + h - 72, 230, 50, "Title Screen", "title", { size: 20 });
  c.textAlign = "left";
};

// Flashlight beam in dark scenes, following Sari's facing.
PM.drawFlashlightBeam = function (c, t) {
  var G = PM.G;
  if (!PM.SCENES[G.scene].dark || !PM.hasItem("torch")) return;
  var s = G.sari, scale = PM.depthScale(s.y);
  var hx = s.x + s.facing * 24 * scale, hy = s.y - 78 * scale;
  var tx = hx + s.facing * 330, ty = hy + 66;
  c.save();
  c.globalCompositeOperation = "lighter";
  var g = c.createLinearGradient(hx, hy, tx, ty);
  g.addColorStop(0, "rgba(255,244,200,0.42)");
  g.addColorStop(1, "rgba(255,244,200,0)");
  c.fillStyle = g;
  c.beginPath();
  c.moveTo(hx, hy);
  c.lineTo(tx, ty - 92); c.lineTo(tx, ty + 92);
  c.closePath(); c.fill();
  PM.glow(c, tx, ty, 110, "rgba(255,240,200,0.9)", 0.30);
  c.restore();
};

// Master render: scene, people by depth, foreground, HUD, overlays, cursor.
PM.render = function (c, t) {
  var G = PM.G;
  PM.buttons = [];
  if (G.screen === "title") { PM.drawTitle(c, t); PM.drawCursor(c, t); return; }
  if (G.screen === "howto") { PM.drawHowTo(c, t); PM.drawCursor(c, t); return; }
  if (G.screen === "credits") { PM.drawCredits(c, t); PM.drawCursor(c, t); return; }
  if (G.screen === "ending") { PM.drawEnding(c, t); PM.drawCursor(c, t); return; }
  // The painted scene, with state for animated and puzzle elements.
  PM.paintScene(c, G.scene, t, {
    flags: G.flags, mirrors: G.mirrors, wayangOrder: G.wayangOrder,
    wheelAngle: G.wheelAngle, wheelStopped: G.wheelStopped,
    carouselPhase: G.carouselPhase, sariX: G.sari.x
  });
  // People sorted by depth so nearer figures overlap farther ones.
  var people = PM.SCENES[G.scene].npcs.map(function (npc) {
    return { id: npc.id, x: npc.x, y: npc.y, scale: npc.scale * PM.depthScale(npc.y) / 0.98, npc: true };
  });
  people.push({
    id: "sari", x: G.sari.x, y: G.sari.y,
    scale: PM.depthScale(G.sari.y), npc: false
  });
  people.sort(function (a, b) { return a.y - b.y; });
  var talkingId = null;
  var line = PM.dialogueLine();
  if (line && !G.dialogue.choosing) talkingId = line[0];
  if (G.sayLine) talkingId = G.sayLine.who;
  people.forEach(function (person) {
    var isSari = person.id === "sari";
    PM.drawPerson(c, person.id, person.x, person.y, person.scale, t, {
      walk: isSari && G.sari.moving ? G.sari.walkPhase : null,
      facing: isSari ? G.sari.facing : (person.x > G.sari.x ? -1 : 1),
      talking: talkingId === person.id
    });
  });
  PM.paintForeground(c, G.scene, t);
  PM.drawFlashlightBeam(c, t);
  if (G.highlight) PM.drawHotspotHighlights(c, t);
  else PM.drawHover(c, t);
  PM.drawMinigames(c, t);
  PM.drawTopBar(c, t);
  PM.drawInventory(c, t);
  PM.drawSayLine(c, t);
  PM.drawDialogue(c, t);
  PM.drawChapterCard(c, t);
  PM.drawToast(c);
  if (G.showJournal) PM.drawJournal(c, t);
  if (G.showHint) PM.drawHint(c, t);
  PM.drawPadlock(c, t);
  PM.drawMenu(c, t);
  PM.drawCursor(c, t);
};
