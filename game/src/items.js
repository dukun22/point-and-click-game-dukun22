// items.js — the twenty-three things Sari can carry, each with a painted icon
// and an examine line. Combinations (flashlight + batteries, rope + boat hook,
// and more) are declared in story-data.js and resolved by the engine.
"use strict";
var PM = window.PM || (window.PM = {});

PM.ITEMS = {
  magnifier:  { name: "Magnifying glass", look: "Grandfather's brass magnifier. Nothing escapes it — not even a red thread." },
  notebook:   { name: "Detective notebook", look: "My notebook. Every clue, suspect and suspicious moustache goes in here." },
  stub:       { name: "Ticket stub No. 0712", look: "A torn ticket stub found by the empty case. Number 0712, still warm from someone's pocket." },
  thread:     { name: "Red thread", look: "A length of red silk thread, snagged on the case latch. Costume thread, not sewing thread." },
  chili:      { name: "Chili sauce bottle", look: "Bu Lastri's famous sambal. One drop could wake the ferris wheel." },
  coin:       { name: "Old coin", look: "A heavy old coin with a wayang dancer on it. The thief paid for satay with this." },
  dart:       { name: "Balloon dart", look: "Rudi's best dart. Perfectly balanced, slightly smug about it." },
  flashlight: { name: "Flashlight (no batteries)", look: "A sturdy flashlight from Rudi's prize shelf. Dead as a doornail without batteries." },
  batteries:  { name: "Batteries", look: "Two fat batteries, dropped near the carousel. Still good, by the weight of them." },
  torch:      { name: "Lit flashlight", look: "Now we're talking. A bright, honest beam for dark haunted houses." },
  scarf:      { name: "Red silk scarf", look: "A magician's red silk scarf, rescued from the bianglala. The thread matches exactly." },
  tarot:      { name: "Tarot card: The Moon", look: "Mbak Wulan's card. The Moon: things are not what they seem, and mirrors lie politely." },
  mirror:     { name: "Mirror shard", look: "A shard from the haunted house. It catches light and throws it wherever I point." },
  wayang:     { name: "Wayang puppet", look: "A leather shadow puppet of a clever servant. He looks like he knows the story order." },
  poster:     { name: "Poster scrap", look: "A scrap of an old poster: 'Pasar Malam Nusantara — since 12.07.1971'. The market's birthday." },
  brasskey:   { name: "Brass key", look: "A small brass key from the haunted house compartment. Trunk-sized, I'd say." },
  rope:       { name: "Coil of rope", look: "Good river rope. Pak Burhan says it has pulled in everything except regrets." },
  hook:       { name: "Boat hook", look: "A long boat hook. Too short alone, but with rope it could fish the whole river." },
  grapple:    { name: "Rope and hook", look: "Rope tied to the boat hook. Now I can fish for whatever Bramantyo threw away." },
  crackers:   { name: "Firecrackers", look: "A string of firecrackers from the river crate. Loud, festive, and very distracting." },
  pass:       { name: "Performer's pass", look: "Mbak Wulan's old performer's pass. Backstage doors open for this." },
  sheath:     { name: "Empty keris sheath", look: "The carved sheath of the Keris Naga Api, hidden in Bramantyo's trunk. Empty. For now." },
  keris:      { name: "Keris Naga Api", look: "Grandfather's keris, its wavy blade catching the lantern light. Home at last." }
};

