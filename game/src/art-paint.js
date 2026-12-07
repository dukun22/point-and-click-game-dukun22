// art-paint.js — the painter's toolbox for Misteri Pasar Malam.
// Every scene in the game is painted in code on canvas: dusk skies, string lights,
// paper lanterns, market stalls, the bianglala ferris wheel, caravans and the finale
// stage. This file holds the shared brushes; scenes-paint.js composes them into the
// 13 locations, characters.js draws the people, items.js draws the inventory icons.
"use strict";
var PM = window.PM || (window.PM = {});

// Canvas geometry: the whole game is composed at 1280x720 and letterboxed by CSS.
// The painted scene occupies y 0..596; the inventory strip lives below it.
PM.W = 1280;
PM.H = 720;
PM.SCENE_H = 596;

// The pasar malam palette: dusk violet sky, warm lantern light, batik teal and gold.
PM.PAL = {
  skyTop: "#241243", skyMid: "#5b2358", skyLow: "#c94f4e", horizon: "#f08a4b",
  hillFar: "#3a1d52", hillNear: "#2a1540", roofDark: "#1d0f30",
  groundTop: "#4a2b4d", groundLow: "#241631", path: "#6b4152",
  wood: "#6e4526", woodDark: "#4c2d18", woodLight: "#96683c",
  cream: "#fff3d6", paper: "#f7e3b0", gold: "#f2b33d", goldSoft: "#ffd98a",
  lanternRed: "#e8452c", lanternPink: "#f2798f", teal: "#1f8a8a", tealDark: "#14605f",
  leaf: "#2e6b46", leafDark: "#1d4a30", ink: "#22122e", skin: "#c98a5e", skinLight: "#e0aa7c"
};

// Deterministic pseudo-random generator so painted detail (stars, bulbs, crowd)
// is identical on every frame and every screenshot.
PM.rng = function (seed) {
  var s = (seed * 2654435761) >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
};
PM.clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
PM.lerp = function (a, b, t) { return a + (b - a) * t; };
PM.ease = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };

// A vertical gradient fill over a rectangle, from a list of [stop, colour] pairs.
PM.gradRect = function (c, x, y, w, h, stops) {
  var g = c.createLinearGradient(0, y, 0, y + h);
  for (var i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
};

// A soft radial glow (lantern light, lamp pools, stage spots).
PM.glow = function (c, x, y, r, colour, alpha) {
  var g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, colour);
  g.addColorStop(1, "rgba(0,0,0,0)");
  c.save();
  c.globalAlpha = alpha;
  c.globalCompositeOperation = "lighter";
  c.fillStyle = g;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.restore();
};

// Rounded rectangle path (dialogue boxes, signs, buttons, inventory slots).
PM.rr = function (c, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
};

// The dusk sky every outdoor scene shares: violet to ember, stars, a crescent moon.
PM.paintSky = function (c, t, seed, top) {
  PM.gradRect(c, 0, 0, PM.W, PM.SCENE_H, [
    [0, PM.PAL.skyTop], [0.42, PM.PAL.skyMid], [0.72, PM.PAL.skyLow], [1, PM.PAL.horizon]
  ]);
  var rnd = PM.rng(seed || 7);
  for (var i = 0; i < 130; i++) {
    var sx = rnd() * PM.W, sy = rnd() * 300, tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.7 + i * 1.31));
    c.globalAlpha = (1 - sy / 340) * tw;
    c.fillStyle = "#ffeecf";
    var r = rnd() < 0.12 ? 2.1 : 1.2;
    c.beginPath(); c.arc(sx, sy, r, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  // Crescent moon with a halo, upper right.
  var mx = 1146, my = (top || 86);
  PM.glow(c, mx, my, 120, "rgba(255,238,200,0.55)", 0.5);
  c.fillStyle = "#fdf0cd";
  c.beginPath(); c.arc(mx, my, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.skyTop;
  c.globalAlpha = 0.92;
  c.beginPath(); c.arc(mx + 15, my - 8, 30, 0, Math.PI * 2); c.fill();
  c.globalAlpha = 1;
  // Thin dusk clouds drifting slowly.
  c.fillStyle = "rgba(58,26,84,0.55)";
  for (var k = 0; k < 5; k++) {
    var cx = ((k * 331 + t * (4 + k)) % 1500) - 110, cy = 52 + k * 44;
    PM.cloud(c, cx, cy, 150 + k * 26);
  }
};
PM.cloud = function (c, x, y, w) {
  c.beginPath();
  c.ellipse(x, y, w * 0.5, w * 0.11, 0, 0, Math.PI * 2);
  c.ellipse(x - w * 0.28, y + 6, w * 0.3, w * 0.08, 0, 0, Math.PI * 2);
  c.ellipse(x + w * 0.3, y + 5, w * 0.32, w * 0.085, 0, 0, Math.PI * 2);
  c.fill();
};

// Layered silhouette hills with palm and roof shapes on the horizon.
PM.paintHills = function (c, baseY, seed) {
  var rnd = PM.rng(seed || 21);
  c.fillStyle = PM.PAL.hillFar;
  c.beginPath(); c.moveTo(0, baseY);
  for (var x = 0; x <= PM.W; x += 80) c.lineTo(x, baseY - 46 - Math.sin(x * 0.004 + seed) * 34 - rnd() * 12);
  c.lineTo(PM.W, baseY); c.closePath(); c.fill();
  c.fillStyle = PM.PAL.hillNear;
  c.beginPath(); c.moveTo(0, baseY + 26);
  for (var x2 = 0; x2 <= PM.W; x2 += 64) c.lineTo(x2, baseY + 6 - Math.sin(x2 * 0.006 + seed * 2) * 22 - rnd() * 8);
  c.lineTo(PM.W, baseY + 26); c.closePath(); c.fill();
  // Palm silhouettes on the near ridge.
  for (var i = 0; i < 7; i++) {
    var px = 60 + i * 185 + rnd() * 70, py = baseY + 14 - rnd() * 16;
    PM.palm(c, px, py, 0.75 + rnd() * 0.5, PM.PAL.roofDark);
  }
};
PM.palm = function (c, x, y, s, colour) {
  c.strokeStyle = colour; c.fillStyle = colour; c.lineCap = "round";
  c.lineWidth = 5 * s;
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x + 8 * s, y - 52 * s, x + 20 * s, y - 92 * s); c.stroke();
  var tx = x + 20 * s, ty = y - 92 * s;
  c.lineWidth = 3.4 * s;
  for (var i = 0; i < 7; i++) {
    var a = Math.PI * (0.08 + i * 0.14);
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty - Math.sin(a) * 30 * s - 8 * s,
                       tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 16 * s + 20 * s);
    c.stroke();
  }
};

