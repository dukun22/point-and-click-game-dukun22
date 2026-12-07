// characters.js — the people of the pasar malam, drawn in code.
// Sari the detective walks with a leg-and-arm swing and scales with depth; the ten
// stall keepers, operators and performers idle at their posts with breathing bobs
// and blinking eyes. Each also has a painted bust portrait for the dialogue box.
"use strict";
var PM = window.PM || (window.PM = {});

// Wardrobe and features for every character. height is in world units at scale 1.
PM.PEOPLE = {
  sari:      { name: "Sari",            skin: "#d99a68", hair: "#2a1608", top: "#14605f", topTrim: "#f2b33d",
               bottom: "#33395e", height: 152, style: "bun",    accent: "#e8452c", portraitBg: "#173f4d" },
  darto:     { name: "Pak Darto",       skin: "#b57a4e", hair: "#4a4a4a", top: "#7a4a2a", topTrim: "#f7e3b0",
               bottom: "#5e3a5e", height: 146, style: "peci",   accent: "#2a1608", portraitBg: "#4d3319", moustache: true },
  lastri:    { name: "Bu Lastri",       skin: "#c98a5e", hair: "#f3e2c2", top: "#c94f6d", topTrim: "#fff3d6",
               bottom: "#6e2f45", height: 144, style: "hijab",  accent: "#fff3d6", portraitBg: "#5e2438" },
  rudi:      { name: "Rudi",            skin: "#c98a5e", hair: "#1d1006", top: "#e8e3d5", topTrim: "#e8452c",
               bottom: "#2e4a6e", height: 150, style: "capback", accent: "#e8452c", portraitBg: "#274a63" },
  joko:      { name: "Joko",            skin: "#d99a68", hair: "#1d1006", top: "#3f7d4e", topTrim: "#f2b33d",
               bottom: "#3a3a4a", height: 140, style: "hood",   accent: "#2e5e3a", portraitBg: "#23452e" },
  karim:     { name: "Pak Karim",       skin: "#a96f45", hair: "#e8e8e8", top: "#4a3a5e", topTrim: "#f7e3b0",
               bottom: "#3a2f4a", height: 148, style: "peciwhite", accent: "#e8e8e8", portraitBg: "#33254a", beard: true },
  wulan:     { name: "Mbak Wulan",      skin: "#e0aa7c", hair: "#1d1006", top: "#5b2a86", topTrim: "#f2b33d",
               bottom: "#3a1a5e", height: 150, style: "veil",   accent: "#f2b33d", portraitBg: "#2e1450" },
  sinta:     { name: "Sinta",           skin: "#d99a68", hair: "#2a1608", top: "#f2798f", topTrim: "#fff3d6",
               bottom: "#c94f6d", height: 118, style: "buns",   accent: "#f2b33d", portraitBg: "#63304a" },
  burhan:    { name: "Pak Burhan",      skin: "#a96f45", hair: "#2a1608", top: "#8a7a52", topTrim: "#5e4a2a",
               bottom: "#4a4232", height: 152, style: "straw",  accent: "#e8d29a", portraitBg: "#3d3a24", moustache: true },
  bramantyo: { name: "The Great Bramantyo", skin: "#e0aa7c", hair: "#1d1006", top: "#241133", topTrim: "#f2b33d",
               bottom: "#1a0c28", height: 160, style: "tophat", accent: "#b01e2e", portraitBg: "#1d0f30", moustache: true },
  wiryo:     { name: "Mbah Wiryo",      skin: "#b57a4e", hair: "#e8e8e8", top: "#6e3f2a", topTrim: "#f2b33d",
               bottom: "#4a3220", height: 142, style: "whitehair", accent: "#f2b33d", portraitBg: "#4a2e1a", cane: true }
};

