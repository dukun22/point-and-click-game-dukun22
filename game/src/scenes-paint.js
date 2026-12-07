// scenes-paint.js — the thirteen painted locations of the pasar malam.
// Each painter layers a dusk sky, silhouette hills, midground stalls and rides,
// lantern-lit ground and foreground clutter. People are drawn by the engine on
// top, sorted by depth; a few foregrounds (stage audience, dock reeds) paint over.
"use strict";
var PM = window.PM || (window.PM = {});

// Distant fairground silhouettes shared by outdoor scenes: tents and a far wheel.
PM.farFair = function (c, t, seed, wheelX) {
  var rnd = PM.rng(seed);
  c.fillStyle = "rgba(42,21,64,0.85)";
  for (var i = 0; i < 6; i++) {
    var tx = 40 + i * 215 + rnd() * 60, tw = 120 + rnd() * 70, th = 66 + rnd() * 40;
    c.beginPath();
    c.moveTo(tx, 448); c.lineTo(tx + tw / 2, 448 - th); c.lineTo(tx + tw, 448);
    c.closePath(); c.fill();
    c.fillRect(tx + tw / 2 - 2, 448 - th - 16, 4, 16);
  }
  if (wheelX) {
    c.strokeStyle = "rgba(42,21,64,0.9)"; c.lineWidth = 7;
    c.beginPath(); c.arc(wheelX, 300, 168, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 4;
    for (var s = 0; s < 8; s++) {
      var a = t * 0.05 + s * Math.PI / 4;
      c.beginPath(); c.moveTo(wheelX, 300);
      c.lineTo(wheelX + Math.cos(a) * 168, 300 + Math.sin(a) * 168); c.stroke();
      c.fillStyle = "rgba(255,196,110,0.85)";
      c.beginPath(); c.arc(wheelX + Math.cos(a) * 168, 300 + Math.sin(a) * 168, 5, 0, Math.PI * 2); c.fill();
    }
    c.strokeStyle = "rgba(42,21,64,0.9)"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(wheelX, 300); c.lineTo(wheelX - 96, 452); c.stroke();
    c.beginPath(); c.moveTo(wheelX, 300); c.lineTo(wheelX + 96, 452); c.stroke();
  }
};

// 1. The market gate: banner arch, ticket booth, the empty keris case.
PM.sceneGate = function (c, t, st) {
  PM.paintSky(c, t, 11);
  PM.paintHills(c, 448, 11);
  PM.farFair(c, t, 12, 905);
  PM.paintGround(c, 448, [[640, 540, 340, 0.30], [210, 520, 190], [1060, 525, 200]], 11);
  // Lantern stall, far left.
  PM.stall(c, 18, 512, 196, 218, t, { goods: "lanterns", awningA: "#14605f", sign: "LAMPION", lamp: PM.PAL.lanternPink });
  // Ticket booth with Pak Darto's window.
  PM.stall(c, 238, 522, 224, 238, t, { goods: "toys", awningA: "#8a2f45", sign: "TIKET · TICKETS", cloth: "#14605f" });
  // The grand arch with the market banner.
  c.fillStyle = "#3a2158";
  c.fillRect(508, 208, 26, 320); c.fillRect(746, 208, 26, 320);
  c.fillStyle = PM.PAL.gold;
  c.fillRect(502, 200, 38, 14); c.fillRect(740, 200, 38, 14);
  PM.gradRect(c, 478, 118, 324, 96, [[0, "#8a1f2e"], [1, "#5e1420"]]);
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 4;
  PM.rr(c, 486, 126, 308, 80, 10); c.stroke();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center"; c.textBaseline = "middle";
  c.font = "bold 37px Georgia, 'Times New Roman', serif";
  c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 4; c.shadowOffsetY = 3;
  c.fillText("PASAR MALAM", 640, 152);
  c.font = "bold 24px Georgia, 'Times New Roman', serif";
  c.fillStyle = PM.PAL.goldSoft;
  c.fillText("N U S A N T A R A", 640, 188);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  // Scalloped valance under the banner.
  for (var i = 0; i < 12; i++) {
    c.fillStyle = i % 2 ? PM.PAL.gold : PM.PAL.lanternRed;
    c.beginPath(); c.arc(492 + i * 27, 214, 13.5, 0, Math.PI); c.fill();
  }
  PM.lantern(c, 521, 262, 21, PM.PAL.lanternRed, t, 1);
  PM.lantern(c, 759, 262, 21, PM.PAL.lanternRed, t, 4);
  // Grandfather's display stall with the empty keris case, right.
  PM.stall(c, 856, 524, 330, 252, t, { goods: "cloth", awningA: "#6e3f2a", awningB: "#f7e3b0", sign: "PUSAKA KELUARGA", cloth: "#5e2a3a" });
  // The glass case on the counter, lid open, velvet cushion empty.
  var caseX = 968, caseY = 448;
  PM.glow(c, caseX + 55, caseY - 26, 105, "rgba(255,210,140,0.9)", 0.4);
  c.fillStyle = "#4c2d18";
  PM.rr(c, caseX, caseY - 16, 112, 18, 4); c.fill();
  c.fillStyle = "#7a1f2b";
  PM.rr(c, caseX + 7, caseY - 22, 98, 9, 4); c.fill();
  c.fillStyle = "rgba(190,230,240,0.20)";
  c.beginPath();
  c.moveTo(caseX + 4, caseY - 16); c.lineTo(caseX + 16, caseY - 74);
  c.lineTo(caseX + 96, caseY - 74); c.lineTo(caseX + 108, caseY - 16);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(220,245,250,0.75)"; c.lineWidth = 2.6; c.stroke();
  c.strokeStyle = "rgba(255,255,255,0.85)"; c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(caseX + 26, caseY - 22); c.lineTo(caseX + 44, caseY - 66); c.stroke();
  // A small "heritage" plaque.
  PM.signBoard(c, caseX + 56, caseY + 22, 150, 30, "KERIS NAGA API", "#3a2158");
  // Poster board by the arch.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(806, 396, 10, 128); c.fillRect(872, 396, 10, 128);
  PM.gradRect(c, 796, 330, 96, 128, [[0, "#f0deb4"], [1, "#d9bd8a"]]);
  c.strokeStyle = PM.PAL.wood; c.lineWidth = 5;
  c.strokeRect(796, 330, 96, 128);
  c.fillStyle = "#8a2f45"; c.textAlign = "center";
  c.font = "bold 17px Georgia, serif";
  c.fillText("MALAM", 844, 356); c.fillText("TERAKHIR!", 844, 378);
  c.fillStyle = "#5e4a2a";
  c.font = "bold 12.5px Georgia, serif";
  c.fillText("Grand finale", 844, 404);
  c.fillText("midnight", 844, 422);
  c.fillStyle = "#241133";
  c.beginPath(); c.ellipse(844, 442, 15, 9, 0, 0, Math.PI * 2); c.fill();
  c.fillRect(832, 414, 24, 20);
  // String lights sweeping over the entrance.
  PM.stringLights(c, 30, 168, 508, 150, 62, 13, t, 3);
  PM.stringLights(c, 772, 150, 1252, 176, 66, 13, t, 6);
  PM.stringLights(c, 120, 300, 500, 268, 44, 10, t, 9);
  PM.crowd(c, t, 51, 486, 5, 26);
  PM.fireflies(c, t, 61, [60, 380, 320, 130]);
};

// 2. Food-stall row: satay grill, bakso cart, iced-tea stand, rising steam.
PM.sceneFoodRow = function (c, t, st) {
  PM.paintSky(c, t, 23);
  PM.paintHills(c, 448, 23);
  PM.farFair(c, t, 24, 0);
  PM.paintGround(c, 448, [[420, 545, 300, 0.36], [880, 540, 260], [150, 530, 170]], 23);
  // Iced-tea stand, left.
  PM.stall(c, 36, 518, 232, 232, t, { goods: "food", awningA: "#14605f", sign: "ES TEH MANIS", cloth: "#1f8a8a" });
  // Big glass tea jar with straws.
  c.fillStyle = "rgba(255,190,90,0.75)";
  PM.rr(c, 128, 408, 52, 62, 9); c.fill();
  c.strokeStyle = "rgba(255,255,255,0.7)"; c.lineWidth = 3;
  PM.rr(c, 128, 408, 52, 62, 9); c.stroke();
  c.strokeStyle = "#e8452c"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(146, 408); c.lineTo(138, 378); c.stroke();
  c.strokeStyle = "#1f8a8a";
  c.beginPath(); c.moveTo(164, 408); c.lineTo(172, 380); c.stroke();
  // Bu Lastri's satay stall, centre.
  PM.stall(c, 330, 530, 380, 272, t, { goods: "food", awningA: PM.PAL.lanternRed, sign: "SATE BU LASTRI", cloth: "#8a2f45" });
  // The long charcoal grill in front, skewers sizzling.
  PM.gradRect(c, 392, 486, 256, 34, [[0, "#3a3a44"], [1, "#1d1d26"]]);
  c.fillStyle = "#ff7a3c";
  for (var e = 0; e < 16; e++) {
    c.globalAlpha = 0.55 + 0.45 * Math.sin(t * 6 + e * 2.3);
    c.beginPath(); c.ellipse(404 + e * 15.4, 490, 6.4, 3.4, 0, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  PM.glow(c, 520, 492, 170, "rgba(255,140,70,0.9)", 0.34);
  for (var sk = 0; sk < 9; sk++) {
    var sx = 410 + sk * 27;
    c.strokeStyle = "#c9a86a"; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(sx, 512); c.lineTo(sx + 8, 470); c.stroke();
    c.fillStyle = sk % 2 ? "#8a4a26" : "#a85e30";
    for (var m = 0; m < 3; m++) {
      c.beginPath(); c.ellipse(sx + 5 + m * 1.6, 478 + m * 9, 7.4, 5.6, 0.4, 0, Math.PI * 2); c.fill();
    }
  }
  PM.steam(c, 470, 468, t, 0.2);
  PM.steam(c, 565, 466, t, 0.65);
  // Banana-leaf parcels and a peanut-sauce bowl on the counter.
  c.fillStyle = PM.PAL.leaf;
  c.beginPath(); c.ellipse(372, 470, 26, 10, -0.2, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(668, 472, 24, 9, 0.15, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#7a4a26";
  c.beginPath(); c.ellipse(620, 466, 19, 8, 0, 0, Math.PI); c.fill();
  c.fillStyle = "#c98a4e";
  c.beginPath(); c.ellipse(620, 466, 16, 5.4, 0, 0, Math.PI * 2); c.fill();
  // Bakso cart, right, with a steaming pot.
  PM.stall(c, 806, 522, 300, 244, t, { goods: "food", awningA: "#5b2a86", sign: "BAKSO SAPI", cloth: "#3a2158" });
  c.fillStyle = "#9aa4ae";
  c.beginPath(); c.ellipse(956, 452, 44, 15, 0, 0, Math.PI * 2); c.fill();
  PM.gradRect(c, 912, 452, 88, 34, [[0, "#b8c2cc"], [1, "#6e7a86"]]);
  c.fillStyle = "#e8dcc0";
  c.beginPath(); c.ellipse(956, 450, 38, 11, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#c9b183";
  [[-20, -2], [2, 2], [20, -3], [-8, 4]].forEach(function (b) {
    c.beginPath(); c.arc(956 + b[0], 450 + b[1], 6.4, 0, Math.PI * 2); c.fill();
  });
  PM.steam(c, 956, 438, t, 0.45);
  // Crates behind the satay stall — the chili bottle hides here.
  PM.crates(c, 756, 540, 1.05, 14);
  PM.crates(c, 1120, 548, 0.9, 19);
  // Menu board.
  c.fillStyle = "#241133";
  PM.rr(c, 292, 430, 66, 92, 6); c.fill();
  c.strokeStyle = PM.PAL.wood; c.lineWidth = 4;
  PM.rr(c, 292, 430, 66, 92, 6); c.stroke();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 13px Georgia, serif";
  c.fillText("MENU", 325, 452);
  c.font = "11.5px Georgia, serif"; c.fillStyle = PM.PAL.goldSoft;
  c.fillText("Sate 15", 325, 474); c.fillText("Bakso 12", 325, 492); c.fillText("Es teh 5", 325, 510);
  PM.stringLights(c, 20, 190, 640, 150, 70, 15, t, 13);
  PM.stringLights(c, 640, 150, 1264, 196, 72, 15, t, 17);
  PM.crowd(c, t, 53, 492, 6, 30);
  PM.fireflies(c, t, 67, [900, 360, 300, 120]);
};

// 3. Game booths: balloon-dart wall, ring toss, duck pond.
PM.sceneBooths = function (c, t, st) {
  PM.paintSky(c, t, 31);
  PM.paintHills(c, 448, 31);
  PM.farFair(c, t, 32, 150);
  PM.paintGround(c, 448, [[640, 548, 330, 0.34], [230, 532, 200], [1050, 536, 210]], 31);
  // Ring-toss booth, left.
  PM.stall(c, 44, 520, 300, 248, t, { goods: "toys", awningA: "#1f8a8a", sign: "LEMPAR GELANG", cloth: "#14605f" });
  // Bottles in a pyramid on the counter.
  var bottleCols = ["#7fb069", "#4f9db5", "#e8a2b8", "#f2c879"];
  for (var row = 0; row < 3; row++) {
    for (var bi = 0; bi < 4 - row; bi++) {
      var bx = 128 + bi * 42 + row * 21, by = 452 - row * 34;
      c.fillStyle = bottleCols[(bi + row) % 4];
      PM.rr(c, bx - 10, by - 30, 20, 32, 6); c.fill();
      c.fillRect(bx - 4, by - 40, 8, 12);
      c.fillStyle = "rgba(255,255,255,0.55)";
      c.fillRect(bx - 7, by - 28, 4.4, 26);
    }
  }
  // Rings hanging on a peg.
  c.strokeStyle = "#e8452c"; c.lineWidth = 5;
  c.beginPath(); c.arc(316, 430, 17, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = PM.PAL.gold;
  c.beginPath(); c.arc(316, 466, 17, 0, Math.PI * 2); c.stroke();
  // Balloon-dart booth, centre: the great balloon wall.
  PM.stall(c, 420, 534, 440, 292, t, { goods: "toys", awningA: PM.PAL.lanternRed, sign: "BALON DART · 3 DARTS", cloth: "#7a1f2b" });
  var wallX = 478, wallY = 318, cols = 8, rows = 4;
  c.fillStyle = "#2e1a3e";
  PM.rr(c, wallX - 14, wallY - 16, cols * 41 + 28, rows * 44 + 30, 10); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, wallX - 14, wallY - 16, cols * 41 + 28, rows * 44 + 30, 10); c.stroke();
  var bCols = ["#e8452c", "#f2b33d", "#1f8a8a", "#f2798f", "#8a4fb5", "#4f9db5", "#7fb069", "#ffb35c"];
  var popped = (st && st.flags && st.flags.balloonsPopped) || 0;
  for (var r = 0; r < rows; r++) {
    for (var colI = 0; colI < cols; colI++) {
      var idx = r * cols + colI;
      var px = wallX + colI * 41 + 20, py = wallY + r * 44 + 20;
      if (idx < popped) { // popped: a sad rubber scrap
        c.fillStyle = PM.shade(bCols[idx % 8], -60);
        c.beginPath(); c.ellipse(px, py + 8, 7, 10, 0.4, 0, Math.PI * 2); c.fill();
        continue;
      }
      var g = c.createRadialGradient(px - 6, py - 8, 3, px, py, 21);
      g.addColorStop(0, "#ffffff"); g.addColorStop(0.3, bCols[idx % 8]);
      g.addColorStop(1, PM.shade(bCols[idx % 8], -50));
      c.fillStyle = g;
      c.beginPath(); c.ellipse(px, py, 17.5, 20.5, 0, 0, Math.PI * 2); c.fill();
    }
  }
  // Prize shelf under the wall: flashlight, toy keris, plush.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(478, 496, 324, 7);
  PM.drawItemIcon(c, "flashlight", 540, 472, 52, t);
  PM.drawItemIcon(c, "keris", 640, 470, 54, t);
  c.fillStyle = "#f2798f"; // plush rabbit
  c.beginPath(); c.ellipse(742, 478, 17, 15, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(734, 448, 6, 17, -0.24, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(750, 448, 6, 17, 0.24, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#22122e";
  c.beginPath(); c.arc(736, 476, 2.6, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(748, 476, 2.6, 0, Math.PI * 2); c.fill();
  PM.signBoard(c, 640, 522, 250, 32, "POP 3 BALLOONS = PRIZE", "#14605f");
  // Duck pond, right: a ring of water with numbered ducks.
  PM.stall(c, 936, 516, 300, 236, t, { goods: "toys", awningA: "#b5541e", sign: "PANCING BEBEK", cloth: "#8a4a26" });
  c.fillStyle = "#1d4a63";
  c.beginPath(); c.ellipse(1086, 478, 118, 30, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#2a6a8a";
  c.beginPath(); c.ellipse(1086, 474, 108, 25, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(190,230,240,0.6)"; c.lineWidth = 2.2;
  for (var rip = 0; rip < 4; rip++) {
    c.beginPath();
    c.ellipse(1030 + rip * 38, 476 + (rip % 2) * 7, 15 + Math.sin(t * 2.4 + rip) * 3, 4.4, 0, 0, Math.PI * 2);
    c.stroke();
  }
  for (var d = 0; d < 7; d++) {
    var da = t * 0.22 + d * Math.PI * 2 / 7;
    var dx = 1086 + Math.cos(da) * 76, dy = 474 + Math.sin(da) * 16;
    c.fillStyle = "#ffd94d";
    c.beginPath(); c.ellipse(dx, dy, 13, 9, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(dx + 10, dy - 8, 6.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#e87a2c";
    c.beginPath(); c.moveTo(dx + 15, dy - 8); c.lineTo(dx + 22, dy - 5.4); c.lineTo(dx + 15, dy - 3); c.closePath(); c.fill();
    c.fillStyle = "#22122e";
    c.beginPath(); c.arc(dx + 11.4, dy - 9.4, 1.7, 0, Math.PI * 2); c.fill();
  }
  PM.balloons(c, 392, 330, t, 21);
  PM.balloons(c, 900, 316, t, 27);
  PM.stringLights(c, 16, 176, 640, 140, 66, 15, t, 19);
  PM.stringLights(c, 640, 140, 1268, 182, 68, 15, t, 23);
  PM.crowd(c, t, 57, 498, 5, 26);
};

// 4. The carousel, turning under its striped canopy.
PM.sceneCarousel = function (c, t, st) {
  PM.paintSky(c, t, 37);
  PM.paintHills(c, 448, 37);
  PM.farFair(c, t, 38, 1130);
  PM.paintGround(c, 448, [[640, 552, 400, 0.38], [180, 534, 170], [1100, 536, 180]], 37);
  // Ticket kiosk, left, where Sinta sells gulali.
  PM.stall(c, 36, 522, 238, 240, t, { goods: "toys", awningA: "#c94f6d", sign: "GULALI · TIKET", cloth: "#8a2f45" });
  // Cotton-candy tree: pink clouds on sticks.
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 6;
  c.beginPath(); c.moveTo(322, 540); c.lineTo(322, 420); c.stroke();
  var floss = ["#f7a8c4", "#fbd3e0", "#a8d8f0", "#f7e3a8"];
  for (var i = 0; i < 7; i++) {
    var fx = 322 + Math.sin(i * 2.4) * 44, fy = 392 + (i % 3) * 30 - Math.floor(i / 3) * 8;
    c.strokeStyle = "#e8dcc0"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(322, 452); c.lineTo(fx, fy + 16); c.stroke();
    PM.glow(c, fx, fy, 34, "rgba(247,168,196,0.8)", 0.30);
    c.fillStyle = floss[i % 4];
    c.beginPath(); c.ellipse(fx, fy, 24, 20, 0.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(255,255,255,0.5)";
    c.beginPath(); c.ellipse(fx - 7, fy - 7, 11, 8, 0.2, 0, Math.PI * 2); c.fill();
  }
  // The carousel itself, grand and turning.
  var phase = (st && st.carouselPhase !== undefined) ? st.carouselPhase : t * 0.32;
  PM.carousel(c, 668, 548, 640, 448, phase, t);
  PM.signBoard(c, 668, 128, 330, 44, "KOMIDI PUTAR", "#7a1f2b");
  // Operator's lever box, right.
  c.fillStyle = "#3a2158";
  PM.rr(c, 1036, 452, 74, 92, 8); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, 1036, 452, 74, 92, 8); c.stroke();
  c.strokeStyle = "#c9c9d4"; c.lineWidth = 6;
  c.beginPath(); c.moveTo(1073, 478); c.lineTo(1096, 436); c.stroke();
  c.fillStyle = "#e8452c";
  c.beginPath(); c.arc(1098, 432, 11, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 12px Georgia, serif";
  c.fillText("PUTAR", 1073, 512);
  PM.crates(c, 1176, 552, 0.95, 29);
  PM.fence(c, 40, 572, 300, 1);
  PM.buntingFlags(c, 356, 150, 980, 138, 46, 15, t, 83);
  PM.stringLights(c, 24, 210, 470, 168, 58, 11, t, 29);
  PM.stringLights(c, 880, 168, 1260, 214, 56, 10, t, 31);
  PM.crowd(c, t, 59, 506, 4, 22);
  PM.fireflies(c, t, 71, [60, 350, 260, 130]);
};

// 5. The bianglala ferris wheel, towering over its ticket kiosk.
PM.sceneWheel = function (c, t, st) {
  PM.paintSky(c, t, 43);
  PM.paintHills(c, 452, 43);
  PM.farFair(c, t, 44, 0);
  PM.paintGround(c, 452, [[500, 556, 380, 0.34], [1030, 540, 220]], 43);
  // The great wheel. Its angle lives in game state so the stop-timing puzzle
  // can freeze a gondola beside the platform.
  var angle = (st && st.wheelAngle !== undefined) ? st.wheelAngle : t * 0.07;
  PM.ferrisWheel(c, 500, 292, 238, angle, t, 12);
  // Boarding platform with steps and a gate.
  c.fillStyle = "#4c2d5e";
  c.fillRect(356, 500, 288, 18);
  c.fillStyle = "#6e3f7d";
  c.fillRect(356, 500, 288, 7);
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(372, 518, 14, 40); c.fillRect(614, 518, 14, 40);
  c.fillStyle = "#5e3a1e";
  c.fillRect(644, 522, 64, 10); c.fillRect(644, 540, 80, 10);
  PM.fence(c, 360, 502, 280, 0.92);
  PM.signBoard(c, 500, 478, 270, 38, "BIANGLALA", "#14605f");
  // The red scarf snagged on the support strut — visible until rescued.
  if (!st || !st.flags || !st.flags.scarfTaken) {
    var sway = Math.sin(t * 2.2) * 7;
    c.fillStyle = "#c22e3e";
    c.beginPath();
    c.moveTo(648, 330);
    c.quadraticCurveTo(676 + sway, 356, 664 + sway, 402);
    c.quadraticCurveTo(650, 380, 640, 348);
    c.closePath(); c.fill();
    c.fillStyle = "#e8452c";
    c.beginPath(); c.ellipse(646, 332, 13, 8, 0.5, 0, Math.PI * 2); c.fill();
    PM.glow(c, 654, 362, 44, "rgba(232,69,44,0.8)", 0.30);
  }
  // Ticket kiosk and control lever, right.
  PM.stall(c, 842, 526, 300, 252, t, { goods: "toys", awningA: "#14605f", sign: "TIKET BIANGLALA", cloth: "#1f8a8a" });
  c.fillStyle = "#3a2158";
  PM.rr(c, 788, 446, 70, 98, 8); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  PM.rr(c, 788, 446, 70, 98, 8); c.stroke();
  c.strokeStyle = "#c9c9d4"; c.lineWidth = 6;
  var leverTilt = (st && st.wheelStopped) ? 0.5 : -0.4;
  c.beginPath(); c.moveTo(823, 476);
  c.lineTo(823 + Math.sin(leverTilt) * 40, 476 - Math.cos(leverTilt) * 40); c.stroke();
  c.fillStyle = "#e8452c";
  c.beginPath(); c.arc(823 + Math.sin(leverTilt) * 42, 476 - Math.cos(leverTilt) * 42, 11, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 12px Georgia, serif";
  c.fillText("REM", 823, 522);
  // Height sign and a bench.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(1186, 404, 9, 138);
  PM.signBoard(c, 1190, 388, 118, 62, "24 METER", "#7a1f2b");
  c.fillStyle = PM.PAL.wood;
  c.fillRect(96, 516, 150, 12); c.fillRect(96, 492, 150, 10);
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(108, 528, 12, 30); c.fillRect(222, 528, 12, 30);
  PM.tree(c, 150, 548, 0.92, t, 5);
  PM.stringLights(c, 20, 230, 330, 196, 48, 9, t, 37);
  PM.stringLights(c, 820, 180, 1264, 220, 52, 11, t, 41);
  PM.crowd(c, t, 61, 510, 4, 22);
  PM.fireflies(c, t, 73, [80, 380, 240, 120]);
};

// 6. The fortune teller's tent from outside, moon-and-stars bunting.
PM.sceneTent = function (c, t, st) {
  PM.paintSky(c, t, 47);
  PM.paintHills(c, 448, 47);
  PM.farFair(c, t, 48, 1180);
  PM.paintGround(c, 448, [[640, 552, 360, 0.40], [170, 536, 170], [1110, 538, 180]], 47);
  PM.tree(c, 138, 550, 1.02, t, 9);
  PM.tree(c, 1152, 552, 0.94, t, 13);
  // The tent.
  PM.tent(c, 368, 548, 544, 402, t, { colourA: "#5b2a86", colourB: "#8a4fb5" });
  // Moon-and-star bunting across the front.
  c.strokeStyle = "rgba(240,220,190,0.6)"; c.lineWidth = 2.2;
  c.beginPath();
  for (var i = 0; i <= 30; i++) {
    var u = i / 30, bx = 400 + u * 480, by = 300 + Math.sin(u * Math.PI) * 52;
    if (i === 0) c.moveTo(bx, by); else c.lineTo(bx, by);
  }
  c.stroke();
  for (var k = 0; k < 9; k++) {
    var u2 = (k + 0.5) / 9, px = 400 + u2 * 480, py = 300 + Math.sin(u2 * Math.PI) * 52;
    c.fillStyle = k % 2 ? PM.PAL.gold : "#7fe0d4";
    if (k % 2) { // star
      c.beginPath();
      for (var sp = 0; sp < 10; sp++) {
        var sa = sp * Math.PI / 5 - Math.PI / 2, sr = sp % 2 ? 6 : 13;
        var sx = px + Math.cos(sa) * sr, sy = py + 16 + Math.sin(sa) * sr;
        if (sp === 0) c.moveTo(sx, sy); else c.lineTo(sx, sy);
      }
      c.closePath(); c.fill();
    } else { // crescent
      c.beginPath(); c.arc(px, py + 16, 11, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#3a1d52";
      c.beginPath(); c.arc(px + 5, py + 13, 9.4, 0, Math.PI * 2); c.fill();
    }
  }
  PM.signBoard(c, 640, 252, 400, 48, "MBAK WULAN · PERAMAL", "#2e1450");
  // A-frame sign by the door.
  c.fillStyle = "#241133";
  c.beginPath();
  c.moveTo(880, 548); c.lineTo(916, 452); c.lineTo(952, 548);
  c.closePath(); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3; c.stroke();
  c.fillStyle = "#fdf0cd";
  c.beginPath(); c.arc(916, 492, 15, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#241133";
  c.beginPath(); c.arc(923, 488, 12.6, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 13.5px Georgia, serif";
  c.fillText("NASIB", 916, 526); c.fillText("ANDA?", 916, 543);
  // Offering table with incense smoke, left of the door.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(430, 500, 96, 10); c.fillRect(440, 510, 10, 38); c.fillRect(506, 510, 10, 38);
  c.fillStyle = "#c94f6d";
  c.beginPath(); c.ellipse(458, 494, 20, 9, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#f2b33d";
  c.beginPath(); c.ellipse(496, 492, 16, 8, 0, 0, Math.PI * 2); c.fill();
  PM.steam(c, 478, 484, t, 0.3);
  PM.lantern(c, 548, 430, 19, "#8a4fb5", t, 2);
  PM.lantern(c, 734, 430, 19, "#8a4fb5", t, 6);
  PM.stringLights(c, 30, 210, 430, 176, 54, 10, t, 43);
  PM.stringLights(c, 856, 176, 1256, 216, 54, 10, t, 47);
  PM.fireflies(c, t, 79, [70, 360, 300, 140]);
  PM.fireflies(c, t, 83, [900, 360, 300, 140]);
};

// 7. Inside the fortune teller's tent: drapes, crystal ball, tarot spread.
PM.sceneTentIn = function (c, t, st) {
  // Draped canvas walls in deep violet with gold stars.
  PM.gradRect(c, 0, 0, PM.W, PM.SCENE_H, [[0, "#2e1450"], [0.6, "#3d1a63"], [1, "#241038"]]);
  var rnd = PM.rng(97);
  for (var i = 0; i < 90; i++) {
    c.globalAlpha = 0.25 + rnd() * 0.5;
    c.fillStyle = PM.PAL.goldSoft;
    var sx = rnd() * PM.W, sy = rnd() * 430;
    c.beginPath(); c.arc(sx, sy, 1.6 + rnd() * 2.2, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  // Hanging drape swags.
  for (var d = 0; d < 5; d++) {
    c.fillStyle = d % 2 ? "rgba(91,42,134,0.85)" : "rgba(122,31,43,0.8)";
    c.beginPath();
    c.moveTo(d * 256 - 30, 0);
    c.quadraticCurveTo(d * 256 + 128, 128, d * 256 + 286, 0);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(242,179,61,0.7)"; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(d * 256 - 30, 2);
    c.quadraticCurveTo(d * 256 + 128, 130, d * 256 + 286, 2);
    c.stroke();
  }
  // A great moon tapestry behind the reading table.
  PM.glow(c, 640, 268, 230, "rgba(160,130,230,0.85)", 0.30);
  c.fillStyle = "#3d1a63";
  c.beginPath(); c.arc(640, 268, 148, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(242,179,61,0.75)"; c.lineWidth = 3.4;
  c.beginPath(); c.arc(640, 268, 148, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(640, 268, 132, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#fdf0cd";
  c.beginPath(); c.arc(640, 258, 72, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#3d1a63";
  c.beginPath(); c.arc(672, 240, 62, 0, Math.PI * 2); c.fill();
  c.fillStyle = PM.PAL.goldSoft;
  for (var ts = 0; ts < 14; ts++) {
    var ta = ts * Math.PI * 2 / 14 + 0.2;
    var tx = 640 + Math.cos(ta) * 118, ty = 268 + Math.sin(ta) * 118;
    c.beginPath();
    for (var sp2 = 0; sp2 < 10; sp2++) {
      var sa2 = sp2 * Math.PI / 5 - Math.PI / 2, sr2 = sp2 % 2 ? 3.4 : 8;
      var sx2 = tx + Math.cos(sa2) * sr2, sy2 = ty + Math.sin(sa2) * sr2;
      if (sp2 === 0) c.moveTo(sx2, sy2); else c.lineTo(sx2, sy2);
    }
    c.closePath(); c.fill();
  }
  // Carpet floor with a woven medallion.
  PM.gradRect(c, 0, 452, PM.W, PM.SCENE_H - 452, [[0, "#5e1f38"], [1, "#38122a"]]);
  c.strokeStyle = "rgba(242,179,61,0.5)"; c.lineWidth = 3;
  c.beginPath(); c.ellipse(640, 540, 330, 46, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(640, 540, 240, 32, 0, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "rgba(242,179,61,0.35)";
  for (var m = 0; m < 12; m++) {
    var ma = m * Math.PI / 6;
    c.beginPath();
    c.ellipse(640 + Math.cos(ma) * 285, 540 + Math.sin(ma) * 39, 9, 4.6, ma, 0, Math.PI * 2);
    c.fill();
  }
  // The reading table with cloth, crystal ball and tarot spread.
  PM.glow(c, 640, 400, 300, "rgba(150,110,230,0.85)", 0.30);
  c.fillStyle = "#3a1a5e";
  c.beginPath();
  c.moveTo(452, 452); c.lineTo(828, 452); c.lineTo(868, 548); c.lineTo(412, 548);
  c.closePath(); c.fill();
  c.fillStyle = "#4a2478";
  c.beginPath(); c.ellipse(640, 452, 192, 26, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
  c.beginPath(); c.ellipse(640, 452, 192, 26, 0, 0, Math.PI * 2); c.stroke();
  // Crystal ball on a brass stand, mist swirling inside.
  PM.glow(c, 640, 372, 96, "rgba(160,220,240,0.9)", 0.5);
  var bg3 = c.createRadialGradient(622, 352, 8, 640, 372, 52);
  bg3.addColorStop(0, "rgba(255,255,255,0.95)");
  bg3.addColorStop(0.45, "rgba(150,200,230,0.75)");
  bg3.addColorStop(1, "rgba(80,90,180,0.85)");
  c.fillStyle = bg3;
  c.beginPath(); c.arc(640, 372, 50, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(220,245,255,0.85)"; c.lineWidth = 3.4;
  c.beginPath(); c.arc(640, 372, 40, t * 0.7, t * 0.7 + 2.1); c.stroke();
  c.beginPath(); c.arc(640, 372, 27, -t * 0.9 + 2, -t * 0.9 + 4.4); c.stroke();
  c.fillStyle = "#c9973f";
  c.beginPath(); c.ellipse(640, 428, 42, 11, 0, 0, Math.PI * 2); c.fill();
  c.fillRect(628, 428, 24, 16);
  // Tarot cards fanned on the cloth.
  for (var tc = 0; tc < 5; tc++) {
    c.save();
    c.translate(492 + tc * 34, 452);
    c.rotate(-0.34 + tc * 0.17);
    c.fillStyle = tc === 2 ? "#241243" : "#3d1a63";
    PM.rr(c, -17, -27, 34, 54, 5); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.2;
    PM.rr(c, -13.4, -23.4, 26.8, 46.8, 4); c.stroke();
    c.fillStyle = PM.PAL.goldSoft;
    c.beginPath(); c.arc(0, -6, 6.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = tc === 2 ? "#241243" : "#3d1a63";
    c.beginPath(); c.arc(3, -8.4, 5.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  // Candles either side, flames dancing.
  [452, 828].forEach(function (cx2, ci) {
    c.fillStyle = "#f3e2c2";
    PM.rr(c, cx2 - 11, 404, 22, 52, 5); c.fill();
    c.fillStyle = "#e0cba0";
    c.beginPath(); c.ellipse(cx2, 406, 11, 4.6, 0, 0, Math.PI * 2); c.fill();
    var fl = Math.sin(t * 9 + ci * 2.7) * 2.6;
    PM.glow(c, cx2 + fl * 0.4, 388, 46, "rgba(255,196,110,0.95)", 0.55);
    c.fillStyle = "#ffb35c";
    c.beginPath(); c.ellipse(cx2 + fl * 0.4, 390, 6.4, 13, fl * 0.04, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fff6da";
    c.beginPath(); c.ellipse(cx2 + fl * 0.4, 394, 3.2, 7, 0, 0, Math.PI * 2); c.fill();
  });
  // Hanging charms and a shelf of potion bottles, left.
  c.strokeStyle = "rgba(240,220,190,0.55)"; c.lineWidth = 2;
  for (var ch = 0; ch < 6; ch++) {
    var chx = 120 + ch * 52, chy = 120 + (ch % 3) * 44;
    c.beginPath(); c.moveTo(chx, 60); c.lineTo(chx, chy); c.stroke();
    c.fillStyle = ch % 2 ? PM.PAL.gold : "#7fe0d4";
    c.beginPath(); c.arc(chx, chy + 10, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#2e1450";
    c.beginPath(); c.arc(chx + 3.6, chy + 7, 6.6, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(84, 356, 220, 9); c.fillRect(84, 286, 220, 9);
  var potionCols = ["#7fe0d4", "#f2798f", "#a8e063", "#f2b33d", "#8a4fb5", "#4f9db5"];
  for (var pb = 0; pb < 6; pb++) {
    var px2 = 112 + pb * 36, py2 = pb % 2 ? 356 : 286;
    c.fillStyle = potionCols[pb];
    PM.rr(c, px2 - 11, py2 - 34, 22, 34, 7); c.fill();
    c.fillRect(px2 - 4.4, py2 - 44, 8.8, 12);
    c.fillStyle = "rgba(255,255,255,0.55)";
    c.fillRect(px2 - 8, py2 - 30, 4.6, 24);
    PM.glow(c, px2, py2 - 17, 26, "rgba(255,220,170,0.8)", 0.22);
  }
  // Curtained doorway, right, light leaking under it.
  c.fillStyle = "#1d0c36";
  PM.rr(c, 1078, 268, 130, 284, 60); c.fill();
  c.fillStyle = "rgba(255,190,100,0.5)";
  c.fillRect(1090, 540, 106, 6);
  c.fillStyle = "#5b2a86";
  c.beginPath();
  c.moveTo(1078, 552); c.quadraticCurveTo(1106, 400, 1096, 276);
  c.lineTo(1136, 268); c.quadraticCurveTo(1122, 420, 1130, 552);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(1208, 552); c.quadraticCurveTo(1180, 400, 1190, 276);
  c.lineTo(1150, 268); c.quadraticCurveTo(1164, 420, 1156, 552);
  c.closePath(); c.fill();
  PM.lantern(c, 1006, 300, 22, "#8a4fb5", t, 4);
  PM.lantern(c, 300, 210, 20, PM.PAL.lanternPink, t, 8);
};

// 8. The haunted house facade: crooked towers, glowing windows, a grinning sign.
PM.sceneHaunted = function (c, t, st) {
  PM.paintSky(c, t, 53);
  PM.paintHills(c, 448, 53);
  PM.farFair(c, t, 54, 0);
  PM.paintGround(c, 448, [[640, 554, 340, 0.30], [170, 538, 160], [1110, 540, 170]], 53);
  // Dead trees framing the house.
  [[120, 1], [1160, -1]].forEach(function (tree) {
    c.save();
    c.translate(tree[0], 552); c.scale(tree[1], 1);
    c.strokeStyle = "#1a0c28"; c.lineCap = "round";
    c.lineWidth = 20;
    c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(-14, -150, 8, -268); c.stroke();
    c.lineWidth = 9;
    [[8, -268, -84, -348], [8, -268, 88, -330], [2, -200, -96, -262], [4, -228, 96, -282]].forEach(function (b) {
      c.beginPath(); c.moveTo(b[0], b[1]);
      c.quadraticCurveTo((b[0] + b[2]) / 2, (b[1] + b[3]) / 2 - 26, b[2], b[3]); c.stroke();
      c.lineWidth = 5;
      c.beginPath(); c.moveTo(b[2], b[3]); c.lineTo(b[2] + (b[2] > 0 ? 34 : -34), b[3] - 30); c.stroke();
      c.lineWidth = 9;
    });
    c.restore();
  });
  // The crooked house body.
  PM.gradRect(c, 402, 252, 476, 300, [[0, "#3d2a52"], [1, "#241638"]]);
  // Plank lines.
  c.strokeStyle = "rgba(16,8,28,0.5)"; c.lineWidth = 2.4;
  for (var pl = 0; pl < 9; pl++) {
    c.beginPath(); c.moveTo(402, 284 + pl * 32); c.lineTo(878, 284 + pl * 32); c.stroke();
  }
  // Leaning towers either side.
  [[356, -0.03], [858, 0.035]].forEach(function (tw) {
    c.save();
    c.translate(tw[0] + 33, 552); c.rotate(tw[1]);
    PM.gradRect(c, -33, -330, 66, 330, [[0, "#46305e"], [1, "#281a42"]]);
    c.fillStyle = "#1d0f30";
    c.beginPath();
    c.moveTo(-46, -330); c.lineTo(0, -428); c.lineTo(46, -330);
    c.closePath(); c.fill();
    c.fillStyle = PM.PAL.lanternRed;
    c.beginPath(); c.arc(0, -428, 7, 0, Math.PI * 2); c.fill();
    // Tower window, sickly green.
    PM.glow(c, 0, -262, 52, "rgba(150,240,170,0.9)", 0.4);
    c.fillStyle = "#b8f0c0";
    PM.rr(c, -15, -288, 30, 52, 14); c.fill();
    c.strokeStyle = "#1d0f30"; c.lineWidth = 4;
    PM.rr(c, -15, -288, 30, 52, 14); c.stroke();
    c.beginPath(); c.moveTo(0, -288); c.lineTo(0, -236); c.stroke();
    c.restore();
  });
  // Main roof with a broken ridge and a weathervane bat.
  c.fillStyle = "#1d0f30";
  c.beginPath();
  c.moveTo(376, 258); c.lineTo(560, 150); c.lineTo(640, 196); c.lineTo(730, 142); c.lineTo(904, 258);
  c.closePath(); c.fill();
  c.strokeStyle = "#12081e"; c.lineWidth = 4;
  c.beginPath(); c.moveTo(640, 196); c.lineTo(640, 138); c.stroke();
  var batFlap = Math.sin(t * 7) * 7;
  c.fillStyle = "#12081e";
  c.beginPath(); c.ellipse(640, 132, 9, 6.4, 0, 0, Math.PI * 2); c.fill();
  c.beginPath();
  c.moveTo(632, 130); c.quadraticCurveTo(606, 116 - batFlap, 590, 132 - batFlap);
  c.quadraticCurveTo(612, 134, 632, 138); c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(648, 130); c.quadraticCurveTo(674, 116 - batFlap, 690, 132 - batFlap);
  c.quadraticCurveTo(668, 134, 648, 138); c.closePath(); c.fill();
  // The grinning sign, one letter flickering.
  PM.signBoard(c, 640, 238, 380, 52, "RUMAH HANTU", "#1d3a2a");
  if (Math.sin(t * 13) > 0.55) {
    c.fillStyle = "rgba(20,40,28,0.85)";
    c.fillRect(748, 218, 30, 40);
  }
  // Windows: one with a passing shadow, one boarded.
  PM.glow(c, 500, 356, 84, "rgba(255,190,100,0.9)", 0.42);
  c.fillStyle = "#ffd98a";
  PM.rr(c, 462, 310, 76, 94, 10); c.fill();
  var shadowX = 462 + ((t * 26) % 150) - 40;
  c.fillStyle = "rgba(30,16,40,0.82)";
  c.beginPath(); c.arc(shadowX, 348, 17, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(shadowX, 392, 21, 24, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#1d0f30"; c.lineWidth = 5;
  PM.rr(c, 462, 310, 76, 94, 10); c.stroke();
  c.beginPath(); c.moveTo(500, 310); c.lineTo(500, 404); c.stroke();
  c.beginPath(); c.moveTo(462, 357); c.lineTo(538, 357); c.stroke();
  c.fillStyle = "#241638";
  PM.rr(c, 742, 310, 76, 94, 10); c.fill();
  c.strokeStyle = PM.PAL.woodDark; c.lineWidth = 11;
  c.beginPath(); c.moveTo(736, 322); c.lineTo(824, 392); c.stroke();
  c.beginPath(); c.moveTo(824, 322); c.lineTo(736, 392); c.stroke();
  // Arched door with a ghostly knocker and steps.
  PM.gradRect(c, 586, 392, 108, 160, [[0, "#2e4a3a"], [1, "#16281e"]]);
  c.beginPath(); c.arc(640, 392, 54, Math.PI, 0); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
  c.beginPath(); c.arc(640, 392, 54, Math.PI, 0); c.stroke();
  c.beginPath(); c.moveTo(586, 392); c.lineTo(586, 552); c.moveTo(694, 392); c.lineTo(694, 552); c.stroke();
  c.fillStyle = "#e8f2e8";
  c.beginPath(); c.arc(640, 446, 15, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#16281e";
  c.beginPath(); c.arc(634, 443, 3.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(646, 443, 3.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(640, 454, 4.4, 6, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 4;
  c.beginPath(); c.arc(640, 472, 11, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#3a2a4a";
  c.fillRect(572, 552, 136, 12); c.fillRect(556, 564, 168, 12);
  // Ticket window and price board.
  PM.signBoard(c, 470, 472, 168, 36, "MASUK 5 RIBU", "#3a2158");
  PM.lantern(c, 560, 420, 17, "#a8e063", t, 3);
  PM.lantern(c, 722, 420, 17, "#a8e063", t, 7);
  // Crooked fence and pumpkins.
  PM.fence(c, 60, 574, 330, 1.05);
  PM.fence(c, 892, 574, 330, 1.05);
  [[452, 566, 26], [838, 570, 21], [884, 560, 16]].forEach(function (pk, pi) {
    c.fillStyle = "#e87a2c";
    c.beginPath(); c.ellipse(pk[0], pk[1], pk[2], pk[2] * 0.82, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "rgba(140,70,20,0.7)"; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(pk[0], pk[1], pk[2] * 0.55, pk[2] * 0.8, 0, 0, Math.PI * 2); c.stroke();
    c.fillStyle = "#2e6b46";
    c.fillRect(pk[0] - 3.4, pk[1] - pk[2] * 0.82 - 9, 6.8, 10);
    if (pi === 0) { // carved grin, lit from inside
      PM.glow(c, pk[0], pk[1], 44, "rgba(255,170,80,0.9)", 0.45);
      c.fillStyle = "#ffe9b0";
      c.beginPath(); c.moveTo(pk[0] - 12, pk[1] - 6); c.lineTo(pk[0] - 4, pk[1] - 13); c.lineTo(pk[0] - 2, pk[1] - 4); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(pk[0] + 12, pk[1] - 6); c.lineTo(pk[0] + 4, pk[1] - 13); c.lineTo(pk[0] + 2, pk[1] - 4); c.closePath(); c.fill();
      c.beginPath();
      c.moveTo(pk[0] - 13, pk[1] + 7);
      c.quadraticCurveTo(pk[0], pk[1] + 16, pk[0] + 13, pk[1] + 7);
      c.quadraticCurveTo(pk[0], pk[1] + 11, pk[0] - 13, pk[1] + 7);
      c.fill();
    }
  });
  // Low mist drifting across the yard.
  c.fillStyle = "rgba(200,215,230,0.13)";
  for (var mi = 0; mi < 6; mi++) {
    var mx = ((mi * 263 + t * 17) % 1420) - 70;
    c.beginPath(); c.ellipse(mx, 540 + (mi % 3) * 16, 150, 17, 0, 0, Math.PI * 2); c.fill();
  }
  PM.stringLights(c, 40, 196, 420, 240, 40, 9, t, 53);
  PM.stringLights(c, 862, 240, 1244, 200, 40, 9, t, 59);
};

// 9. Inside the haunted house: the mirror room. Three tilting mirrors bounce a
// lamplight beam onto the portrait; the engine owns the mirror angles in state.
PM.sceneHauntedIn = function (c, t, st) {
  PM.gradRect(c, 0, 0, PM.W, PM.SCENE_H, [[0, "#17102a"], [0.65, "#211638"], [1, "#120a20"]]);
  // Peeling wallpaper stripes and wainscot.
  for (var i = 0; i < 16; i++) {
    c.fillStyle = i % 2 ? "rgba(70,48,96,0.35)" : "rgba(46,30,70,0.35)";
    c.fillRect(i * 80, 0, 40, 452);
  }
  c.fillStyle = "#2c1c40";
  c.fillRect(0, 420, PM.W, 34);
  c.fillStyle = PM.PAL.gold;
  c.globalAlpha = 0.4; c.fillRect(0, 418, PM.W, 3); c.globalAlpha = 1;
  // Floorboards in perspective.
  PM.gradRect(c, 0, 454, PM.W, PM.SCENE_H - 454, [[0, "#33204a"], [1, "#1a0f2c"]]);
  c.strokeStyle = "rgba(10,5,18,0.65)"; c.lineWidth = 2.4;
  for (var fb = 0; fb < 12; fb++) {
    c.beginPath(); c.moveTo(fb * 128 - 60, 454); c.lineTo(fb * 150 - 130, PM.SCENE_H); c.stroke();
  }
  // Cobwebs in the corners.
  c.strokeStyle = "rgba(230,235,245,0.4)"; c.lineWidth = 1.6;
  [[0, 0, 1, 1], [PM.W, 0, -1, 1]].forEach(function (corner) {
    for (var wI = 1; wI <= 4; wI++) {
      c.beginPath();
      c.arc(corner[0], corner[1], wI * 34, corner[2] > 0 ? 0 : Math.PI * 0.5, corner[2] > 0 ? Math.PI * 0.5 : Math.PI);
      c.stroke();
    }
    for (var sp = 0; sp < 5; sp++) {
      var sa = sp * Math.PI / 8;
      c.beginPath(); c.moveTo(corner[0], corner[1]);
      c.lineTo(corner[0] + corner[2] * Math.cos(sa) * 140, corner[1] + Math.sin(sa) * 140);
      c.stroke();
    }
  });
  // The great portrait of the house's founder, eyes that follow.
  var px = 1010, py = 96, pw = 196, ph = 248;
  c.fillStyle = "#6e4a1e";
  PM.rr(c, px - 10, py - 10, pw + 20, ph + 20, 8); c.fill();
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
  PM.rr(c, px - 4, py - 4, pw + 8, ph + 8, 6); c.stroke();
  PM.gradRect(c, px, py, pw, ph, [[0, "#3d2a52"], [1, "#1d1230"]]);
  var lit = st && st.flags && st.flags.portraitLit;
  if (lit) PM.glow(c, px + pw / 2, py + ph / 2, 190, "rgba(255,230,170,0.95)", 0.55);
  // Founder: stern lady with a tall collar.
  c.fillStyle = lit ? "#5e2a4a" : "#3a1d34";
  c.beginPath();
  c.moveTo(px + 34, py + ph); c.quadraticCurveTo(px + 44, py + 150, px + 78, py + 140);
  c.lineTo(px + 118, py + 140); c.quadraticCurveTo(px + 152, py + 150, px + 162, py + ph);
  c.closePath(); c.fill();
  c.fillStyle = lit ? "#e8c39a" : "#a98a72";
  c.beginPath(); c.ellipse(px + 98, py + 96, 34, 42, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#241133";
  c.beginPath(); c.ellipse(px + 98, py + 58, 40, 26, 0, Math.PI, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(px + 98, py + 34, 17, 0, Math.PI * 2); c.fill();
  var lookX = st && st.sariX ? PM.clamp((st.sariX - 640) / 640, -1, 1) * 4.4 : 0;
  c.fillStyle = "#22122e";
  c.beginPath(); c.ellipse(px + 85 + lookX, py + 94, 4.4, 5.6, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(px + 111 + lookX, py + 94, 4.4, 5.6, 0, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "#5e3a4a"; c.lineWidth = 3;
  c.beginPath(); c.arc(px + 98, py + 122, 11, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
  if (lit) { // the revealed inscription under the portrait
    c.fillStyle = "#ffe9b0"; c.textAlign = "center";
    c.font = "bold 19px Georgia, serif";
    c.fillText("12 · 07", px + 98, py + ph - 34);
    c.font = "italic 14.5px Georgia, serif";
    c.fillText("the day we were born", px + 98, py + ph - 13);
  }
  // A fixed oil lamp on a stand, left — the beam source.
  c.strokeStyle = "#2c1a0e"; c.lineWidth = 7;
  c.beginPath(); c.moveTo(196, 548); c.lineTo(196, 402); c.stroke();
  c.beginPath(); c.moveTo(168, 548); c.lineTo(196, 512); c.lineTo(224, 548); c.stroke();
  PM.lantern(c, 196, 372, 27, PM.PAL.goldSoft, t, 2);
  // Three tilting mirrors on stands. Angles come from state (0,1,2 steps).
  var mirrors = (st && st.mirrors) || [0, 0, 0];
  var mirrorPos = [[430, 430], [640, 392], [838, 430]];
  // The light beam, bouncing mirror to mirror when aligned.
  var beamPts = [[222, 368]];
  var aligned = st && st.flags && st.flags.mirrorsAligned;
  for (var mi = 0; mi < 3; mi++) beamPts.push([mirrorPos[mi][0], mirrorPos[mi][1] - 66]);
  beamPts.push(aligned ? [px + 60, py + 150] : [906, 300]);
  c.save();
  c.globalCompositeOperation = "lighter";
  c.strokeStyle = "rgba(255,230,170,0.30)"; c.lineWidth = 13; c.lineCap = "round";
  c.beginPath();
  beamPts.forEach(function (pt, pi) { if (pi === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
  c.stroke();
  c.strokeStyle = "rgba(255,246,218,0.85)"; c.lineWidth = 4;
  c.beginPath();
  beamPts.forEach(function (pt, pi) { if (pi === 0) c.moveTo(pt[0], pt[1]); else c.lineTo(pt[0], pt[1]); });
  c.stroke();
  c.restore();
  mirrorPos.forEach(function (mp, idx) {
    var tilt = (mirrors[idx] - 1) * 0.42;
    c.strokeStyle = "#2c1a0e"; c.lineWidth = 7;
    c.beginPath(); c.moveTo(mp[0], 552); c.lineTo(mp[0], mp[1] - 30); c.stroke();
    c.beginPath(); c.moveTo(mp[0] - 30, 552); c.lineTo(mp[0], 516); c.lineTo(mp[0] + 30, 552); c.stroke();
    c.save();
    c.translate(mp[0], mp[1] - 66); c.rotate(tilt);
    var mg = c.createLinearGradient(-34, -52, 34, 52);
    mg.addColorStop(0, "#d8ecef"); mg.addColorStop(0.5, "#8fb8c4"); mg.addColorStop(1, "#cfe4ea");
    c.fillStyle = mg;
    c.beginPath(); c.ellipse(0, 0, 36, 54, 0, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#6e4a1e"; c.lineWidth = 7; c.stroke();
    c.strokeStyle = "rgba(255,255,255,0.75)"; c.lineWidth = 4.4;
    c.beginPath(); c.moveTo(-18, 30); c.lineTo(14, -34); c.stroke();
    // A ghostly face faintly in the middle mirror.
    if (idx === 1) {
      c.fillStyle = "rgba(240,248,255,0.5)";
      c.beginPath(); c.ellipse(2, -8, 13, 17, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "rgba(40,60,80,0.65)";
      c.beginPath(); c.ellipse(-3, -12, 2.8, 4.2, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(7, -12, 2.8, 4.2, 0, 0, Math.PI * 2); c.fill();
      c.beginPath(); c.ellipse(2, 0, 3.6, 5.4, 0, 0, Math.PI * 2); c.fill();
    }
    c.restore();
    // Angle pips under each mirror.
    for (var pip = 0; pip < 3; pip++) {
      c.fillStyle = pip === mirrors[idx] ? PM.PAL.gold : "rgba(255,243,214,0.3)";
      c.beginPath(); c.arc(mp[0] - 16 + pip * 16, 566, 4.6, 0, Math.PI * 2); c.fill();
    }
  });
  // The hidden compartment under the portrait, once revealed.
  if (st && st.flags && st.flags.compartmentOpen) {
    c.fillStyle = "#120a20";
    PM.rr(c, 1032, 392, 150, 86, 8); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 3;
    PM.rr(c, 1032, 392, 150, 86, 8); c.stroke();
    PM.glow(c, 1107, 435, 80, "rgba(255,214,140,0.9)", 0.4);
    if (!st.flags.compartmentLooted) {
      PM.drawItemIcon(c, "wayang", 1072, 436, 62, t);
      PM.drawItemIcon(c, "brasskey", 1142, 436, 56, t);
    }
  }
  // A suit of armour that is probably empty. Probably.
  c.fillStyle = "#5a6474";
  c.beginPath(); c.ellipse(110, 330, 30, 44, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(110, 262, 24, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#39414e";
  c.fillRect(92, 258, 36, 7);
  c.strokeStyle = "#39414e"; c.lineWidth = 9;
  c.beginPath(); c.moveTo(84, 316); c.lineTo(62, 392); c.stroke();
  c.beginPath(); c.moveTo(136, 316); c.lineTo(158, 392); c.stroke();
  c.beginPath(); c.moveTo(96, 372); c.lineTo(92, 470); c.stroke();
  c.beginPath(); c.moveTo(124, 372); c.lineTo(128, 470); c.stroke();
  c.fillStyle = "#c22e3e";
  c.beginPath(); c.moveTo(110, 238); c.quadraticCurveTo(140, 226, 146, 252);
  c.quadraticCurveTo(124, 252, 110, 252); c.closePath(); c.fill();
  // Door back out, left edge, with light under it.
  c.fillStyle = "#241638";
  PM.rr(c, 8, 300, 84, 252, 40); c.fill();
  c.fillStyle = "rgba(255,190,100,0.45)";
  c.fillRect(16, 544, 68, 5);
  // Darkness vignette — the flashlight beam is drawn by the engine.
  var vg = c.createRadialGradient(640, 320, 240, 640, 320, 760);
  vg.addColorStop(0, "rgba(6,3,14,0)");
  vg.addColorStop(1, "rgba(6,3,14,0.55)");
  c.fillStyle = vg;
  c.fillRect(0, 0, PM.W, PM.SCENE_H);
};

// 10. Backstage: performers' caravans, prop crates, the wayang screen.
PM.sceneBackstage = function (c, t, st) {
  PM.paintSky(c, t, 59);
  PM.paintHills(c, 448, 59);
  PM.farFair(c, t, 60, 90);
  PM.paintGround(c, 448, [[330, 544, 260, 0.30], [930, 548, 320, 0.34]], 59);
  // Mbak Wulan's caravan, left, lamplit.
  PM.caravan(c, 66, 536, 430, 268, t, { colour: "#5b2a86", sign: "WULAN" });
  // Bramantyo's caravan, right, dark and padlocked.
  PM.caravan(c, 768, 540, 452, 282, t, { colour: "#241133", trim: "#b01e2e", sign: "BRAMANTYO", dark: !(st && st.flags && st.flags.caravanOpen) });
  // The padlock on his door.
  if (!st || !st.flags || !st.flags.caravanOpen) {
    var lx = 768 + 452 * 0.72, ly = 540 - 282 * 0.34;
    PM.glow(c, lx, ly, 40, "rgba(255,214,140,0.9)", 0.35);
    c.strokeStyle = "#c9c9d4"; c.lineWidth = 6;
    c.beginPath(); c.arc(lx, ly - 12, 13, Math.PI, 0); c.stroke();
    var lg = c.createLinearGradient(lx - 17, ly, lx + 17, ly);
    lg.addColorStop(0, "#8a94a4"); lg.addColorStop(0.5, "#e8eef4"); lg.addColorStop(1, "#7d8898");
    c.fillStyle = lg;
    PM.rr(c, lx - 18, ly - 12, 36, 40, 7); c.fill();
    c.fillStyle = "#241133";
    c.beginPath(); c.arc(lx, ly + 4, 5.4, 0, Math.PI * 2); c.fill();
    c.fillRect(lx - 2.6, ly + 4, 5.2, 11);
    // Four number wheels hinted on the lock face.
    c.fillStyle = "#3a3a4a";
    for (var nw = 0; nw < 4; nw++) c.fillRect(lx - 14 + nw * 7.6, ly + 19, 5.6, 7);
  }
  // The wayang shadow screen between the caravans.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(522, 330, 10, 218); c.fillRect(716, 330, 10, 218);
  PM.gradRect(c, 532, 330, 184, 150, [[0, "#f7e3b0"], [1, "#e8cba0"]]);
  PM.glow(c, 624, 405, 150, "rgba(255,200,120,0.95)", 0.5);
  c.strokeStyle = "#6e4526"; c.lineWidth = 6;
  c.strokeRect(532, 330, 184, 150);
  // Four puppet silhouettes in a row; their order is the puzzle.
  var order = (st && st.wayangOrder) || [0, 1, 2, 3];
  var solved = st && st.flags && st.flags.wayangSolved;
  order.forEach(function (puppet, slot) {
    var px = 566 + slot * 42, py = 428;
    c.save();
    c.translate(px, py);
    c.fillStyle = solved ? "#5e3a1e" : "#3a2410";
    var kind = puppet % 4;
    c.beginPath(); c.arc(0, -52, 8.6, 0, Math.PI * 2); c.fill();
    if (kind === 0) { // the king: tall crown
      c.beginPath(); c.moveTo(-7, -58); c.lineTo(0, -86); c.lineTo(7, -58); c.closePath(); c.fill();
    } else if (kind === 1) { // the hero: winged headdress
      c.beginPath(); c.moveTo(-6, -58); c.quadraticCurveTo(-24, -72, -26, -50);
      c.quadraticCurveTo(-14, -52, -6, -48); c.closePath(); c.fill();
    } else if (kind === 2) { // the servant: round belly
      c.beginPath(); c.ellipse(2, -18, 15, 19, 0, 0, Math.PI * 2); c.fill();
    } else { // the ogre: fangs and wild hair
      c.beginPath(); c.arc(0, -60, 12, Math.PI, 0); c.fill();
      c.fillStyle = "#f7e3b0";
      c.beginPath(); c.moveTo(-5, -46); c.lineTo(-2, -38); c.lineTo(1, -46); c.closePath(); c.fill();
      c.fillStyle = solved ? "#5e3a1e" : "#3a2410";
    }
    c.beginPath();
    c.moveTo(-8, -44); c.lineTo(9, -42); c.lineTo(7, 2); c.lineTo(-6, 4);
    c.closePath(); c.fill();
    c.strokeStyle = solved ? "#5e3a1e" : "#3a2410"; c.lineWidth = 5; c.lineCap = "round";
    c.beginPath(); c.moveTo(4, -36); c.quadraticCurveTo(20, -44, 23, -60); c.stroke();
    c.beginPath(); c.moveTo(-4, -34); c.quadraticCurveTo(-17, -26, -19, -12); c.stroke();
    c.beginPath(); c.moveTo(0, 3); c.lineTo(-8, 26); c.stroke();
    c.beginPath(); c.moveTo(5, 2); c.lineTo(13, 24); c.stroke();
    c.restore();
  });
  PM.signBoard(c, 624, 506, 230, 34, solved ? "THE STORY IS TOLD" : "WAYANG · URUTKAN", "#3a2158");
  // Laundry line of costumes between the caravans.
  c.strokeStyle = "rgba(240,220,190,0.6)"; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(500, 268); c.quadraticCurveTo(624, 300, 772, 264); c.stroke();
  var costumeCols = ["#e8452c", "#1f8a8a", "#f2b33d", "#8a4fb5"];
  costumeCols.forEach(function (col, ci) {
    var cx2 = 548 + ci * 58, cy2 = 282 + Math.sin(ci * 1.4) * 6;
    var sway = Math.sin(t * 1.8 + ci * 1.9) * 4;
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(cx2 - 17, cy2);
    c.lineTo(cx2 + 17, cy2);
    c.lineTo(cx2 + 21 + sway, cy2 + 56);
    c.lineTo(cx2 - 21 + sway, cy2 + 56);
    c.closePath(); c.fill();
    c.fillStyle = "rgba(255,243,214,0.55)";
    c.fillRect(cx2 - 19 + sway * 0.6, cy2 + 44, 38, 6);
  });
  // Prop crates and a coiled rope.
  PM.crates(c, 540, 556, 0.9, 37);
  PM.crates(c, 1240, 558, 0.85, 41);
  PM.stringLights(c, 30, 190, 640, 156, 58, 13, t, 61);
  PM.stringLights(c, 640, 156, 1256, 196, 58, 13, t, 67);
  PM.fireflies(c, t, 89, [480, 380, 320, 130]);
};

// 11. Inside Bramantyo's caravan: makeup mirror, costume rack, locked trunk.
PM.sceneCaravanIn = function (c, t, st) {
  PM.gradRect(c, 0, 0, PM.W, PM.SCENE_H, [[0, "#33204d"], [0.7, "#241638"], [1, "#180e2a"]]);
  // Curved caravan ceiling ribs.
  c.strokeStyle = "rgba(242,179,61,0.28)"; c.lineWidth = 5;
  for (var rib = 0; rib < 7; rib++) {
    c.beginPath();
    c.moveTo(rib * 200 - 40, 150);
    c.quadraticCurveTo(rib * 200 + 60, -60, rib * 200 + 160, 150);
    c.stroke();
  }
  // Floor rug.
  PM.gradRect(c, 0, 470, PM.W, PM.SCENE_H - 470, [[0, "#4a2440"], [1, "#2c1428"]]);
  c.strokeStyle = "rgba(242,179,61,0.45)"; c.lineWidth = 3;
  c.beginPath(); c.ellipse(640, 544, 360, 42, 0, 0, Math.PI * 2); c.stroke();
  // Round window with the fair outside.
  PM.glow(c, 150, 210, 110, "rgba(255,190,100,0.85)", 0.35);
  c.fillStyle = "#5b2358";
  c.beginPath(); c.arc(150, 210, 62, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#f08a4b";
  c.beginPath(); c.arc(150, 236, 62, 0, Math.PI); c.fill();
  c.strokeStyle = "rgba(42,21,64,0.9)"; c.lineWidth = 5;
  c.beginPath(); c.arc(178, 196, 40, 0, Math.PI * 2); c.stroke();
  c.fillStyle = "#ffd98a";
  for (var wb = 0; wb < 8; wb++) {
    var wa = t * 0.07 + wb * Math.PI / 4;
    c.beginPath(); c.arc(178 + Math.cos(wa) * 40, 196 + Math.sin(wa) * 40, 3.4, 0, Math.PI * 2); c.fill();
  }
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 7;
  c.beginPath(); c.arc(150, 210, 62, 0, Math.PI * 2); c.stroke();
  c.strokeStyle = "#8a2f45"; c.lineWidth = 12;
  c.beginPath(); c.arc(150, 210, 56, Math.PI * 1.05, Math.PI * 1.55); c.stroke();
  c.beginPath(); c.arc(150, 210, 56, Math.PI * 1.45, Math.PI * 1.95); c.stroke();
  // Makeup table with a bulb-ringed mirror, left-centre.
  c.fillStyle = "#4c2d18";
  c.fillRect(330, 428, 300, 16);
  c.fillRect(348, 444, 14, 104); c.fillRect(598, 444, 14, 104);
  PM.gradRect(c, 404, 196, 172, 232, [[0, "#b8d4dc"], [0.5, "#7fa8b8"], [1, "#a8c8d4"]]);
  c.strokeStyle = "rgba(255,255,255,0.65)"; c.lineWidth = 6;
  c.beginPath(); c.moveTo(440, 410); c.lineTo(520, 220); c.stroke();
  c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(478, 416); c.lineTo(546, 252); c.stroke();
  c.strokeStyle = "#6e4a1e"; c.lineWidth = 9;
  PM.rr(c, 400, 192, 180, 240, 14); c.stroke();
  // Bulbs around the mirror, chasing.
  for (var bi = 0; bi < 14; bi++) {
    var bu = bi / 14;
    var bx, by;
    if (bu < 0.28) { bx = 404 + bu / 0.28 * 172; by = 196; }
    else if (bu < 0.5) { bx = 576; by = 196 + (bu - 0.28) / 0.22 * 232; }
    else if (bu < 0.78) { bx = 576 - (bu - 0.5) / 0.28 * 172; by = 428; }
    else { bx = 404; by = 428 - (bu - 0.78) / 0.22 * 232; }
    var on = Math.sin(t * 5 - bi * 1.35) > -0.3;
    if (on) PM.glow(c, bx, by, 26, "rgba(255,220,160,0.95)", 0.5);
    c.fillStyle = on ? "#fff0c4" : "#8a7a62";
    c.beginPath(); c.arc(bx, by, 6.4, 0, Math.PI * 2); c.fill();
  }
  // Greasepaint pots, brushes and a clove-cigarette tin on the table.
  var potCols = ["#e8c39a", "#c22e3e", "#241133", "#f2b33d", "#1f8a8a"];
  potCols.forEach(function (col, pi) {
    c.fillStyle = col;
    c.beginPath(); c.ellipse(372 + pi * 34, 420, 13, 7.4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "rgba(255,255,255,0.4)";
    c.beginPath(); c.ellipse(368 + pi * 34, 417, 5, 2.8, 0, 0, Math.PI * 2); c.fill();
  });
  c.fillStyle = "#7a1f2b";
  PM.rr(c, 556, 404, 52, 22, 5); c.fill();
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 10.5px Georgia, serif";
  c.fillText("KRETEK", 582, 418);
  PM.steam(c, 582, 398, t, 0.8);
  // Costume rack, right: capes and tailcoats.
  c.strokeStyle = "#6e4a1e"; c.lineWidth = 7;
  c.beginPath(); c.moveTo(760, 548); c.lineTo(760, 240); c.stroke();
  c.beginPath(); c.moveTo(1052, 548); c.lineTo(1052, 240); c.stroke();
  c.beginPath(); c.moveTo(748, 240); c.lineTo(1064, 240); c.stroke();
  var rackCols = ["#241133", "#7a1f2b", "#14605f", "#5b2a86", "#b5541e"];
  rackCols.forEach(function (col, ri) {
    var rx = 796 + ri * 58, sway = Math.sin(t * 1.5 + ri * 1.7) * 3.4;
    c.strokeStyle = "#c9c9d4"; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(rx, 240); c.lineTo(rx, 258); c.stroke();
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(rx - 24, 282);
    c.quadraticCurveTo(rx, 258, rx + 24, 282);
    c.lineTo(rx + 28 + sway, 452);
    c.quadraticCurveTo(rx, 466, rx - 28 + sway, 452);
    c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.fillRect(rx - 24, 282, 48, 6);
    c.beginPath(); c.arc(rx, 330, 4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(rx, 362, 4, 0, Math.PI * 2); c.fill();
  });
  // The locked trunk under the rack — the sheath sleeps inside.
  var trunkOpen = st && st.flags && st.flags.trunkOpen;
  PM.gradRect(c, 790, 470, 230, 78, [[0, "#6e4526"], [1, "#42260f"]]);
  c.strokeStyle = "#2c1a0e"; c.lineWidth = 4;
  c.strokeRect(790, 470, 230, 78);
  c.fillStyle = "#54341a";
  c.fillRect(790, 470, 230, 16);
  [824, 905, 986].forEach(function (bandX) {
    c.fillStyle = "#3a3a44";
    c.fillRect(bandX, 466, 14, 86);
  });
  if (trunkOpen) {
    c.fillStyle = "#1d0f30";
    c.fillRect(798, 452, 214, 22);
    PM.glow(c, 905, 462, 90, "rgba(255,214,140,0.9)", 0.45);
    if (!st.flags.sheathTaken) PM.drawItemIcon(c, "sheath", 905, 452, 58, t);
  } else {
    c.fillStyle = PM.PAL.gold;
    PM.rr(c, 888, 486, 34, 30, 6); c.fill();
    c.fillStyle = "#241133";
    c.beginPath(); c.arc(905, 498, 5, 0, Math.PI * 2); c.fill();
    c.fillRect(902.6, 498, 4.8, 10);
  }
  // Show programme pinned by the door.
  c.save();
  c.translate(1136, 300); c.rotate(0.05);
  c.fillStyle = "#f0deb4";
  c.fillRect(-62, -86, 124, 172);
  c.strokeStyle = "#8a2f45"; c.lineWidth = 3.4;
  c.strokeRect(-54, -78, 108, 156);
  c.fillStyle = "#7a1f2b"; c.textAlign = "center";
  c.font = "bold 15px Georgia, serif";
  c.fillText("TONIGHT", 0, -56);
  c.font = "bold 12.5px Georgia, serif";
  c.fillText("The Great", 0, -32);
  c.fillText("BRAMANTYO", 0, -14);
  c.fillStyle = "#241133";
  c.beginPath(); c.ellipse(0, 22, 17, 21, 0, 0, Math.PI * 2); c.fill();
  c.fillRect(-13, -16, 26, 30);
  c.fillStyle = PM.PAL.gold;
  c.fillRect(-13, 6, 26, 5);
  c.fillStyle = "#5e4a2a";
  c.font = "italic bold 12px Georgia, serif";
  c.fillText("The Vanishing", 0, 56);
  c.fillText("Heirloom!", 0, 72);
  c.restore();
  // Door back out, far left.
  c.fillStyle = "#1d1230";
  PM.rr(c, 14, 316, 88, 236, 42); c.fill();
  c.fillStyle = "rgba(255,190,100,0.4)";
  c.fillRect(22, 544, 72, 5);
  PM.lantern(c, 700, 210, 20, PM.PAL.lanternRed, t, 5);
};

// 12. The river dock: moored boat, lantern post, dark water.
PM.sceneDock = function (c, t, st) {
  PM.paintSky(c, t, 67);
  PM.paintHills(c, 430, 67);
  // The river, taking the right two-thirds of the scene.
  PM.gradRect(c, 430, 430, PM.W - 430, PM.SCENE_H - 430, [[0, "#2a3a63"], [0.4, "#1d2a4d"], [1, "#121c38"]]);
  // Moon path and lantern reflections shimmering.
  var rnd = PM.rng(103);
  for (var i = 0; i < 90; i++) {
    var rx = 450 + rnd() * 800, ry = 438 + rnd() * 148;
    var wob = Math.sin(t * 2.6 + i * 1.9) * 7;
    c.globalAlpha = 0.10 + rnd() * 0.30;
    c.fillStyle = rnd() < 0.3 ? "#ffd98a" : "#a8c8e8";
    c.fillRect(rx + wob, ry, 12 + rnd() * 34, 2.4);
  }
  c.globalAlpha = 1;
  // Far bank with village lights.
  c.fillStyle = "#241638";
  c.beginPath();
  c.moveTo(430, 448);
  for (var fx = 430; fx <= PM.W; fx += 70) c.lineTo(fx, 438 - Math.sin(fx * 0.01) * 12);
  c.lineTo(PM.W, 448); c.closePath(); c.fill();
  for (var vl = 0; vl < 14; vl++) {
    var vx = 480 + vl * 56 + rnd() * 26;
    PM.glow(c, vx, 434, 20, "rgba(255,196,110,0.9)", 0.4);
    c.fillStyle = "#ffe9b0";
    c.fillRect(vx - 3, 430, 6, 7);
  }
  // The near bank and wooden jetty.
  PM.gradRect(c, 0, 430, 470, PM.SCENE_H - 430, [[0, PM.PAL.groundTop], [1, PM.PAL.groundLow]]);
  c.fillStyle = "#5e3a1e";
  c.beginPath();
  c.moveTo(330, 500); c.lineTo(830, 478); c.lineTo(850, 506); c.lineTo(340, 534);
  c.closePath(); c.fill();
  c.strokeStyle = "rgba(30,16,8,0.7)"; c.lineWidth = 3;
  for (var pl = 0; pl < 9; pl++) {
    c.beginPath();
    c.moveTo(356 + pl * 56, 498 - pl * 2.4);
    c.lineTo(364 + pl * 56, 530 - pl * 2.4);
    c.stroke();
  }
  c.fillStyle = PM.PAL.woodDark;
  [[380, 530], [560, 522], [740, 514]].forEach(function (post) {
    c.fillRect(post[0], post[1], 13, 52);
  });
  // Pak Burhan's boat moored at the jetty.
  PM.boat(c, 900, 512, 340, t);
  c.strokeStyle = "rgba(240,220,190,0.65)"; c.lineWidth = 3;
  c.beginPath(); c.moveTo(812, 492);
  c.quadraticCurveTo(760, 516, 716, 500); c.stroke();
  // The floating crate Bramantyo threw away, bobbing mid-river.
  if (!st || !st.flags || !st.flags.crateRetrieved) {
    var crateBob = Math.sin(t * 1.7 + 2) * 5;
    c.save();
    c.translate(1064, 470 + crateBob);
    c.rotate(Math.sin(t * 1.3) * 0.06);
    PM.gradRect(c, -34, -26, 68, 52, [[0, PM.PAL.woodLight], [1, PM.PAL.woodDark]]);
    c.strokeStyle = "rgba(40,20,10,0.75)"; c.lineWidth = 3;
    c.strokeRect(-34, -26, 68, 52);
    c.beginPath(); c.moveTo(-34, -26); c.lineTo(34, 26);
    c.moveTo(34, -26); c.lineTo(-34, 26); c.stroke();
    c.restore();
    c.strokeStyle = "rgba(190,220,240,0.55)"; c.lineWidth = 2.4;
    c.beginPath(); c.ellipse(1064, 502 + crateBob * 0.4, 52 + Math.sin(t * 2.2) * 6, 8, 0, 0, Math.PI * 2); c.stroke();
  }
  // Lantern post and rope coil on the jetty.
  c.fillStyle = PM.PAL.woodDark;
  c.fillRect(676, 372, 10, 128);
  c.fillRect(676, 372, 44, 9);
  PM.lantern(c, 712, 404, 20, PM.PAL.goldSoft, t, 6);
  if (!st || !st.flags || !st.flags.ropeTaken) {
    PM.drawItemIcon(c, "rope", 612, 502, 58, t);
  }
  if (!st || !st.flags || !st.flags.hookTaken) {
    PM.drawItemIcon(c, "hook", 500, 506, 56, t);
  }
  // Crates, barrels and a fish trap on the bank.
  PM.crates(c, 150, 552, 1.05, 43);
  PM.crates(c, 292, 558, 0.85, 47);
  PM.drawCat(c, 238, 520, t);
  c.strokeStyle = "#8a6538"; c.lineWidth = 3;
  c.beginPath(); c.ellipse(398, 536, 34, 20, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(398, 536, 22, 13, 0, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.ellipse(398, 536, 10, 6, 0, 0, Math.PI * 2); c.stroke();
  PM.tree(c, 84, 546, 0.98, t, 17);
  PM.stringLights(c, 30, 206, 520, 176, 52, 11, t, 71);
  PM.fireflies(c, t, 97, [60, 360, 340, 140]);
};

// 13. The grand finale stage: curtains, spotlights, the crowd in silhouette.
PM.sceneStage = function (c, t, st) {
  PM.paintSky(c, t, 73);
  PM.paintHills(c, 448, 73);
  PM.farFair(c, t, 74, 110);
  PM.paintGround(c, 448, [[640, 560, 420, 0.30]], 73);
  // Stage platform and apron.
  PM.gradRect(c, 196, 452, 888, 30, [[0, "#6e3f2a"], [1, "#42260f"]]);
  c.fillStyle = "#8a2f45";
  c.fillRect(196, 452, 888, 9);
  c.fillStyle = "#2c1a0e";
  c.fillRect(216, 482, 16, 66); c.fillRect(1048, 482, 16, 66);
  // Backdrop flat: painted night-market skyline with a moon.
  PM.gradRect(c, 268, 128, 744, 326, [[0, "#2c1847"], [0.7, "#5b2358"], [1, "#8a3a4e"]]);
  c.fillStyle = "#fdf0cd";
  c.beginPath(); c.arc(880, 196, 34, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#2c1847";
  c.beginPath(); c.arc(894, 188, 30, 0, Math.PI * 2); c.fill();
  c.strokeStyle = "rgba(255,217,138,0.85)"; c.lineWidth = 4;
  c.beginPath(); c.arc(392, 262, 74, 0, Math.PI * 2); c.stroke();
  for (var bs = 0; bs < 8; bs++) {
    var ba = t * 0.06 + bs * Math.PI / 4;
    c.beginPath(); c.moveTo(392, 262);
    c.lineTo(392 + Math.cos(ba) * 74, 262 + Math.sin(ba) * 74); c.stroke();
    c.fillStyle = "#ffd98a";
    c.beginPath(); c.arc(392 + Math.cos(ba) * 74, 262 + Math.sin(ba) * 74, 4.6, 0, Math.PI * 2); c.fill();
  }
  c.fillStyle = "rgba(29,15,48,0.9)";
  for (var bt = 0; bt < 7; bt++) {
    var tx = 292 + bt * 104;
    c.beginPath();
    c.moveTo(tx, 454); c.lineTo(tx + 44, 386 - (bt % 3) * 16); c.lineTo(tx + 88, 454);
    c.closePath(); c.fill();
  }
  c.fillStyle = PM.PAL.cream; c.textAlign = "center";
  c.font = "bold 34px Georgia, 'Times New Roman', serif";
  c.shadowColor = "rgba(0,0,0,0.65)"; c.shadowBlur = 5; c.shadowOffsetY = 3;
  c.fillText("MALAM TERAKHIR", 640, 178);
  c.font = "italic bold 19px Georgia, serif";
  c.fillStyle = PM.PAL.goldSoft;
  c.fillText("the last night of the pasar malam", 640, 206);
  c.shadowBlur = 0; c.shadowOffsetY = 0;
  // Proscenium arch with chasing bulbs.
  c.fillStyle = "#3a2158";
  c.fillRect(196, 96, 44, 356); c.fillRect(1040, 96, 44, 356);
  c.fillRect(196, 96, 888, 40);
  for (var pb = 0; pb < 26; pb++) {
    var px2 = 218 + pb * 33.6, on = Math.sin(t * 6 - pb * 1.2) > 0;
    if (on) PM.glow(c, px2, 116, 24, "rgba(255,214,140,0.95)", 0.5);
    c.fillStyle = on ? "#ffe9b0" : "#6e5a72";
    c.beginPath(); c.arc(px2, 116, 6, 0, Math.PI * 2); c.fill();
  }
  [218, 1062].forEach(function (colX) {
    for (var cb = 0; cb < 9; cb++) {
      var cy2 = 156 + cb * 36, on2 = Math.sin(t * 6 - cb * 1.2 - colX) > 0;
      if (on2) PM.glow(c, colX, cy2, 22, "rgba(255,214,140,0.95)", 0.45);
      c.fillStyle = on2 ? "#ffe9b0" : "#6e5a72";
      c.beginPath(); c.arc(colX, cy2, 5.6, 0, Math.PI * 2); c.fill();
    }
  });
  PM.signBoard(c, 640, 86, 430, 44, "PANGGUNG UTAMA", "#7a1f2b");
  // Velvet curtains, tied back with gold rope.
  [[240, 1], [1040, -1]].forEach(function (curtain) {
    c.save();
    c.translate(curtain[0], 136); c.scale(curtain[1], 1);
    var cg = c.createLinearGradient(0, 0, 150, 0);
    cg.addColorStop(0, "#8a1f2e"); cg.addColorStop(0.55, "#b02a3e"); cg.addColorStop(1, "#5e1420");
    c.fillStyle = cg;
    c.beginPath();
    c.moveTo(0, 0);
    c.quadraticCurveTo(120, 60, 128, 190);
    c.quadraticCurveTo(96, 268, 44, 318);
    c.lineTo(0, 318);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(60,8,18,0.55)"; c.lineWidth = 5;
    for (var fold = 0; fold < 4; fold++) {
      c.beginPath();
      c.moveTo(16 + fold * 26, 8);
      c.quadraticCurveTo(70 + fold * 16, 150, 30 + fold * 10, 312);
      c.stroke();
    }
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 6;
    c.beginPath(); c.moveTo(4, 238); c.quadraticCurveTo(70, 262, 96, 224); c.stroke();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.moveTo(92, 222); c.lineTo(106, 222); c.lineTo(99, 252); c.closePath(); c.fill();
    c.restore();
  });
  // Valance swags across the top.
  for (var vs = 0; vs < 6; vs++) {
    c.fillStyle = vs % 2 ? "#8a1f2e" : "#a32436";
    c.beginPath();
    c.moveTo(240 + vs * 134, 136);
    c.quadraticCurveTo(307 + vs * 134, 196, 374 + vs * 134, 136);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(242,179,61,0.8)"; c.lineWidth = 3;
    c.beginPath();
    c.moveTo(240 + vs * 134, 138);
    c.quadraticCurveTo(307 + vs * 134, 198, 374 + vs * 134, 138);
    c.stroke();
  }
  // Sweeping spotlights from the wings.
  c.save();
  c.globalCompositeOperation = "lighter";
  [[268, 150, 0], [1012, 150, 2.4]].forEach(function (spot) {
    var targetX = 640 + Math.sin(t * 0.55 + spot[2]) * 210;
    var sg = c.createLinearGradient(spot[0], spot[1], targetX, 462);
    sg.addColorStop(0, "rgba(255,240,200,0.34)");
    sg.addColorStop(1, "rgba(255,240,200,0.02)");
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(spot[0], spot[1]);
    c.lineTo(targetX - 86, 462); c.lineTo(targetX + 86, 462);
    c.closePath(); c.fill();
    c.fillStyle = "rgba(255,240,200,0.20)";
    c.beginPath(); c.ellipse(targetX, 462, 96, 15, 0, 0, Math.PI * 2); c.fill();
  });
  c.restore();
  // Footlights along the apron.
  for (var fl2 = 0; fl2 < 11; fl2++) {
    var fx2 = 300 + fl2 * 68;
    PM.glow(c, fx2, 448, 34, "rgba(255,214,140,0.95)", 0.5);
    c.fillStyle = "#fff0c4";
    c.beginPath(); c.arc(fx2, 448, 6.4, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#3a3a44";
    c.beginPath(); c.ellipse(fx2, 456, 11, 5, 0, 0, Math.PI); c.fill();
  }
  // Gamelan gongs at stage left, waiting for the finale pattern.
  [[300, 392, 34], [368, 404, 26], [424, 412, 19]].forEach(function (gong) {
    c.strokeStyle = "#6e4526"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(gong[0] - gong[2] - 6, 452); c.lineTo(gong[0] - gong[2] - 6, gong[1] - gong[2] - 14); c.stroke();
    c.beginPath(); c.moveTo(gong[0] + gong[2] + 6, 452); c.lineTo(gong[0] + gong[2] + 6, gong[1] - gong[2] - 14); c.stroke();
    c.beginPath(); c.moveTo(gong[0] - gong[2] - 10, gong[1] - gong[2] - 14);
    c.lineTo(gong[0] + gong[2] + 10, gong[1] - gong[2] - 14); c.stroke();
    var gg = c.createRadialGradient(gong[0] - 8, gong[1] - 10, 4, gong[0], gong[1], gong[2]);
    gg.addColorStop(0, "#ffe9b0"); gg.addColorStop(0.6, "#c9973f"); gg.addColorStop(1, "#8a5f14");
    c.fillStyle = gg;
    c.beginPath(); c.arc(gong[0], gong[1], gong[2], 0, Math.PI * 2); c.fill();
    c.fillStyle = "#8a5f14";
    c.beginPath(); c.arc(gong[0], gong[1], gong[2] * 0.30, 0, Math.PI * 2); c.fill();
  });
  PM.stringLights(c, 24, 240, 220, 210, 40, 8, t, 79);
  PM.stringLights(c, 1064, 210, 1258, 244, 40, 8, t, 83);
};

// Foregrounds painted over the characters: the finale audience, dock reeds.
PM.paintForeground = function (c, sceneId, t) {
  if (sceneId === "stage") {
    var rnd = PM.rng(131);
    for (var row = 0; row < 2; row++) {
      var baseY = 612 + row * 44;
      for (var i = 0; i < 17; i++) {
        var x = 26 + i * 76 + rnd() * 30 + row * 34;
        var bob = Math.sin(t * 2.4 + i * 1.8 + row) * 3;
        var s = 0.9 + row * 0.34;
        c.fillStyle = row ? "rgba(14,6,24,0.96)" : "rgba(22,10,36,0.92)";
        c.beginPath(); c.arc(x, baseY - 40 * s + bob, 17 * s, 0, Math.PI * 2); c.fill();
        c.beginPath();
        c.moveTo(x - 26 * s, baseY + 26);
        c.quadraticCurveTo(x - 24 * s, baseY - 22 * s + bob, x, baseY - 24 * s + bob);
        c.quadraticCurveTo(x + 24 * s, baseY - 22 * s + bob, x + 26 * s, baseY + 26);
        c.closePath(); c.fill();
        if ((i + row) % 5 === 2) { // a raised hand, waving
          c.strokeStyle = row ? "rgba(14,6,24,0.96)" : "rgba(22,10,36,0.92)";
          c.lineWidth = 9 * s; c.lineCap = "round";
          c.beginPath(); c.moveTo(x + 20 * s, baseY - 16 * s);
          c.lineTo(x + 34 * s + Math.sin(t * 5 + i) * 6, baseY - 56 * s + bob);
          c.stroke();
        }
      }
    }
  } else if (sceneId === "dock") {
    c.strokeStyle = "rgba(20,40,34,0.9)"; c.lineCap = "round";
    var rnd2 = PM.rng(137);
    for (var r = 0; r < 26; r++) {
      var rx = 1150 + rnd2() * 124, rh = 60 + rnd2() * 90;
      c.lineWidth = 3.4 + rnd2() * 2.4;
      c.beginPath(); c.moveTo(rx, PM.SCENE_H);
      c.quadraticCurveTo(rx + Math.sin(t * 1.4 + r) * 7, PM.SCENE_H - rh * 0.6,
                         rx + Math.sin(t * 1.4 + r + 0.6) * 12, PM.SCENE_H - rh);
      c.stroke();
    }
  }
};

// Scene dispatcher used by the engine's render loop.
PM.SCENE_PAINTERS = {
  gate: PM.sceneGate, foodrow: PM.sceneFoodRow, booths: PM.sceneBooths,
  carousel: PM.sceneCarousel, wheel: PM.sceneWheel, tent: PM.sceneTent,
  tentin: PM.sceneTentIn, haunted: PM.sceneHaunted, hauntedin: PM.sceneHauntedIn,
  backstage: PM.sceneBackstage, caravanin: PM.sceneCaravanIn, dock: PM.sceneDock,
  stage: PM.sceneStage
};
PM.paintScene = function (c, sceneId, t, state) {
  var painter = PM.SCENE_PAINTERS[sceneId] || PM.sceneGate;
  painter(c, t, state || {});
};