// The market ground: packed earth with a worn path, puddle sheen and light pools.
PM.paintGround = function (c, topY, pools, seed) {
  PM.gradRect(c, 0, topY, PM.W, PM.SCENE_H - topY, [
    [0, PM.PAL.groundTop], [0.35, "#3a2140"], [1, PM.PAL.groundLow]
  ]);
  // Worn central path, narrowing with perspective.
  c.fillStyle = "rgba(150,96,96,0.30)";
  c.beginPath();
  c.moveTo(430, topY); c.lineTo(850, topY); c.lineTo(1160, PM.SCENE_H); c.lineTo(120, PM.SCENE_H);
  c.closePath(); c.fill();
  // Speckled earth and scattered confetti from the fair.
  var rnd = PM.rng(seed || 33);
  var confetti = ["#e8452c", "#f2b33d", "#1f8a8a", "#f2798f", "#fff3d6"];
  for (var i = 0; i < 240; i++) {
    var gx = rnd() * PM.W, gy = topY + Math.pow(rnd(), 1.6) * (PM.SCENE_H - topY);
    c.globalAlpha = 0.10 + rnd() * 0.22;
    c.fillStyle = rnd() < 0.24 ? confetti[(rnd() * confetti.length) | 0] : "#12081e";
    c.fillRect(gx, gy, 2 + rnd() * 5, 1.6 + rnd() * 2.4);
  }
  c.globalAlpha = 1;
  // Warm pools of lantern light on the earth.
  if (pools) for (var p = 0; p < pools.length; p++) {
    var pool = pools[p];
    c.save();
    c.translate(pool[0], pool[1]); c.scale(1, 0.30);
    PM.glow(c, 0, 0, pool[2], "rgba(255,190,100,0.85)", pool[3] || 0.34);
    c.restore();
  }
};

// One swaying paper lantern with ribs, tassel and glow.
PM.lantern = function (c, x, y, r, colour, t, phase) {
  var sway = Math.sin(t * 1.15 + (phase || 0)) * 0.07;
  c.save();
  c.translate(x, y); c.rotate(sway);
  c.strokeStyle = "rgba(20,10,28,0.85)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(0, -r * 1.9); c.lineTo(0, -r * 0.92); c.stroke();
  PM.glow(c, 0, 0, r * 3.1, "rgba(255,176,92,0.9)", 0.42);
  var g = c.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.15, 0, 0, r * 1.05);
  g.addColorStop(0, "#fff6da"); g.addColorStop(0.45, colour); g.addColorStop(1, PM.shade(colour, -46));
  c.fillStyle = g;
  c.beginPath(); c.ellipse(0, 0, r * 0.86, r, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(90,26,20,0.35)"; c.lineWidth = 1.4;
  for (var i = -2; i <= 2; i++) {
    c.beginPath(); c.ellipse(0, 0, Math.abs(i) * r * 0.30 + 1, r * 0.99, 0, 0, Math.PI * 2); c.stroke();
  }
  c.fillStyle = PM.PAL.gold;
  c.fillRect(-r * 0.34, -r * 1.06, r * 0.68, r * 0.18);
  c.fillRect(-r * 0.34, r * 0.90, r * 0.68, r * 0.16);
  c.strokeStyle = PM.PAL.lanternRed; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(0, r * 1.06); c.lineTo(0, r * 1.5); c.stroke();
  c.fillStyle = PM.PAL.lanternRed;
  c.beginPath(); c.moveTo(-r * 0.16, r * 1.5); c.lineTo(r * 0.16, r * 1.5); c.lineTo(0, r * 1.95); c.closePath(); c.fill();
  c.restore();
};

// Darken or lighten a #rrggbb colour by an amount.
PM.shade = function (hex, amt) {
  var n = parseInt(hex.slice(1), 16);
  var r = PM.clamp((n >> 16) + amt, 0, 255), g = PM.clamp(((n >> 8) & 255) + amt, 0, 255), b = PM.clamp((n & 255) + amt, 0, 255);
  return "rgb(" + r + "," + g + "," + b + ")";
};

// A catenary string of coloured bulbs between two points — the pasar malam signature.
PM.stringLights = function (c, x1, y1, x2, y2, sag, count, t, seed) {
  var rnd = PM.rng(seed || 5);
  var cols = ["#ffd98a", "#f2798f", "#7fe0d4", "#ffb35c", "#fff3d6"];
  c.strokeStyle = "rgba(18,8,26,0.8)"; c.lineWidth = 2;
  c.beginPath();
  for (var i = 0; i <= 40; i++) {
    var u = i / 40, bx = PM.lerp(x1, x2, u), by = PM.lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag;
    if (i === 0) c.moveTo(bx, by); else c.lineTo(bx, by);
  }
  c.stroke();
  for (var k = 0; k < count; k++) {
    var u2 = (k + 0.5) / count;
    var px = PM.lerp(x1, x2, u2), py = PM.lerp(y1, y2, u2) + Math.sin(u2 * Math.PI) * sag;
    var col = cols[(rnd() * cols.length) | 0];
    var flicker = 0.78 + 0.22 * Math.sin(t * 3.1 + k * 2.39 + seed);
    c.strokeStyle = "rgba(18,8,26,0.8)"; c.lineWidth = 1.6;
    c.beginPath(); c.moveTo(px, py); c.lineTo(px, py + 7); c.stroke();
    PM.glow(c, px, py + 13, 26, "rgba(255,196,110,0.9)", 0.30 * flicker);
    c.fillStyle = col;
    c.globalAlpha = flicker;
    c.beginPath(); c.arc(px, py + 13, 5.2, 0, Math.PI * 2); c.fill();
    c.globalAlpha = 1;
    c.fillStyle = "rgba(255,255,255,0.85)";
    c.beginPath(); c.arc(px - 1.6, py + 11, 1.7, 0, Math.PI * 2); c.fill();
  }
};