// Draw a full figure with feet at (x, y). opts: {walk: phase or null, facing: 1|-1,
// talking: bool, scale: number}. Walk phase advances with distance travelled.
PM.drawPerson = function (c, id, x, y, scale, t, opts) {
  var p = PM.PEOPLE[id];
  opts = opts || {};
  var s = scale * p.height / 152;
  var facing = opts.facing || 1;
  var walking = opts.walk !== null && opts.walk !== undefined;
  var ph = walking ? opts.walk : 0;
  var bob = walking ? Math.abs(Math.sin(ph)) * 5 : Math.sin(t * 1.8 + x * 0.05) * 1.6;
  // Ground shadow.
  c.fillStyle = "rgba(10,4,18,0.42)";
  c.beginPath(); c.ellipse(x, y + 3, 30 * s, 8 * s, 0, 0, Math.PI * 2); c.fill();
  c.save();
  c.translate(x, y - bob * s);
  c.scale(facing * s, s);
  var legSwing = walking ? Math.sin(ph) * 17 : 0;
  var armSwing = walking ? Math.sin(ph) * 13 : Math.sin(t * 1.8 + x * 0.05) * 2.4;
  // Cape behind the magician.
  if (id === "bramantyo") {
    var flutter = Math.sin(t * 2.6) * 6 + (walking ? 10 : 0);
    c.fillStyle = "#1a0c28";
    c.beginPath();
    c.moveTo(-6, -118);
    c.quadraticCurveTo(-46 - flutter, -70, -40 - flutter, -6);
    c.quadraticCurveTo(-16, -18, -4, -30);
    c.closePath(); c.fill();
    c.fillStyle = "#b01e2e";
    c.beginPath();
    c.moveTo(-8, -112);
    c.quadraticCurveTo(-38 - flutter, -68, -34 - flutter, -12);
    c.quadraticCurveTo(-16, -22, -6, -34);
    c.closePath(); c.fill();
  }
  // Legs and shoes.
  c.strokeStyle = p.bottom; c.lineCap = "round"; c.lineWidth = 13;
  c.beginPath(); c.moveTo(-6, -66); c.lineTo(-6 + legSwing, -4); c.stroke();
  c.beginPath(); c.moveTo(7, -66); c.lineTo(7 - legSwing, -4); c.stroke();
  c.fillStyle = "#2a1608";
  c.beginPath(); c.ellipse(-4 + legSwing, -2, 10, 4.6, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(9 - legSwing, -2, 10, 4.6, 0, 0, Math.PI * 2); c.fill();
  // Skirt or sarong over the legs for some characters.
  if (id === "lastri" || id === "wulan" || id === "sinta") {
    c.fillStyle = p.bottom;
    c.beginPath();
    c.moveTo(-17, -84); c.lineTo(17, -84); c.lineTo(24, -16); c.lineTo(-24, -16);
    c.closePath(); c.fill();
    c.fillStyle = p.topTrim;
    c.fillRect(-24, -22, 48, 5);
  }
  if (id === "darto" || id === "karim") { // sarong wrap
    c.fillStyle = p.bottom;
    c.beginPath();
    c.moveTo(-16, -80); c.lineTo(16, -80); c.lineTo(19, -26); c.lineTo(-19, -26);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,243,214,0.4)"; c.lineWidth = 2.4;
    for (var i = 0; i < 4; i++) {
      c.beginPath(); c.moveTo(-17 + i * 11, -80); c.lineTo(-18 + i * 12, -26); c.stroke();
    }
  }
  // Torso: jacket or shirt with trim, batik dots for Sari and Mbah Wiryo.
  var torsoGrad = c.createLinearGradient(0, -122, 0, -62);
  torsoGrad.addColorStop(0, PM.shade(p.top, 22));
  torsoGrad.addColorStop(1, PM.shade(p.top, -26));
  c.fillStyle = torsoGrad;
  c.beginPath();
  c.moveTo(-19, -64);
  c.quadraticCurveTo(-21, -104, -13, -120);
  c.lineTo(13, -120);
  c.quadraticCurveTo(21, -104, 19, -64);
  c.closePath(); c.fill();
  if (id === "sari" || id === "wiryo") {
    c.fillStyle = "rgba(242,179,61,0.55)";
    [[-11, -108], [2, -98], [-6, -84], [10, -78], [-13, -72], [6, -112]].forEach(function (d) {
      c.beginPath(); c.arc(d[0], d[1], 3.1, 0, Math.PI * 2); c.fill();
    });
  }
  if (id === "rudi") { // striped tee
    c.fillStyle = p.topTrim;
    c.fillRect(-19, -104, 38, 8);
    c.fillRect(-19, -84, 38, 8);
  }
  // Collar / neckline trim and buttons.
  c.strokeStyle = p.topTrim; c.lineWidth = 3.4;
  c.beginPath(); c.moveTo(-9, -120); c.lineTo(0, -104); c.lineTo(9, -120); c.stroke();
  if (id === "bramantyo") { // waistcoat and bow tie
    c.fillStyle = "#7a1f2b";
    c.beginPath(); c.moveTo(-8, -118); c.lineTo(8, -118); c.lineTo(4, -70); c.lineTo(-4, -70); c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.moveTo(0, -116); c.lineTo(-9, -121); c.lineTo(-9, -110); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(0, -116); c.lineTo(9, -121); c.lineTo(9, -110); c.closePath(); c.fill();
  }
  if (id === "sari") { // detective satchel across the body
    c.strokeStyle = "#6e4526"; c.lineWidth = 5;
    c.beginPath(); c.moveTo(-14, -118); c.lineTo(16, -76); c.stroke();
    c.fillStyle = "#8a5a30";
    PM.rr(c, 4, -84, 26, 22, 5); c.fill();
    c.fillStyle = "#6e4526";
    PM.rr(c, 4, -84, 26, 9, 4); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.arc(17, -74, 3.4, 0, Math.PI * 2); c.fill();
  }
  // Arms: sleeves then hands. The front arm gestures while talking.
  var talkLift = opts.talking ? Math.sin(t * 6.2) * 7 - 12 : 0;
  c.strokeStyle = PM.shade(p.top, -14); c.lineWidth = 11;
  c.beginPath(); c.moveTo(-14, -112);
  c.quadraticCurveTo(-24, -92, -20 - armSwing * 0.7, -68); c.stroke();
  c.beginPath(); c.moveTo(14, -112);
  c.quadraticCurveTo(25, -94 + talkLift * 0.4, 21 + armSwing * 0.7, -68 + talkLift); c.stroke();
  c.fillStyle = p.skin;
  c.beginPath(); c.arc(-20 - armSwing * 0.7, -65, 6, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(21 + armSwing * 0.7, -65 + talkLift, 6, 0, Math.PI * 2); c.fill();
  if (id === "bramantyo") { // wand in the front hand, star tip sparkling
    c.strokeStyle = "#2a1608"; c.lineWidth = 3.4;
    var wx = 21 + armSwing * 0.7, wy = -65 + talkLift;
    c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + 26, wy - 30); c.stroke();
    PM.glow(c, wx + 28, wy - 33, 17, "rgba(255,230,160,0.95)", 0.65 + 0.3 * Math.sin(t * 5));
    c.fillStyle = "#fff3d6";
    c.beginPath(); c.arc(wx + 28, wy - 33, 3.6, 0, Math.PI * 2); c.fill();
  }
  if (p.cane) {
    c.strokeStyle = "#4c2d18"; c.lineWidth = 4;
    c.beginPath(); c.moveTo(23, -66); c.lineTo(27, -2); c.stroke();
    c.beginPath(); c.arc(20, -68, 6, Math.PI, Math.PI * 2.1); c.stroke();
  }
  // Head.
  PM.drawHead(c, id, 0, -136, 1, t, opts.talking);
  c.restore();
};