// Draw an item icon centred in a box of the given size at (cx, cy).
PM.drawItemIcon = function (c, id, cx, cy, size, t) {
  c.save();
  c.translate(cx, cy);
  var u = size / 64;
  c.scale(u, u);
  c.lineCap = "round"; c.lineJoin = "round";
  if (id === "magnifier") {
    PM.glow(c, -6, -8, 30, "rgba(190,230,240,0.8)", 0.35);
    c.fillStyle = "rgba(190,230,240,0.35)";
    c.beginPath(); c.arc(-6, -8, 19, 0, Math.PI * 2); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 5;
    c.beginPath(); c.arc(-6, -8, 19, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = "rgba(255,255,255,0.8)"; c.lineWidth = 3.4;
    c.beginPath(); c.arc(-6, -8, 14, Math.PI * 1.05, Math.PI * 1.5); c.stroke();
    c.strokeStyle = "#6e4526"; c.lineWidth = 8;
    c.beginPath(); c.moveTo(7, 6); c.lineTo(23, 24); c.stroke();
  } else if (id === "notebook") {
    c.fillStyle = "#7a1f2b";
    PM.rr(c, -19, -26, 38, 52, 5); c.fill();
    c.fillStyle = "#f7e3b0";
    PM.rr(c, -13, -20, 27, 40, 3); c.fill();
    c.strokeStyle = "#8a7a62"; c.lineWidth = 2.2;
    for (var i = 0; i < 5; i++) {
      c.beginPath(); c.moveTo(-8, -12 + i * 8); c.lineTo(9 - (i % 2) * 5, -12 + i * 8); c.stroke();
    }
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.arc(-19, -16, 3.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(-19, 0, 3.4, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(-19, 16, 3.4, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#2a1608"; c.lineWidth = 4.4;
    c.beginPath(); c.moveTo(14, 26); c.lineTo(25, 6); c.stroke();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.moveTo(25, 6); c.lineTo(28, -1); c.lineTo(21, 3); c.closePath(); c.fill();
  } else if (id === "stub") {
    c.save(); c.rotate(-0.16);
    c.fillStyle = "#f2b33d";
    PM.rr(c, -27, -15, 54, 30, 4); c.fill();
    c.strokeStyle = "#b5541e"; c.lineWidth = 2.4; c.setLineDash([4, 4]);
    c.beginPath(); c.moveTo(12, -15); c.lineTo(12, 15); c.stroke();
    c.setLineDash([]);
    c.fillStyle = "#7a1f2b";
    c.font = "bold 15px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("0712", -7, 1);
    c.font = "bold 8px Georgia, serif";
    c.fillText("PASAR", 20, -5); c.fillText("MALAM", 20, 5);
    c.restore();
  } else if (id === "thread") {
    c.strokeStyle = "#e8452c"; c.lineWidth = 3.2;
    c.beginPath();
    c.moveTo(-26, 18);
    c.bezierCurveTo(-10, -22, 16, 22, 24, -14);
    c.stroke();
    c.beginPath();
    c.moveTo(-22, 24);
    c.bezierCurveTo(-2, -8, 10, 26, 27, 2);
    c.stroke();
    c.strokeStyle = "#c9c9d4"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(14, -24); c.lineTo(27, -6); c.stroke();
    c.beginPath(); c.ellipse(15.5, -22, 3.4, 5.4, 0.6, 0, Math.PI * 2); c.stroke();
  } else if (id === "chili") {
    c.fillStyle = "rgba(200,230,220,0.4)";
    PM.rr(c, -13, -8, 26, 36, 7); c.fill();
    c.fillStyle = "#c22e22";
    PM.rr(c, -11, -2, 22, 28, 6); c.fill();
    c.fillStyle = "#e8452c";
    c.beginPath(); c.ellipse(-4, 8, 4, 9, 0.3, 0, Math.PI * 2); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.fillRect(-9, -22, 18, 14);
    c.fillStyle = "#fff3d6";
    PM.rr(c, -11, 6, 22, 13, 3); c.fill();
    c.fillStyle = "#c22e22";
    c.font = "bold 9px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("SAMBAL", 0, 13);
    // A chili pepper leaning on the bottle.
    c.strokeStyle = "#c22e22"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(16, -16); c.quadraticCurveTo(26, 2, 15, 22); c.stroke();
    c.strokeStyle = "#2e6b46"; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(16, -16); c.quadraticCurveTo(20, -24, 26, -25); c.stroke();
  } else if (id === "coin") {
    PM.glow(c, 0, 0, 34, "rgba(255,214,140,0.9)", 0.4);
    var cg = c.createRadialGradient(-8, -10, 4, 0, 0, 27);
    cg.addColorStop(0, "#ffe9b0"); cg.addColorStop(0.6, "#f2b33d"); cg.addColorStop(1, "#b57e1e");
    c.fillStyle = cg;
    c.beginPath(); c.arc(0, 0, 26, 0, Math.PI * 2); c.fill();
    c.strokeStyle = "#8a5f14"; c.lineWidth = 2.6;
    c.beginPath(); c.arc(0, 0, 20.5, 0, Math.PI * 2); c.stroke();
    c.setLineDash([3, 4]);
    c.beginPath(); c.arc(0, 0, 23.6, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]);
    // Wayang dancer silhouette stamped on the coin.
    c.fillStyle = "#8a5f14";
    c.beginPath(); c.arc(0, -10, 4.6, 0, Math.PI * 2); c.fill();
    c.beginPath();
    c.moveTo(0, -6); c.lineTo(9, 12); c.lineTo(2, 12); c.lineTo(0, 2);
    c.lineTo(-3, 12); c.lineTo(-10, 12); c.closePath(); c.fill();
    c.strokeStyle = "#8a5f14"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-2, -3); c.quadraticCurveTo(-13, -8, -14, -15); c.stroke();
    c.beginPath(); c.moveTo(2, -3); c.quadraticCurveTo(13, -8, 14, -15); c.stroke();
  } else if (id === "dart") {
    c.save(); c.rotate(0.7);
    c.fillStyle = "#c9c9d4";
    c.beginPath(); c.moveTo(0, -30); c.lineTo(4.4, -8); c.lineTo(-4.4, -8); c.closePath(); c.fill();
    c.fillStyle = "#8a2f45";
    c.fillRect(-5, -8, 10, 22);
    c.fillStyle = PM.PAL.gold;
    c.fillRect(-5, -2, 10, 4); c.fillRect(-5, 6, 10, 4);
    c.fillStyle = "#e8452c";
    c.beginPath(); c.moveTo(0, 14); c.lineTo(15, 30); c.lineTo(2, 30); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, 14); c.lineTo(-15, 30); c.lineTo(-2, 30); c.closePath(); c.fill();
    c.fillStyle = "#f2798f";
    c.beginPath(); c.moveTo(0, 14); c.lineTo(6, 30); c.lineTo(-6, 30); c.closePath(); c.fill();
    c.restore();
  } else if (id === "flashlight" || id === "torch") {
    if (id === "torch") {
      var bg2 = c.createLinearGradient(16, 0, 44, 0);
      bg2.addColorStop(0, "rgba(255,240,190,0.85)");
      bg2.addColorStop(1, "rgba(255,240,190,0)");
      c.fillStyle = bg2;
      c.beginPath(); c.moveTo(14, -9); c.lineTo(46, -24); c.lineTo(46, 24); c.lineTo(14, 9); c.closePath(); c.fill();
    }
    c.save(); c.rotate(-0.5);
    c.fillStyle = "#2e4a6e";
    PM.rr(c, -24, -8, 30, 16, 5); c.fill();
    c.fillStyle = "#1d3049";
    c.fillRect(-24, -8, 7, 16);
    c.fillStyle = PM.PAL.gold;
    c.beginPath();
    c.moveTo(6, -8); c.lineTo(17, -13); c.lineTo(17, 13); c.lineTo(6, 8);
    c.closePath(); c.fill();
    c.fillStyle = id === "torch" ? "#fff6da" : "#9aa4ae";
    c.beginPath(); c.ellipse(17, 0, 3.6, 12, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#e8452c";
    PM.rr(c, -12, -12, 11, 6, 3); c.fill();
    c.restore();
  } else if (id === "batteries") {
    [-11, 11].forEach(function (bx, i) {
      c.save(); c.translate(bx, i ? 4 : -3); c.rotate(i ? 0.14 : -0.1);
      c.fillStyle = "#2e2e3a";
      PM.rr(c, -9, -24, 18, 48, 4); c.fill();
      c.fillStyle = "#c9973f";
      c.fillRect(-9, -24, 18, 15);
      c.fillRect(-4, -29, 8, 6);
      c.fillStyle = "#fff3d6";
      c.font = "bold 13px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText("+", 0, 4);
      c.font = "bold 8px Georgia, serif";
      c.fillText("VOLT", 0, 17);
      c.restore();
    });
  } else if (id === "scarf") {
    c.fillStyle = "#c22e3e";
    c.beginPath();
    c.moveTo(-24, -20);
    c.bezierCurveTo(-6, -30, 8, -6, 24, -18);
    c.bezierCurveTo(14, 2, 26, 14, 16, 28);
    c.bezierCurveTo(2, 12, -14, 30, -24, 16);
    c.bezierCurveTo(-14, 2, -30, -6, -24, -20);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,200,190,0.65)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(-18, -14); c.bezierCurveTo(-4, -20, 8, -2, 18, -12); c.stroke();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
    for (var f = 0; f < 4; f++) {
      c.beginPath(); c.moveTo(12 + f * 3.4, 26); c.lineTo(11 + f * 3.4, 33); c.stroke();
    }
  } else if (id === "tarot") {
    c.save(); c.rotate(-0.08);
    c.fillStyle = "#241243";
    PM.rr(c, -19, -29, 38, 58, 6); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
    PM.rr(c, -15, -25, 30, 50, 4); c.stroke();
    PM.glow(c, 0, -9, 24, "rgba(255,238,200,0.9)", 0.5);
    c.fillStyle = "#fdf0cd";
    c.beginPath(); c.arc(0, -9, 11, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#241243";
    c.beginPath(); c.arc(5, -12, 9.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#ffeecf";
    [[-11, -20], [11, -18], [-12, 2], [12, 4]].forEach(function (st) {
      c.beginPath(); c.arc(st[0], st[1], 1.9, 0, Math.PI * 2); c.fill();
    });
    // Two towers and a path.
    c.fillStyle = "#5b2a86";
    c.fillRect(-14, 6, 8, 13); c.fillRect(6, 6, 8, 13);
    c.fillStyle = "#f7e3b0";
    c.beginPath(); c.moveTo(-3, 19); c.lineTo(3, 19); c.lineTo(1.4, 8); c.lineTo(-1.4, 8); c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.font = "bold 8.5px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("THE MOON", 0, 24);
    c.restore();
  } else if (id === "mirror") {
    var mg = c.createLinearGradient(-20, -28, 22, 28);
    mg.addColorStop(0, "#e8f6f8"); mg.addColorStop(0.5, "#9fc8d4"); mg.addColorStop(1, "#d8ecef");
    c.fillStyle = mg;
    c.beginPath();
    c.moveTo(-8, -29); c.lineTo(19, -17); c.lineTo(13, 12); c.lineTo(22, 27);
    c.lineTo(-13, 25); c.lineTo(-21, -4);
    c.closePath(); c.fill();
    c.strokeStyle = "#6e8a94"; c.lineWidth = 2.6; c.stroke();
    c.strokeStyle = "rgba(255,255,255,0.9)"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(-13, 16); c.lineTo(9, -20); c.stroke();
    c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(-4, 20); c.lineTo(15, -12); c.stroke();
  } else if (id === "wayang") {
    c.fillStyle = "#3a2410";
    c.beginPath(); c.arc(2, -19, 7.4, 0, Math.PI * 2); c.fill();          // head
    c.beginPath();                                                          // headdress spike
    c.moveTo(-3, -24); c.quadraticCurveTo(-16, -34, -20, -22);
    c.quadraticCurveTo(-10, -22, -4, -17); c.closePath(); c.fill();
    c.beginPath();                                                          // body
    c.moveTo(-4, -13); c.lineTo(9, -11); c.lineTo(7, 12); c.lineTo(-3, 14);
    c.closePath(); c.fill();
    c.strokeStyle = "#3a2410"; c.lineWidth = 4.6;
    c.beginPath(); c.moveTo(4, -8); c.quadraticCurveTo(20, -14, 24, -26); c.stroke(); // raised arm
    c.beginPath(); c.moveTo(0, -6); c.quadraticCurveTo(-15, 0, -19, 12); c.stroke();
    c.beginPath(); c.moveTo(1, 13); c.lineTo(-7, 27); c.stroke();
    c.beginPath(); c.moveTo(5, 12); c.lineTo(13, 25); c.stroke();
    // Perforated gold detailing.
    c.fillStyle = PM.PAL.gold;
    [[0, -4], [3, 3], [0, 10], [2, -19]].forEach(function (d) {
      c.beginPath(); c.arc(d[0], d[1], 1.9, 0, Math.PI * 2); c.fill();
    });
    c.strokeStyle = "#6e4526"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(2, 14); c.lineTo(2, 31); c.stroke();           // handle stick
  } else if (id === "poster") {
    c.save(); c.rotate(0.1);
    c.fillStyle = "#f0deb4";
    c.beginPath();
    c.moveTo(-24, -26); c.lineTo(16, -29); c.lineTo(25, -12); c.lineTo(19, 8);
    c.lineTo(26, 24); c.lineTo(-14, 28); c.lineTo(-25, 12); c.lineTo(-18, -6);
    c.closePath(); c.fill();
    c.strokeStyle = "#c9b183"; c.lineWidth = 2.2; c.stroke();
    c.fillStyle = "#8a2f45";
    c.font = "bold 10.5px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("PASAR", 0, -17);
    c.fillText("MALAM", 0, -5);
    c.fillStyle = "#5e4a2a";
    c.font = "bold 9px Georgia, serif";
    c.fillText("since", 0, 7);
    c.fillStyle = "#8a2f45";
    c.font = "bold 12.5px Georgia, serif";
    c.fillText("12.07.1971", 0, 19);
    c.restore();
  } else if (id === "brasskey") {
    c.save(); c.rotate(0.6);
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 6;
    c.beginPath(); c.arc(-13, 0, 11, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.moveTo(-3, 0); c.lineTo(27, 0); c.stroke();
    c.lineWidth = 5.4;
    c.beginPath(); c.moveTo(19, 0); c.lineTo(19, 11); c.stroke();
    c.beginPath(); c.moveTo(27, 0); c.lineTo(27, 14); c.stroke();
    c.strokeStyle = "rgba(255,243,214,0.8)"; c.lineWidth = 2.2;
    c.beginPath(); c.arc(-13, 0, 11, Math.PI * 1.1, Math.PI * 1.55); c.stroke();
    c.restore();
  } else if (id === "rope" || id === "grapple") {
    c.strokeStyle = "#b58a52"; c.lineWidth = 6.4;
    [24, 17, 10].forEach(function (r) {
      c.beginPath(); c.ellipse(-6, 4, r, r * 0.78, 0.2, 0, Math.PI * 2); c.stroke();
    });
    c.strokeStyle = "#8a6538"; c.lineWidth = 2;
    [24, 17].forEach(function (r) {
      c.beginPath(); c.ellipse(-6, 4, r - 3, (r - 3) * 0.78, 0.2, 0, Math.PI * 2); c.stroke();
    });
    if (id === "grapple") {
      c.strokeStyle = "#6e4526"; c.lineWidth = 5.4;
      c.beginPath(); c.moveTo(6, -2); c.lineTo(27, -26); c.stroke();
      c.strokeStyle = "#9aa4ae"; c.lineWidth = 4.4;
      c.beginPath(); c.arc(29, -28, 7.4, Math.PI * 0.9, Math.PI * 2.15); c.stroke();
    } else {
      c.strokeStyle = "#b58a52"; c.lineWidth = 5.4;
      c.beginPath(); c.moveTo(12, 16); c.quadraticCurveTo(28, 22, 27, 6); c.stroke();
    }
  } else if (id === "hook") {
    c.strokeStyle = "#6e4526"; c.lineWidth = 6;
    c.beginPath(); c.moveTo(-20, 26); c.lineTo(16, -18); c.stroke();
    c.strokeStyle = "#9aa4ae"; c.lineWidth = 5;
    c.beginPath(); c.arc(20, -21, 9, Math.PI * 0.85, Math.PI * 2.2); c.stroke();
    c.fillStyle = "#9aa4ae";
    c.beginPath(); c.moveTo(28, -27); c.lineTo(33, -18); c.lineTo(24, -19); c.closePath(); c.fill();
    c.strokeStyle = "#8a6538"; c.lineWidth = 3.4;
    c.beginPath(); c.moveTo(-14, 19); c.lineTo(-8, 25); c.stroke();
  } else if (id === "crackers") {
    c.strokeStyle = "#8a6538"; c.lineWidth = 2.6;
    c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 26); c.stroke();
    for (var r2 = 0; r2 < 5; r2++) {
      [-1, 1].forEach(function (side) {
        c.save();
        c.translate(side * 9, -20 + r2 * 11);
        c.rotate(side * 0.5);
        c.fillStyle = r2 % 2 ? "#c22e22" : "#e8452c";
        PM.rr(c, -5.4, -8, 10.8, 16, 3); c.fill();
        c.fillStyle = PM.PAL.gold;
        c.fillRect(-5.4, -2, 10.8, 3.4);
        c.restore();
      });
    }
    c.strokeStyle = "#f2b33d"; c.lineWidth = 2.4;
    c.beginPath(); c.moveTo(0, -30); c.quadraticCurveTo(7, -37, 13, -35); c.stroke();
    PM.glow(c, 14, -35, 12, "rgba(255,214,140,0.95)", 0.5 + 0.3 * Math.sin((t || 0) * 7));
  } else if (id === "pass") {
    c.strokeStyle = "#8a2f45"; c.lineWidth = 4.4;
    c.beginPath(); c.moveTo(-13, -30); c.quadraticCurveTo(0, -12, 13, -30); c.stroke();
    c.fillStyle = "#f7e3b0";
    PM.rr(c, -21, -12, 42, 40, 6); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.8;
    PM.rr(c, -21, -12, 42, 40, 6); c.stroke();
    c.fillStyle = "#5b2a86";
    c.beginPath(); c.arc(0, 2, 9, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#fdf0cd";
    c.beginPath(); c.arc(3.4, -1, 7.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#7a1f2b";
    c.font = "bold 9.5px Georgia, serif"; c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("ARTIST", 0, 20);
  } else if (id === "sheath") {
    c.save(); c.rotate(0.62);
    var sg = c.createLinearGradient(-9, 0, 9, 0);
    sg.addColorStop(0, "#4c2d18"); sg.addColorStop(0.5, "#8a5a30"); sg.addColorStop(1, "#3f2513");
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(-8, -28); c.lineTo(8, -28); c.lineTo(5.4, 22);
    c.quadraticCurveTo(0, 31, -5.4, 22);
    c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.fillRect(-9.4, -31, 18.8, 7);
    c.fillRect(-7, -6, 14, 4.4);
    c.fillStyle = "rgba(242,179,61,0.75)";
    [[0, -16], [0, 6], [0, 16]].forEach(function (d) {
      c.beginPath(); c.arc(d[0], d[1], 2.8, 0, Math.PI * 2); c.fill();
    });
    c.restore();
  } else if (id === "keris") {
    var pulse = 0.40 + 0.16 * Math.sin((t || 0) * 3.2);
    PM.glow(c, 0, 0, 40, "rgba(255,214,140,0.95)", pulse);
    // Sparkles drifting off the meteor-iron blade.
    c.fillStyle = "#fff3d6";
    for (var spk = 0; spk < 5; spk++) {
      var su = (((t || 0) * 0.35 + spk * 0.23) % 1);
      c.globalAlpha = Math.sin(su * Math.PI);
      c.beginPath();
      c.arc(-16 + spk * 8, 14 - su * 46, 1.9, 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    c.save(); c.rotate(0.62);
    // Wavy blade.
    var kg = c.createLinearGradient(-8, 0, 8, 0);
    kg.addColorStop(0, "#8a94a4"); kg.addColorStop(0.5, "#eef4f8"); kg.addColorStop(1, "#7d8898");
    c.fillStyle = kg;
    c.beginPath();
    c.moveTo(-6, 6);
    for (var wv = 0; wv < 5; wv++) {
      c.quadraticCurveTo(wv % 2 ? -11 : 3, -2 - wv * 7, wv % 2 ? -4 : 5, -9 - wv * 7);
    }
    c.lineTo(1, -44);
    for (var wv2 = 4; wv2 >= 0; wv2--) {
      c.quadraticCurveTo(wv2 % 2 ? 12 : -2, -6 - wv2 * 7, wv2 % 2 ? 7 : 2, 1 - wv2 * 7);
    }
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(70,84,104,0.8)"; c.lineWidth = 1.8; c.stroke();
    // Meteor-iron pamor swirls.
    c.strokeStyle = "rgba(90,104,128,0.65)"; c.lineWidth = 1.6;
    for (var pm2 = 0; pm2 < 4; pm2++) {
      c.beginPath(); c.arc(0, -8 - pm2 * 8, 3.6, 0, Math.PI * 1.6); c.stroke();
    }
    // Gold cup and carved hilt.
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.ellipse(0, 9, 11, 5.4, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#4c2d18";
    c.beginPath();
    c.moveTo(-5, 12); c.quadraticCurveTo(-8, 26, -2, 33);
    c.quadraticCurveTo(7, 35, 8, 24); c.quadraticCurveTo(7, 15, 5, 12);
    c.closePath(); c.fill();
    c.fillStyle = "#c22e3e";
    c.beginPath(); c.arc(1, 21, 3.4, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  c.restore();
};