// A market stall: striped awning, wooden counter, hanging lamp, goods silhouettes.
// opts: {awningA, awningB, sign, signColour, goods: "food"|"toys"|"lanterns"|"cloth"}
PM.stall = function (c, x, y, w, h, t, opts) {
  opts = opts || {};
  var top = y - h;
  // Back wall in warm shadow with a lit interior.
  PM.gradRect(c, x + 8, top + h * 0.30, w - 16, h * 0.70, [[0, "#5a2f3a"], [1, "#33182e"]]);
  PM.glow(c, x + w / 2, top + h * 0.52, w * 0.52, "rgba(255,178,92,0.9)", 0.30);
  // Posts.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(x + 4, top + h * 0.26, 9, h * 0.74);
  c.fillRect(x + w - 13, top + h * 0.26, 9, h * 0.74);
  // Goods on shelves.
  PM.stallGoods(c, x, y, w, h, opts.goods || "food", t);
  // Counter with cloth front.
  PM.gradRect(c, x, y - h * 0.30, w, h * 0.30, [[0, PM.PAL.woodLight], [0.14, PM.PAL.wood], [1, PM.PAL.woodDark]]);
  c.fillStyle = opts.cloth || "#8a2f45";
  c.fillRect(x + 6, y - h * 0.24, w - 12, h * 0.20);
  c.fillStyle = "rgba(255,243,214,0.5)";
  for (var i = 0; i < 7; i++) {
    c.beginPath();
    c.arc(x + 22 + i * (w - 44) / 6, y - h * 0.14, 5, 0, Math.PI * 2);
    c.fill();
  }
  // Striped awning with scalloped edge.
  var aw = opts.awningA || PM.PAL.lanternRed, bw = opts.awningB || PM.PAL.cream;
  var stripes = 9, sw = (w + 36) / stripes;
  for (var s = 0; s < stripes; s++) {
    c.fillStyle = s % 2 ? bw : aw;
    var sx = x - 18 + s * sw;
    c.beginPath();
    c.moveTo(sx, top + h * 0.30);
    c.lineTo(sx + sw * 0.5, top);
    c.lineTo(sx + sw + sw * 0.5, top);
    c.lineTo(sx + sw, top + h * 0.30);
    c.closePath(); c.fill();
    c.beginPath();
    c.arc(sx + sw / 2, top + h * 0.30, sw / 2, 0, Math.PI);
    c.fill();
  }
  c.fillStyle = "rgba(30,12,34,0.25)";
  c.fillRect(x - 18, top + h * 0.30, w + 36, 7);
  // Hanging lamp under the awning.
  PM.lantern(c, x + w / 2, top + h * 0.44, 17, opts.lamp || PM.PAL.goldSoft, t, x * 0.01);
  // Painted sign board.
  if (opts.sign) PM.signBoard(c, x + w / 2, top - 16, Math.min(w * 0.86, 300), 40, opts.sign, opts.signColour || "#7a1f2b");
};

// Shelves of goods inside a stall, by kind.
PM.stallGoods = function (c, x, y, w, h, kind, t) {
  var shelfY = y - h * 0.42, rnd = PM.rng((x | 0) + kind.length * 13);
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(x + 16, shelfY, w - 32, 6);
  c.fillRect(x + 16, shelfY - h * 0.17, w - 32, 6);
  var cols = ["#e8452c", "#f2b33d", "#1f8a8a", "#f2798f", "#7fb069", "#fff3d6"];
  for (var row = 0; row < 2; row++) {
    var base = shelfY - row * h * 0.17;
    for (var i = 0; i < 8; i++) {
      var gx = x + 30 + i * (w - 60) / 7, col = cols[(rnd() * cols.length) | 0];
      if (kind === "lanterns") {
        PM.lantern(c, gx, base - 20, 12 + rnd() * 5, col, t, gx);
      } else if (kind === "toys") {
        c.fillStyle = col;
        c.beginPath(); c.arc(gx, base - 13, 11, 0, Math.PI * 2); c.fill();
        c.fillStyle = "rgba(255,255,255,0.55)";
        c.beginPath(); c.arc(gx - 4, base - 17, 3.4, 0, Math.PI * 2); c.fill();
      } else if (kind === "cloth") {
        c.fillStyle = col;
        c.fillRect(gx - 12, base - 30, 24, 30);
        c.fillStyle = "rgba(255,243,214,0.65)";
        c.fillRect(gx - 12, base - 30, 24, 5);
        c.fillRect(gx - 12, base - 12, 24, 4);
      } else { // food: jars, bottles, stacked bowls
        c.fillStyle = col;
        PM.rr(c, gx - 9, base - 26, 18, 26, 4); c.fill();
        c.fillStyle = "rgba(255,255,255,0.5)";
        c.fillRect(gx - 9, base - 26, 5, 26);
        c.fillStyle = PM.PAL.woodDark;
        c.fillRect(gx - 7, base - 31, 14, 6);
      }
    }
  }
};

// A painted wooden sign with hand-lettered text.
PM.signBoard = function (c, cx, cy, w, h, text, bg) {
  c.save();
  c.translate(cx, cy);
  c.fillStyle = "rgba(16,6,22,0.45)";
  PM.rr(c, -w / 2 + 4, -h / 2 + 5, w, h, 8); c.fill();
  PM.gradRect(c, -w / 2, -h / 2, w, h, [[0, PM.shade(bg, 26)], [1, bg]]);
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.4;
  PM.rr(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 6); c.stroke();
  c.fillStyle = PM.PAL.cream;
  c.textAlign = "center"; c.textBaseline = "middle";
  var size = h * 0.52;
  c.font = "bold " + size + "px Georgia, 'Times New Roman', serif";
  while (c.measureText(text).width > w - 26 && size > 10) {
    size -= 2;
    c.font = "bold " + size + "px Georgia, 'Times New Roman', serif";
  }
  c.shadowColor = "rgba(0,0,0,0.55)"; c.shadowBlur = 3; c.shadowOffsetY = 2;
  c.fillText(text, 0, 1);
  c.restore();
};