// A head centred at (x, y) with radius ~17 units, hairstyle and features per person.
PM.drawHead = function (c, id, x, y, s, t, talking) {
  var p = PM.PEOPLE[id];
  c.save();
  c.translate(x, y); c.scale(s, s);
  // Neck.
  c.fillStyle = PM.shade(p.skin, -18);
  c.fillRect(-6, 12, 12, 12);
  // Face.
  var fg = c.createRadialGradient(-6, -6, 4, 0, 0, 24);
  fg.addColorStop(0, PM.shade(p.skin, 26));
  fg.addColorStop(1, p.skin);
  c.fillStyle = fg;
  c.beginPath(); c.ellipse(0, 0, 16.5, 18.5, 0, 0, Math.PI * 2); c.fill();
  // Ears.
  c.fillStyle = p.skin;
  c.beginPath(); c.arc(-16, 2, 4.4, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.arc(16, 2, 4.4, 0, Math.PI * 2); c.fill();
  // Cheek warmth.
  c.fillStyle = "rgba(232,110,90,0.35)";
  c.beginPath(); c.ellipse(-10, 7, 5, 3.4, 0, 0, Math.PI * 2); c.fill();
  c.beginPath(); c.ellipse(10, 7, 5, 3.4, 0, 0, Math.PI * 2); c.fill();
  // Eyes with periodic blinks.
  var blink = (t * 0.37 + (id.length * 0.61)) % 1 > 0.965;
  c.strokeStyle = "#22122e"; c.fillStyle = "#22122e"; c.lineWidth = 2.2; c.lineCap = "round";
  [-6.4, 6.4].forEach(function (ex) {
    if (blink) {
      c.beginPath(); c.moveTo(ex - 3.4, 0); c.lineTo(ex + 3.4, 0); c.stroke();
    } else {
      c.beginPath(); c.ellipse(ex, 0, 3.1, 3.9, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(ex + 1.1, -1.4, 1.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#22122e";
    }
    // Brows.
    c.beginPath(); c.moveTo(ex - 4, -7.4);
    c.quadraticCurveTo(ex, -9.6, ex + 4, -7.6); c.stroke();
  });
  // Nose and mouth (opens while talking).
  c.strokeStyle = PM.shade(p.skin, -52); c.lineWidth = 2;
  c.beginPath(); c.moveTo(1, 2); c.quadraticCurveTo(3.4, 6, 0.6, 8); c.stroke();
  if (talking) {
    var open = 2.6 + Math.abs(Math.sin(t * 9.5)) * 3.4;
    c.fillStyle = "#7a2f35";
    c.beginPath(); c.ellipse(0, 12.6, 4.6, open, 0, 0, Math.PI * 2); c.fill();
  } else {
    c.strokeStyle = "#8a4a3a"; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 9.4, 5.6, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
  }
  if (p.moustache) {
    c.fillStyle = p.hair === "#e8e8e8" ? "#d8d8d8" : "#2a1608";
    c.beginPath(); c.ellipse(-4.6, 10.4, 5.6, 2.6, 0.25, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(4.6, 10.4, 5.6, 2.6, -0.25, 0, Math.PI * 2); c.fill();
  }
  if (p.beard) {
    c.fillStyle = "#e2e2e2";
    c.beginPath();
    c.moveTo(-13, 4);
    c.quadraticCurveTo(-12, 24, 0, 30);
    c.quadraticCurveTo(12, 24, 13, 4);
    c.quadraticCurveTo(7, 13, 0, 13);
    c.quadraticCurveTo(-7, 13, -13, 4);
    c.closePath(); c.fill();
  }
  PM.drawHair(c, id, p, t);
  c.restore();
};

// Hairstyles and headwear: bun, peci caps, hijab, veil, top hat, straw hat, buns.
PM.drawHair = function (c, id, p, t) {
  c.fillStyle = p.hair;
  if (p.style === "bun") { // Sari: swept hair, high bun, red ribbon
    c.beginPath(); c.ellipse(0, -9, 17, 13, 0, Math.PI, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(-14.5, -2, 4.6, 10, 0.12, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(9, -21, 8.6, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.accent;
    c.beginPath(); c.moveTo(13, -27); c.lineTo(24, -33); c.lineTo(22, -21); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(13, -27); c.lineTo(25, -19); c.lineTo(16, -16); c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.arc(13, -25, 3.2, 0, Math.PI * 2); c.fill();
  } else if (p.style === "peci" || p.style === "peciwhite") {
    c.fillStyle = p.style === "peciwhite" ? "#f3ead2" : "#241133";
    c.beginPath();
    c.moveTo(-15, -8); c.lineTo(-13, -25); c.quadraticCurveTo(0, -30, 13, -25); c.lineTo(15, -8);
    c.closePath(); c.fill();
    c.fillStyle = "rgba(242,179,61,0.8)";
    c.fillRect(-15, -11, 30, 3);
    c.fillStyle = p.hair; // side hair
    c.fillRect(-17, -8, 4, 12); c.fillRect(13, -8, 4, 12);
  } else if (p.style === "hijab") { // Bu Lastri: cream headscarf framing the face
    c.fillStyle = p.hair;
    c.beginPath(); c.ellipse(0, -3, 20.5, 23, 0, 0, Math.PI * 2); c.fill();
    var fg = c.createRadialGradient(-6, -8, 4, 0, -2, 24);
    fg.addColorStop(0, PM.shade(p.skin, 26)); fg.addColorStop(1, p.skin);
    c.fillStyle = fg;
    c.beginPath(); c.ellipse(0, -1, 15, 17, 0, 0, Math.PI * 2); c.fill();
    // Redraw the features the scarf covered.
    c.fillStyle = "#22122e";
    [-6.2, 6.2].forEach(function (ex) {
      c.beginPath(); c.ellipse(ex, -1, 3, 3.8, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#ffffff";
      c.beginPath(); c.arc(ex + 1.1, -2.4, 1.2, 0, Math.PI * 2); c.fill();
      c.fillStyle = "#22122e";
    });
    c.strokeStyle = "#8a4a3a"; c.lineWidth = 2.4;
    c.beginPath(); c.arc(0, 8.4, 5.4, Math.PI * 0.18, Math.PI * 0.82); c.stroke();
    c.fillStyle = "rgba(232,110,90,0.35)";
    c.beginPath(); c.ellipse(-9.6, 6, 4.8, 3.2, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(9.6, 6, 4.8, 3.2, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = PM.PAL.gold; // brooch
    c.beginPath(); c.arc(13, 14, 3.6, 0, Math.PI * 2); c.fill();
  } else if (p.style === "capback") { // Rudi: backwards cap
    c.beginPath(); c.ellipse(0, -10, 16.6, 11, 0, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = p.accent;
    c.beginPath(); c.ellipse(1, -14, 16.8, 10.4, 0, Math.PI, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(-19, -12, 10, 3.6, 0.18, 0, Math.PI * 2); c.fill();
    c.fillStyle = PM.PAL.cream;
    c.beginPath(); c.arc(1, -23, 3.6, 0, Math.PI * 2); c.fill();
  } else if (p.style === "hood") { // Joko: hood resting behind the head
    c.fillStyle = p.accent;
    c.beginPath(); c.ellipse(0, -4, 20, 21, 0, Math.PI * 0.95, Math.PI * 2.05); c.fill();
    c.fillStyle = p.hair;
    c.beginPath(); c.ellipse(0, -11, 16.4, 10.6, 0, Math.PI, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(-8, -8, 7, 5, -0.4, 0, Math.PI * 2); c.fill();
  } else if (p.style === "veil") { // Mbak Wulan: long dark hair, gold circlet, veil
    c.fillStyle = "rgba(91,42,134,0.55)";
    c.beginPath();
    c.moveTo(-19, -14); c.quadraticCurveTo(0, -30, 19, -14);
    c.lineTo(23, 34); c.quadraticCurveTo(0, 26, -23, 34);
    c.closePath(); c.fill();
    c.fillStyle = p.hair;
    c.beginPath(); c.ellipse(0, -10, 16.8, 12, 0, Math.PI, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(-15.4, 8, 4.8, 17, 0.06, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(15.4, 8, 4.8, 17, -0.06, 0, Math.PI * 2); c.fill();
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 2.6;
    c.beginPath(); c.arc(0, -8, 15.4, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
    c.fillStyle = "#7fe0d4"; // moonstone pendant
    c.beginPath(); c.arc(0, -17.4, 3.8, 0, Math.PI * 2); c.fill();
    c.fillStyle = PM.PAL.gold; // earrings
    c.beginPath(); c.arc(-16.6, 9, 2.8, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(16.6, 9, 2.8, 0, Math.PI * 2); c.fill();
  } else if (p.style === "buns") { // Sinta: twin buns with gold ties
    c.beginPath(); c.ellipse(0, -10, 16.6, 11.4, 0, Math.PI, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(-15, -17, 8, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(15, -17, 8, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.accent;
    c.beginPath(); c.arc(-15, -17, 3.2, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.arc(15, -17, 3.2, 0, Math.PI * 2); c.fill();
    c.fillStyle = p.hair;
    c.beginPath(); c.ellipse(-15.6, 0, 3.6, 8, 0.1, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(15.6, 0, 3.6, 8, -0.1, 0, Math.PI * 2); c.fill();
  } else if (p.style === "straw") { // Pak Burhan: wide straw hat
    c.beginPath(); c.ellipse(0, -10, 16.4, 10.6, 0, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = p.accent;
    c.beginPath(); c.ellipse(0, -13, 27, 6.4, 0, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(0, -15, 14.6, 10, 0, Math.PI, Math.PI * 2); c.fill();
    c.fillStyle = "#8a2f45";
    c.fillRect(-14.6, -17.4, 29.2, 4.4);
  } else if (p.style === "tophat") { // Bramantyo: tall hat, gold band, slicked hair
    c.beginPath(); c.ellipse(-14.8, -2, 4, 11, 0.08, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(14.8, -2, 4, 11, -0.08, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#1a0c28";
    c.beginPath(); c.ellipse(0, -13, 26, 6, 0, 0, Math.PI * 2); c.fill();
    PM.gradRect(c, -15, -52, 30, 40, [[0, "#33204d"], [1, "#170a26"]]);
    c.fillStyle = PM.PAL.gold;
    c.fillRect(-15, -22, 30, 7);
    c.fillStyle = "#b01e2e";
    c.beginPath(); c.arc(0, -18.4, 4.4, 0, Math.PI * 2); c.fill();
  } else if (p.style === "whitehair") { // Mbah Wiryo: white swept hair, bald crown
    c.beginPath(); c.ellipse(-14.6, -6, 5, 12, 0.14, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(14.6, -6, 5, 12, -0.14, 0, Math.PI * 2); c.fill();
    c.beginPath(); c.ellipse(0, -15.4, 13, 5.4, 0, Math.PI, Math.PI * 2); c.fill();
  }
};

// A painted bust portrait for the dialogue box, framed in a gold arch.
PM.drawPortrait = function (c, id, x, y, w, h, t, talking) {
  var p = PM.PEOPLE[id];
  c.save();
  PM.rr(c, x, y, w, h, 14);
  c.clip();
  var g = c.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, PM.shade(p.portraitBg, 34));
  g.addColorStop(1, p.portraitBg);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
  // Faint lantern bokeh behind the sitter.
  var rnd = PM.rng(id.length * 31);
  for (var i = 0; i < 9; i++) {
    PM.glow(c, x + rnd() * w, y + rnd() * h * 0.7, 16 + rnd() * 22, "rgba(255,196,110,0.8)", 0.16);
  }
  // Shoulders and torso.
  var cx = x + w / 2, shoulderY = y + h * 0.98;
  var tg = c.createLinearGradient(0, y + h * 0.55, 0, y + h);
  tg.addColorStop(0, PM.shade(p.top, 26));
  tg.addColorStop(1, PM.shade(p.top, -30));
  c.fillStyle = tg;
  c.beginPath();
  c.moveTo(cx - w * 0.46, shoulderY);
  c.quadraticCurveTo(cx - w * 0.44, y + h * 0.60, cx - w * 0.17, y + h * 0.56);
  c.lineTo(cx + w * 0.17, y + h * 0.56);
  c.quadraticCurveTo(cx + w * 0.44, y + h * 0.60, cx + w * 0.46, shoulderY);
  c.closePath(); c.fill();
  c.strokeStyle = p.topTrim; c.lineWidth = 4;
  c.beginPath();
  c.moveTo(cx - w * 0.13, y + h * 0.56);
  c.lineTo(cx, y + h * 0.74);
  c.lineTo(cx + w * 0.13, y + h * 0.56);
  c.stroke();
  if (id === "sari") {
    c.fillStyle = "rgba(242,179,61,0.6)";
    [[-0.30, 0.72], [-0.12, 0.84], [0.22, 0.78], [0.34, 0.90], [-0.36, 0.92]].forEach(function (d) {
      c.beginPath(); c.arc(cx + d[0] * w, y + d[1] * h, 4.4, 0, Math.PI * 2); c.fill();
    });
    c.strokeStyle = "#6e4526"; c.lineWidth = 7;
    c.beginPath(); c.moveTo(cx - w * 0.30, y + h * 0.58); c.lineTo(cx + w * 0.34, y + h * 0.98); c.stroke();
  }
  if (id === "bramantyo") {
    c.fillStyle = "#7a1f2b";
    c.beginPath();
    c.moveTo(cx - w * 0.12, y + h * 0.56); c.lineTo(cx + w * 0.12, y + h * 0.56);
    c.lineTo(cx + w * 0.06, y + h); c.lineTo(cx - w * 0.06, y + h);
    c.closePath(); c.fill();
    c.fillStyle = PM.PAL.gold;
    c.beginPath(); c.moveTo(cx, y + h * 0.60); c.lineTo(cx - 15, y + h * 0.55); c.lineTo(cx - 15, y + h * 0.66); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(cx, y + h * 0.60); c.lineTo(cx + 15, y + h * 0.55); c.lineTo(cx + 15, y + h * 0.66); c.closePath(); c.fill();
  }
  if (id === "wulan") { // gold necklace with moonstone
    c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
    c.beginPath(); c.arc(cx, y + h * 0.52, w * 0.17, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
    c.fillStyle = "#7fe0d4";
    c.beginPath(); c.arc(cx, y + h * 0.52 + w * 0.17, 6, 0, Math.PI * 2); c.fill();
  }
  // Head, larger than life.
  PM.drawHead(c, id, cx, y + h * 0.36, h / 108, t, talking);
  c.restore();
  // Gold arch frame.
  c.strokeStyle = PM.PAL.gold; c.lineWidth = 3.4;
  PM.rr(c, x + 2, y + 2, w - 4, h - 4, 13); c.stroke();
  c.strokeStyle = "rgba(255,243,214,0.5)"; c.lineWidth = 1.6;
  PM.rr(c, x + 7, y + 7, w - 14, h - 14, 10); c.stroke();
};

// The dock cat, asleep on a warm crate, tail twitching at dream-fish.
PM.drawCat = function (c, x, y, t) {
  var breathe = Math.sin(t * 1.6) * 1.6;
  c.fillStyle = "rgba(10,4,18,0.4)";
  c.beginPath(); c.ellipse(x, y + 4, 42, 8, 0, 0, Math.PI * 2); c.fill();
  // Curled body.
  c.fillStyle = "#4a3a52";
  c.beginPath(); c.ellipse(x, y - 14 + breathe * 0.4, 40, 19 + breathe, 0, 0, Math.PI * 2); c.fill();
  c.fillStyle = "#5e4a66";
  c.beginPath(); c.ellipse(x - 6, y - 20 + breathe * 0.4, 30, 14 + breathe, 0, 0, Math.PI * 2); c.fill();
  // Tabby stripes.
  c.strokeStyle = "rgba(30,20,40,0.65)"; c.lineWidth = 3.4; c.lineCap = "round";
  [-18, -4, 10].forEach(function (off) {
    c.beginPath();
    c.moveTo(x + off, y - 32 + breathe * 0.4);
    c.quadraticCurveTo(x + off + 4, y - 20, x + off, y - 8);
    c.stroke();
  });
  // Head resting on paws, ears up despite sleep.
  c.fillStyle = "#5e4a66";
  c.beginPath(); c.arc(x + 34, y - 16 + breathe * 0.4, 16, 0, Math.PI * 2); c.fill();
  c.beginPath();
  c.moveTo(x + 22, y - 28); c.lineTo(x + 25, y - 42); c.lineTo(x + 33, y - 31);
  c.closePath(); c.fill();
  c.beginPath();
  c.moveTo(x + 38, y - 31); c.lineTo(x + 46, y - 42); c.lineTo(x + 48, y - 27);
  c.closePath(); c.fill();
  c.fillStyle = "#f2a8b8";
  c.beginPath();
  c.moveTo(x + 25.4, y - 31); c.lineTo(x + 26.6, y - 38); c.lineTo(x + 30.6, y - 31.4);
  c.closePath(); c.fill();
  // Closed, contented eyes and a pink nose.
  c.strokeStyle = "#2a1c34"; c.lineWidth = 2.4;
  c.beginPath(); c.arc(x + 29, y - 17, 4, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
  c.beginPath(); c.arc(x + 42, y - 17, 4, Math.PI * 0.15, Math.PI * 0.85); c.stroke();
  c.fillStyle = "#e87a9a";
  c.beginPath(); c.ellipse(x + 36, y - 10, 3.2, 2.4, 0, 0, Math.PI * 2); c.fill();
  // Tail wrapped around, tip flicking.
  var flick = Math.sin(t * 2.3) * 5;
  c.strokeStyle = "#4a3a52"; c.lineWidth = 9;
  c.beginPath();
  c.moveTo(x - 38, y - 10);
  c.quadraticCurveTo(x - 52, y + 2, x - 26, y + 4);
  c.quadraticCurveTo(x + 6, y + 6, x + 24 + flick, y - 2);
  c.stroke();
  c.strokeStyle = "#2e2238"; c.lineWidth = 9;
  c.beginPath();
  c.moveTo(x + 14 + flick * 0.6, y + 3);
  c.quadraticCurveTo(x + 22 + flick, y + 1, x + 24 + flick, y - 2);
  c.stroke();
  // A floating "z" now and then.
  var zu = (t * 0.24) % 1;
  c.globalAlpha = Math.sin(zu * Math.PI) * 0.85;
  c.fillStyle = "#cfd8f2";
  c.font = "bold " + (15 + zu * 13) + "px Georgia, serif";
  c.textAlign = "center";
  c.fillText("z", x + 52 + zu * 16, y - 44 - zu * 34);
  c.globalAlpha = 1;
  c.textAlign = "left";
};