// A canvas tent with striped roof, flag and glowing doorway.
PM.tent = function (c, x, y, w, h, t, opts) {
  opts = opts || {};
  var apexY = y - h, a = opts.colourA || "#5b2a86", b = opts.colourB || "#f2b33d";
  // Body.
  var stripes = 10;
  for (var i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? b : a;
    var x0 = x + (w / stripes) * i, x1 = x + (w / stripes) * (i + 1);
    c.beginPath();
    c.moveTo(x + w / 2, apexY);
    c.lineTo(x0, y); c.lineTo(x1, y);
    c.closePath(); c.fill();
  }
  c.fillStyle = "rgba(24,8,36,0.30)";
  c.beginPath();
  c.moveTo(x + w / 2, apexY); c.lineTo(x + w, y); c.lineTo(x + w * 0.72, y);
  c.closePath(); c.fill();
  // Doorway with warm light spilling out.
  var dw = w * 0.20, dh = h * 0.52;
  PM.gradRect(c, x + w / 2 - dw / 2, y - dh, dw, dh, [[0, "#3a1a2e"], [1, "#12081e"]]);
  PM.glow(c, x + w / 2, y - dh * 0.45, dw * 1.5, "rgba(255,178,92,0.95)", 0.5);
  c.fillStyle = PM.shade(a, -30);
  c.beginPath();
  c.moveTo(x + w / 2 - dw / 2, y); c.lineTo(x + w / 2 - dw * 0.08, y - dh); c.lineTo(x + w / 2 - dw / 2 - 16, y - dh * 0.4);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(x + w / 2 + dw / 2, y); c.lineTo(x + w / 2 + dw * 0.08, y - dh); c.lineTo(x + w / 2 + dw / 2 + 16, y - dh * 0.4);
  c.closePath(); c.fill();
  // Flag on the apex, rippling.
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 4;
  c.beginPath(); c.moveTo(x + w / 2, apexY + 6); c.lineTo(x + w / 2, apexY - 44); c.stroke();
  c.fillStyle = PM.PAL.lanternRed;
  c.beginPath();
  c.moveTo(x + w / 2, apexY - 44);
  c.quadraticCurveTo(x + w / 2 + 30, apexY - 40 + Math.sin(t * 4) * 4, x + w / 2 + 56, apexY - 32 + Math.sin(t * 4 + 1) * 5);
  c.quadraticCurveTo(x + w / 2 + 28, apexY - 24, x + w / 2, apexY - 20);
  c.closePath(); c.fill();
  // Guy ropes and pegs.
  c.strokeStyle = "rgba(240,220,190,0.5)"; c.lineWidth = 2;
  c.beginPath(); c.moveTo(x + 14, y - h * 0.3); c.lineTo(x - 34, y); c.stroke();
  c.beginPath(); c.moveTo(x + w - 14, y - h * 0.3); c.lineTo(x + w + 34, y); c.stroke();
};

// Wooden crates, barrels and sacks for foreground clutter.
PM.crates = function (c, x, y, s, seed) {
  var rnd = PM.rng(seed || 9);
  for (var i = 0; i < 3; i++) {
    var cw = (54 - i * 8) * s, cx = x + (rnd() - 0.5) * 16 * s, cy = y - i * 40 * s;
    PM.gradRect(c, cx - cw / 2, cy - cw * 0.78, cw, cw * 0.78, [[0, PM.PAL.woodLight], [1, PM.PAL.woodDark]]);
    c.strokeStyle = "rgba(40,20,10,0.7)"; c.lineWidth = 2.4 * s;
    c.strokeRect(cx - cw / 2, cy - cw * 0.78, cw, cw * 0.78);
    c.beginPath();
    c.moveTo(cx - cw / 2, cy - cw * 0.78); c.lineTo(cx + cw / 2, cy);
    c.moveTo(cx + cw / 2, cy - cw * 0.78); c.lineTo(cx - cw / 2, cy);
    c.stroke();
  }
  // A barrel beside the stack.
  var bx = x + 58 * s;
  PM.gradRect(c, bx - 24 * s, y - 62 * s, 48 * s, 62 * s, [[0, "#7d5230"], [1, "#4c2d18"]]);
  c.strokeStyle = "#2c1a0e"; c.lineWidth = 3 * s;
  [0.16, 0.5, 0.84].forEach(function (u) {
    c.beginPath(); c.moveTo(bx - 24 * s, y - 62 * s * u); c.lineTo(bx + 24 * s, y - 62 * s * u); c.stroke();
  });
};

// A low bamboo fence segment.
PM.fence = function (c, x, y, w, s) {
  c.strokeStyle = "#8a6a42"; c.lineCap = "round";
  c.lineWidth = 5 * s;
  c.beginPath(); c.moveTo(x, y - 34 * s); c.lineTo(x + w, y - 34 * s); c.stroke();
  c.beginPath(); c.moveTo(x, y - 12 * s); c.lineTo(x + w, y - 12 * s); c.stroke();
  c.lineWidth = 6 * s;
  for (var i = 0; i <= 6; i++) {
    var px = x + (w / 6) * i;
    c.beginPath(); c.moveTo(px, y); c.lineTo(px, y - 46 * s); c.stroke();
  }
};

// Rising steam wisps over hot food.
PM.steam = function (c, x, y, t, seed) {
  c.save();
  for (var i = 0; i < 5; i++) {
    var u = ((t * 0.24 + i * 0.21 + (seed || 0)) % 1);
    var sx = x + Math.sin(u * 9 + i * 2.1) * 13, sy = y - u * 96;
    c.globalAlpha = 0.30 * (1 - u);
    c.fillStyle = "#fff6e8";
    c.beginPath(); c.ellipse(sx, sy, 9 + u * 20, 6 + u * 12, 0, 0, Math.PI * 2); c.fill();
  }
  c.restore();
};

// Drifting fireflies in the dark corners of a scene.
PM.fireflies = function (c, t, seed, region) {
  var rnd = PM.rng(seed || 17);
  for (var i = 0; i < 26; i++) {
    var fx = region[0] + rnd() * region[2] + Math.sin(t * 0.6 + i * 2.7) * 26;
    var fy = region[1] + rnd() * region[3] + Math.cos(t * 0.8 + i * 1.9) * 16;
    var pulse = Math.max(0, Math.sin(t * 2.2 + i * 3.7));
    if (pulse < 0.25) continue;
    PM.glow(c, fx, fy, 15, "rgba(214,255,150,0.9)", 0.55 * pulse);
    c.fillStyle = "#eaffb0";
    c.beginPath(); c.arc(fx, fy, 2, 0, Math.PI * 2); c.fill();
  }
};

// Background crowd: soft silhouetted fairgoers drifting past, heads bobbing.
PM.crowd = function (c, t, seed, yBase, count, spread) {
  var rnd = PM.rng(seed || 41);
  for (var i = 0; i < count; i++) {
    var speed = 9 + rnd() * 16, dir = rnd() < 0.5 ? 1 : -1;
    var raw = rnd() * (PM.W + 240) + dir * t * speed;
    var x = ((raw % (PM.W + 240)) + PM.W + 240) % (PM.W + 240) - 120;
    var y = yBase + rnd() * (spread || 40);
    var s = 0.62 + (y - yBase) / 130;
    var bob = Math.abs(Math.sin(t * 5 + i * 1.7)) * 3;
    c.fillStyle = "rgba(26,12,40,0.78)";
    c.beginPath(); c.arc(x, y - 74 * s - bob, 13 * s, 0, Math.PI * 2); c.fill();       // head
    c.beginPath();                                                                     // body
    c.moveTo(x - 17 * s, y);
    c.quadraticCurveTo(x - 15 * s, y - 58 * s - bob, x, y - 60 * s - bob);
    c.quadraticCurveTo(x + 15 * s, y - 58 * s - bob, x + 17 * s, y);
    c.closePath(); c.fill();
    if (rnd() < 0.4) { // a child on shoulders, or a hat
      c.fillRect(x - 15 * s, y - 88 * s - bob, 30 * s, 5 * s);
    }
  }
};

// The bianglala ferris wheel: twin rims, spokes, lit gondolas that stay upright,
// a starburst hub. angle is the wheel's rotation; lit gondolas glow warm.
PM.ferrisWheel = function (c, cx, cy, r, angle, t, gondolas) {
  gondolas = gondolas || 12;
  // Support legs.
  c.strokeStyle = "#2c1847"; c.lineWidth = r * 0.045; c.lineCap = "round";
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx - r * 0.62, cy + r * 1.28); c.stroke();
  c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + r * 0.62, cy + r * 1.28); c.stroke();
  c.lineWidth = r * 0.028;
  c.beginPath(); c.moveTo(cx - r * 0.40, cy + r * 0.82); c.lineTo(cx + r * 0.40, cy + r * 0.82); c.stroke();
  // Rims.
  [1, 0.86].forEach(function (k) {
    c.strokeStyle = k === 1 ? "#4a2a6e" : "#3a2158";
    c.lineWidth = r * 0.030;
    c.beginPath(); c.arc(cx, cy, r * k, 0, Math.PI * 2); c.stroke();
  });
  // Spokes and rim bulbs chasing around.
  var bulbCols = ["#ffd98a", "#f2798f", "#7fe0d4", "#ffb35c"];
  for (var i = 0; i < gondolas; i++) {
    var a = angle + (i / gondolas) * Math.PI * 2;
    var px = cx + Math.cos(a) * r, py = cy + Math.sin(a) * r;
    c.strokeStyle = "rgba(74,42,110,0.9)"; c.lineWidth = r * 0.016;
    c.beginPath(); c.moveTo(cx, cy); c.lineTo(px, py); c.stroke();
    for (var b = 0; b < 4; b++) {
      var ba = a + (b / 4) * (Math.PI * 2 / gondolas);
      var bx = cx + Math.cos(ba) * r, by = cy + Math.sin(ba) * r;
      var on = Math.sin(t * 4.4 - ba * 6) > -0.2;
      if (on) PM.glow(c, bx, by, r * 0.085, "rgba(255,196,110,0.9)", 0.4);
      c.fillStyle = on ? bulbCols[(i + b) % 4] : "#5a3a72";
      c.beginPath(); c.arc(bx, by, r * 0.020, 0, Math.PI * 2); c.fill();
    }
  }
  // Gondolas hanging upright from the rim.
  var cabCols = ["#e8452c", "#1f8a8a", "#f2b33d", "#8a4fb5", "#f2798f", "#4f9db5"];
  for (var gI = 0; gI < gondolas; gI++) {
    var ga = angle + (gI / gondolas) * Math.PI * 2;
    var gx = cx + Math.cos(ga) * r, gy = cy + Math.sin(ga) * r;
    var sway = Math.sin(t * 1.3 + gI * 1.7) * 0.05;
    c.save();
    c.translate(gx, gy); c.rotate(sway);
    c.strokeStyle = "#2c1847"; c.lineWidth = r * 0.018;
    c.beginPath(); c.moveTo(0, 0); c.lineTo(0, r * 0.10); c.stroke();
    var gw = r * 0.21, gh = r * 0.17;
    PM.glow(c, 0, r * 0.10 + gh * 0.5, gw * 0.95, "rgba(255,196,110,0.85)", 0.30);
    c.fillStyle = cabCols[gI % cabCols.length];
    PM.rr(c, -gw / 2, r * 0.10, gw, gh, gh * 0.28); c.fill();
    c.fillStyle = "#fff0c4";
    PM.rr(c, -gw * 0.36, r * 0.10 + gh * 0.14, gw * 0.72, gh * 0.42, 4); c.fill();
    c.fillStyle = "rgba(44,24,71,0.85)";
    c.beginPath(); c.arc(-gw * 0.16, r * 0.10 + gh * 0.40, gh * 0.16, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(gw * 0.17, r * 0.10 + gh * 0.40, gh * 0.16, 0, Math.PI * 2); c.fill();
    c.fillStyle = PM.shade(cabCols[gI % cabCols.length], -42);
    c.beginPath();
    c.moveTo(-gw * 0.58, r * 0.10); c.lineTo(0, r * 0.10 - gh * 0.34); c.lineTo(gw * 0.58, r * 0.10);
    c.closePath(); c.fill();
    c.restore();
  }
  // Starburst hub.
  PM.glow(c, cx, cy, r * 0.30, "rgba(255,214,140,0.95)", 0.55);
  c.fillStyle = PM.PAL.gold;
  c.beginPath();
  for (var sI = 0; sI < 16; sI++) {
    var sa = (sI / 16) * Math.PI * 2 + t * 0.25, sr = sI % 2 ? r * 0.075 : r * 0.15;
    var sx2 = cx + Math.cos(sa) * sr, sy2 = cy + Math.sin(sa) * sr;
    if (sI === 0) c.moveTo(sx2, sy2); else c.lineTo(sx2, sy2);
  }
  c.closePath(); c.fill();
  c.fillStyle = "#fff6da";
  c.beginPath(); c.arc(cx, cy, r * 0.055, 0, Math.PI * 2); c.fill();
};

// The komidi putar carousel: striped canopy, mirror column, painted horses rising
// and falling as it turns. phase drives rotation and horse bob.
PM.carousel = function (c, cx, baseY, w, h, phase, t) {
  var topY = baseY - h, canopyY = topY + h * 0.30;
  // Platform.
  c.fillStyle = "#4c2d5e";
  c.beginPath(); c.ellipse(cx, baseY, w * 0.54, h * 0.075, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#6e3f7d";
  c.beginPath(); c.ellipse(cx, baseY - h * 0.035, w * 0.52, h * 0.07, 0, 0, Math.PI * 2); c.fill();
  // Centre column with mirrors and bulbs.
  PM.gradRect(c, cx - w * 0.085, canopyY, w * 0.17, baseY - canopyY - h * 0.03, [[0, "#8a2f45"], [1, "#5e1f30"]]);
  for (var m = 0; m < 4; m++) {
    var my = canopyY + 18 + m * (baseY - canopyY - 40) / 4;
    c.fillStyle = "#bfe6ea";
    PM.rr(c, cx - w * 0.055, my, w * 0.11, (baseY - canopyY) / 5.2, 8); c.fill();
    c.fillStyle = "rgba(255,255,255,0.55)";
    c.beginPath();
    c.moveTo(cx - w * 0.04, my + (baseY - canopyY) / 5.2);
    c.lineTo(cx + w * 0.01, my);
    c.lineTo(cx + w * 0.045, my);
    c.lineTo(cx - w * 0.005, my + (baseY - canopyY) / 5.2);
    c.closePath(); c.fill();
  }
  // Horses on brass poles, front and back rows.
  var horseCols = ["#fff3d6", "#e8a2b8", "#9fd4d9", "#f2c879", "#c3a6e8", "#f0f0f0"];
  var order = [];
  for (var i = 0; i < 6; i++) order.push(i);
  order.sort(function (a, b) {
    return Math.sin(phase + a * Math.PI / 3) - Math.sin(phase + b * Math.PI / 3);
  });
  order.forEach(function (idx) {
    var a = phase + idx * Math.PI / 3;
    var hx = cx + Math.cos(a) * w * 0.40;
    var depth = 0.72 + 0.34 * (Math.sin(a) * 0.5 + 0.5);
    var hy = baseY - h * 0.30 * depth + Math.sin(phase * 3 + idx * 2.1) * 13 * depth;
    c.strokeStyle = "#c9973f"; c.lineWidth = 4.4 * depth;
    c.beginPath(); c.moveTo(hx, canopyY + 8); c.lineTo(hx, baseY - h * 0.05); c.stroke();
    PM.horse(c, hx, hy, depth * (Math.cos(a) >= 0 ? 1 : -1), horseCols[idx], idx);
  });
  // Striped canopy with scalloped valance and chasing bulbs.
  var stripes = 12;
  for (var s = 0; s < stripes; s++) {
    c.fillStyle = s % 2 ? PM.PAL.cream : PM.PAL.lanternRed;
    var x0 = cx - w * 0.56 + (w * 1.12 / stripes) * s, x1 = cx - w * 0.56 + (w * 1.12 / stripes) * (s + 1);
    c.beginPath();
    c.moveTo(cx, topY);
    c.quadraticCurveTo((x0 + x1) / 2, canopyY - h * 0.10, x0, canopyY);
    c.lineTo(x1, canopyY);
    c.quadraticCurveTo((x0 + x1) / 2, canopyY - h * 0.10, cx, topY);
    c.closePath(); c.fill();
  }
  for (var v = 0; v < stripes; v++) {
    c.fillStyle = v % 2 ? PM.PAL.lanternRed : PM.PAL.cream;
    var vx = cx - w * 0.56 + (w * 1.12 / stripes) * (v + 0.5);
    c.beginPath(); c.arc(vx, canopyY, w * 1.12 / stripes / 2, 0, Math.PI); c.fill();
    var on = Math.sin(t * 5 - v * 1.4) > 0;
    if (on) PM.glow(c, vx, canopyY + 12, 22, "rgba(255,196,110,0.9)", 0.45);
    c.fillStyle = on ? "#ffe9b0" : "#8a6a72";
    c.beginPath(); c.arc(vx, canopyY + 12, 4.6, 0, Math.PI * 2); c.fill();
  }
  // Crown finial and flag.
  PM.glow(c, cx, topY - 8, 54, "rgba(255,214,140,0.9)", 0.5);
  c.fillStyle = PM.PAL.gold;
  c.beginPath(); c.arc(cx, topY - 6, 11, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(cx, topY - 14); c.lineTo(cx, topY - 52); c.stroke();
  c.fillStyle = PM.PAL.teal;
  c.beginPath();
  c.moveTo(cx, topY - 52);
  c.quadraticCurveTo(cx + 24, topY - 48 + Math.sin(t * 4.4) * 3, cx + 44, topY - 40 + Math.sin(t * 4.4 + 1) * 4);
  c.quadraticCurveTo(cx + 22, topY - 34, cx, topY - 32);
  c.closePath(); c.fill();
};

// One painted carousel horse in profile, galloping pose, jewelled saddle.
// s is signed: negative flips the horse to face left.
PM.horse = function (c, x, y, s, colour, seed) {
  c.save();
  c.translate(x, y); c.scale(s, Math.abs(s));
  var u = 62; // body length unit
  c.fillStyle = colour;
  // Tail.
  c.strokeStyle = PM.shade(colour === "#fff3d6" || colour === "#f0f0f0" ? "#c9973f" : colour, -30);
  c.lineWidth = 8; c.lineCap = "round";
  c.beginPath(); c.moveTo(-u * 0.52, -6);
  c.quadraticCurveTo(-u * 0.86, 8, -u * 0.78, 38); c.stroke();
  // Legs in gallop.
  c.strokeStyle = colour; c.lineWidth = 10;
  [[-0.36, 30, -0.62, 52], [-0.28, 32, -0.10, 56], [0.34, 30, 0.62, 48], [0.42, 28, 0.40, 58]].forEach(function (leg) {
    c.beginPath(); c.moveTo(u * leg[0], 12);
    c.quadraticCurveTo(u * (leg[0] + leg[2]) / 2, leg[1], u * leg[2], leg[3]); c.stroke();
  });
  // Body.
  c.beginPath(); c.ellipse(0, 0, u * 0.56, 21, -0.06, 0, Math.PI * 2); c.fill();
  // Neck and head.
  c.beginPath();
  c.moveTo(u * 0.34, -12);
  c.quadraticCurveTo(u * 0.58, -44, u * 0.78, -50);
  c.lineTo(u * 1.02, -38);
  c.quadraticCurveTo(u * 1.06, -28, u * 0.94, -26);
  c.lineTo(u * 0.70, -24);
  c.quadraticCurveTo(u * 0.56, -8, u * 0.48, 10);
  c.closePath(); c.fill();
  // Mane.
  c.strokeStyle = "#8a2f45"; c.lineWidth = 9;
  c.beginPath(); c.moveTo(u * 0.72, -52);
  c.quadraticCurveTo(u * 0.44, -40, u * 0.34, -12); c.stroke();
  // Eye and nostril.
  c.fillStyle = "#22122e";
  c.beginPath(); c.arc(u * 0.82, -40, 3.2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(u * 0.97, -31, 2.4, 0, Math.PI * 2); c.fill();
  // Saddle blanket and saddle.
  var saddleCols = ["#8a2f45", "#14605f", "#5b2a86", "#b5541e"];
  c.fillStyle = saddleCols[seed % saddleCols.length];
  PM.rr(c, -24, -16, 48, 30, 7); c.fill();
  c.fillStyle = PM.PAL.gold;
  c.fillRect(-24, 8, 48, 5);
  for (var i = 0; i < 5; i++) { c.beginPath(); c.arc(-18 + i * 9, 1, 3, 0, Math.PI * 2); c.fill(); }
  c.fillStyle = "#6e4526";
  PM.rr(c, -17, -24, 34, 13, 6); c.fill();
  c.restore();
};

// A performer's caravan: curved roof, lit window, door, painted scrollwork, wheels.
PM.caravan = function (c, x, y, w, h, t, opts) {
  opts = opts || {};
  var body = opts.colour || "#14605f", trim = opts.trim || PM.PAL.gold;
  var topY = y - h;
  // Wheels and step.
  [-0.30, 0.30].forEach(function (u) {
    var wx = x + w / 2 + u * w, wy = y - h * 0.10;
    c.fillStyle = "#2c1a0e";
    c.beginPath(); c.arc(wx, wy, h * 0.115, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#96683c"; c.lineWidth = 4;
    for (var sp = 0; sp < 6; sp++) {
      var sa = sp * Math.PI / 3;
      c.beginPath(); c.moveTo(wx, wy);
      c.lineTo(wx + Math.cos(sa) * h * 0.10, wy + Math.sin(sa) * h * 0.10); c.stroke();
    }
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.arc(wx, wy, 5, 0, Math.PI * 2); c.fill();
  });
  // Body with curved roof.
  PM.gradRect(c, x, topY + h * 0.16, w, h * 0.72, [[0, PM.shade(body, 30)], [1, PM.shade(body, -34)]]);
  c.fillStyle = PM.shade(body, -52);
  c.beginPath();
  c.moveTo(x - 8, topY + h * 0.18);
  c.quadraticCurveTo(x + w / 2, topY - h * 0.16, x + w + 8, topY + h * 0.18);
  c.lineTo(x + w + 8, topY + h * 0.26);
  c.quadraticCurveTo(x + w / 2, topY - h * 0.06, x - 8, topY + h * 0.26);
  c.closePath(); c.fill();
  c.strokeStyle = trim; c.lineWidth = 3;
  c.beginPath(); c.moveTo(x, topY + h * 0.30); c.lineTo(x + w, topY + h * 0.30); c.stroke();
  c.beginPath(); c.moveTo(x, y - h * 0.20); c.lineTo(x + w, y - h * 0.20); c.stroke();
  // Scrollwork curls along the side.
  c.strokeStyle = "rgba(255,217,138,0.75)"; c.lineWidth = 2.6;
  for (var i = 0; i < 5; i++) {
    var sx = x + w * (0.10 + i * 0.20), sy = y - h * 0.30;
    c.beginPath(); c.arc(sx, sy, 11, Math.PI * 0.2, Math.PI * 1.7); c.stroke();
    c.beginPath(); c.arc(sx + 15, sy + 3, 7, Math.PI * 1.1, Math.PI * 2.6); c.stroke();
  }
  // Window with curtains and warm light.
  var winX = x + w * 0.12, winY = topY + h * 0.38, winW = w * 0.26, winH = h * 0.34;
  PM.glow(c, winX + winW / 2, winY + winH / 2, winW * 1.15, "rgba(255,190,100,0.9)", opts.dark ? 0.08 : 0.42);
  c.fillStyle = opts.dark ? "#1d1030" : "#ffd98a";
  PM.rr(c, winX, winY, winW, winH, 10); c.fill();
  c.fillStyle = "#8a2f45";
  c.beginPath(); c.moveTo(winX, winY); c.lineTo(winX + winW * 0.34, winY); c.lineTo(winX + winW * 0.16, winY + winH); c.lineTo(winX, winY + winH); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(winX + winW, winY); c.lineTo(winX + winW * 0.66, winY); c.lineTo(winX + winW * 0.84, winY + winH); c.lineTo(winX + winW, winY + winH); c.closePath(); c.fill();
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 4;
  PM.rr(c, winX, winY, winW, winH, 10); c.stroke();
  c.beginPath(); c.moveTo(winX + winW / 2, winY); c.lineTo(winX + winW / 2, winY + winH); c.stroke();
  // Door with round window and steps.
  var doorX = x + w * 0.62, doorW = w * 0.20, doorY = topY + h * 0.34, doorH = h * 0.54;
  PM.gradRect(c, doorX, doorY, doorW, doorH, [[0, PM.shade(body, -8)], [1, PM.shade(body, -48)]]);
  c.strokeStyle = trim; c.lineWidth = 3;
  PM.rr(c, doorX + 4, doorY + 4, doorW - 8, doorH - 8, 8); c.stroke();
  c.fillStyle = opts.dark ? "#1d1030" : "#ffe9b0";
  c.beginPath(); c.arc(doorX + doorW / 2, doorY + doorH * 0.26, doorW * 0.24, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 3.4;
  c.beginPath(); c.arc(doorX + doorW / 2, doorY + doorH * 0.26, doorW * 0.24, 0, Math.PI * 2); c.stroke();
  c.fillStyle = PM.PAL.gold;
  c.beginPath(); c.arc(doorX + doorW - 13, doorY + doorH * 0.55, 5, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(doorX + 2, y - h * 0.13, doorW - 4, 9);
  c.fillRect(doorX - 6, y - h * 0.055, doorW + 12, 9);
  // Chimney with a curl of smoke.
  c.fillStyle = "#3a2158";
  c.fillRect(x + w * 0.78, topY - h * 0.10, 16, h * 0.16);
  PM.steam(c, x + w * 0.78 + 8, topY - h * 0.12, t, x * 0.001);
  if (opts.sign) PM.signBoard(c, x + w / 2, topY + h * 0.20, w * 0.52, 34, opts.sign, "#3a2158");
};

// A wooden river boat with a lantern at the prow, bobbing on the water.
PM.boat = function (c, x, y, w, t) {
  var bob = Math.sin(t * 1.4) * 4, tilt = Math.sin(t * 1.1) * 0.02;
  c.save();
  c.translate(x, y + bob); c.rotate(tilt);
  PM.gradRect(c, -w / 2, -26, w, 44, [[0, "#7d5230"], [1, "#3f2513"]]);
  c.beginPath();
  c.moveTo(-w / 2, -26);
  c.quadraticCurveTo(-w * 0.56, 6, -w * 0.34, 18);
  c.lineTo(w * 0.34, 18);
  c.quadraticCurveTo(w * 0.58, 2, w / 2, -34);
  c.lineTo(w * 0.40, -26);
  c.closePath();
  c.fillStyle = "#5e3a1e"; c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  c.beginPath(); c.moveTo(-w / 2, -26); c.quadraticCurveTo(0, -14, w * 0.44, -28); c.stroke();
  // Plank lines and a painted eye on the prow.
  c.strokeStyle = "rgba(30,16,8,0.55)"; c.lineWidth = 2;
  [-8, 4].forEach(function (py) {
    c.beginPath(); c.moveTo(-w * 0.44, py); c.quadraticCurveTo(0, py + 8, w * 0.42, py - 2); c.stroke();
  });
  c.fillStyle = PM.PAL.cream;
  c.beginPath(); c.ellipse(w * 0.36, -12, 13, 8, -0.2, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#22122e";
  c.beginPath(); c.arc(w * 0.38, -12, 4.4, 0, Math.PI * 2); c.fill();
  // Mast, furled sail and prow lantern.
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 5;
  c.beginPath(); c.moveTo(-w * 0.06, -24); c.lineTo(-w * 0.06, -150); c.stroke();
  c.fillStyle = "#e8dcc0";
  c.beginPath();
  c.moveTo(-w * 0.06, -146);
  c.quadraticCurveTo(w * 0.16, -96, -w * 0.06, -52);
  c.closePath(); c.fill();
  PM.lantern(c, w * 0.46, -58, 15, PM.PAL.goldSoft, t, 3);
  c.restore();
};

// A big leafy tree silhouette with hanging lanterns.
PM.tree = function (c, x, y, s, t, seed) {
  var rnd = PM.rng(seed || 3);
  c.strokeStyle = "#241133"; c.lineCap = "round";
  c.lineWidth = 17 * s;
  c.beginPath(); c.moveTo(x, y);
  c.quadraticCurveTo(x - 12 * s, y - 120 * s, x + 6 * s, y - 210 * s); c.stroke();
  c.lineWidth = 9 * s;
  [[-86, -268], [78, -282], [-30, -316], [44, -330]].forEach(function (b) {
    c.beginPath(); c.moveTo(x + 4 * s, y - 196 * s);
    c.quadraticCurveTo(x + b[0] * 0.5 * s, y + b[1] * 0.72 * s, x + b[0] * s, y + b[1] * s);
    c.stroke();
  });
  // Canopy blobs in deep green-violet.
  for (var i = 0; i < 26; i++) {
    var a = rnd() * Math.PI * 2, d = rnd() * 118 * s;
    var cx = x + Math.cos(a) * d, cy = y - 292 * s + Math.sin(a) * d * 0.52;
    c.fillStyle = i % 3 ? "rgba(29,64,48,0.92)" : "rgba(43,92,62,0.92)";
    c.beginPath(); c.arc(cx, cy, (30 + rnd() * 30) * s, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = "rgba(255,190,110,0.10)";
  c.beginPath(); c.ellipse(x - 40 * s, y - 320 * s, 105 * s, 52 * s, -0.3, 0, Math.PI * 2); c.fill();
  // Lanterns hanging from the branches.
  var cols = [PM.PAL.lanternRed, PM.PAL.goldSoft, PM.PAL.lanternPink];
  for (var k = 0; k < 5; k++) {
    var lx = x + (-92 + k * 46) * s, ly = y - (228 + (k % 2) * 26) * s;
    PM.lantern(c, lx, ly, 13 * s, cols[k % 3], t, k * 1.7 + seed);
  }
};

// A bunch of glossy balloons on strings.
PM.balloons = function (c, x, y, t, seed) {
  var cols = ["#e8452c", "#f2b33d", "#1f8a8a", "#f2798f", "#8a4fb5", "#4f9db5", "#7fb069"];
  var rnd = PM.rng(seed || 8);
  for (var i = 0; i < 9; i++) {
    var a = (i / 9) * Math.PI * 2, d = 26 + rnd() * 30;
    var bx = x + Math.cos(a) * d + Math.sin(t * 1.6 + i * 2.2) * 5;
    var by = y + Math.sin(a) * d * 0.8 - 34 + Math.cos(t * 1.3 + i * 1.8) * 5;
    c.strokeStyle = "rgba(255,243,214,0.55)"; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(x, y + 66);
    c.quadraticCurveTo((x + bx) / 2 + 8, (y + 66 + by) / 2, bx, by + 24);
    c.stroke();
    var g = c.createRadialGradient(bx - 8, by - 10, 4, bx, by, 27);
    g.addColorStop(0, "#ffffff"); g.addColorStop(0.25, cols[i % cols.length]);
    g.addColorStop(1, PM.shade(cols[i % cols.length], -52));
    c.fillStyle = g;
    c.beginPath(); c.ellipse(bx, by, 21, 26, Math.sin(t + i) * 0.08, 0, Math.PI * 2); c.fill();
    c.fillStyle = cols[i % cols.length];
    c.beginPath();
    c.moveTo(bx - 4, by + 25); c.lineTo(bx + 4, by + 25); c.lineTo(bx, by + 32);
    c.closePath(); c.fill();
  }
};

// Triangle bunting strung between two points, flags fluttering in the night breeze.
PM.buntingFlags = function (c, x1, y1, x2, y2, sag, count, t, seed) {
  var cols = ["#e8452c", "#f2b33d", "#1f8a8a", "#f2798f", "#fff3d6", "#8a4fb5"];
  c.strokeStyle = "rgba(18,8,26,0.8)"; c.lineWidth = 2;
  c.beginPath();
  for (var i = 0; i <= 40; i++) {
    var u = i / 40, bx = PM.lerp(x1, x2, u), by = PM.lerp(y1, y2, u) + Math.sin(u * Math.PI) * sag;
    if (i === 0) c.moveTo(bx, by); else c.lineTo(bx, by);
  }
  c.stroke();
  for (var k = 0; k < count; k++) {
    var u2 = (k + 0.5) / count;
    var px = PM.lerp(x1, x2, u2), py = PM.lerp(y1, y2, u2) + Math.sin(u2 * Math.PI) * sag;
    var flutter = Math.sin(t * 3.4 + k * 1.63 + (seed || 0)) * 4;
    c.fillStyle = cols[k % cols.length];
    c.beginPath();
    c.moveTo(px - 15, py);
    c.lineTo(px + 15, py);
    c.lineTo(px + flutter, py + 34);
    c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,0.28)";
    c.beginPath();
    c.moveTo(px - 15, py);
    c.lineTo(px, py);
    c.lineTo(px + flutter, py + 34);
    c.closePath(); c.fill();
  }
};
