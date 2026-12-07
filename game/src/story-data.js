// story-data.js — the mystery itself: 5 chapters, 13 scenes, 104 hotspots,
// 31 dialogue conversations, 11 quests with tiered hints and 2 endings.
// Sari's grandfather's heirloom keris was stolen at dusk; the pasar malam
// packs up at dawn. Follow the red thread from the empty case to the finale stage.
"use strict";
var PM = window.PM || (window.PM = {});

PM.CHAPTERS = [
  { title: "Chapter 1 — The Empty Case", objective: "Examine the case, question Pak Darto." },
  { title: "Chapter 2 — Lights and Lies", objective: "Follow the thief: booths, carousel, bianglala." },
  { title: "Chapter 3 — The Fortune Teller", objective: "Ask Mbak Wulan, then brave the haunted house." },
  { title: "Chapter 4 — Backstage", objective: "Open the caravan, fish the river." },
  { title: "Chapter 5 — The Grand Finale", objective: "Confront the magician before the last trick." }
];

// Quests in story order. Each carries three hint tiers, gentlest first.
PM.QUESTS = [
  { id: "case", chapter: 0, title: "The empty case",
    text: "The Keris Naga Api is gone from its case. Examine the case closely — grandfather's magnifier is in my satchel.",
    hints: ["The display case stands on the right of the market gate.",
            "Click the glass case to walk over and look inside.",
            "Examine the case: a red thread and a muddy footprint are waiting."] },
  { id: "darto", chapter: 0, title: "Question Pak Darto",
    text: "Pak Darto sells tickets by the gate. If anyone saw the thief arrive, it is him.",
    hints: ["Pak Darto is in the ticket booth, left of the arch.",
            "Talk to him and ask about the thief.",
            "Ask Pak Darto about the thief — he found a ticket stub by the case."] },
  { id: "lastri", chapter: 0, title: "Satay and secrets",
    text: "The muddy footprint leads to the food-stall row. Bu Lastri sees everything from her grill.",
    hints: ["Head right from the gate to the food-stall row.",
            "Bu Lastri needs her chili sauce restocked before she can chat. Check the crates.",
            "Take the chili bottle from the crates, give it to Bu Lastri, then ask about the caped man."] },
  { id: "rudi", chapter: 1, title: "The balloon-dart booth",
    text: "The caped man won a prize at Rudi's booth. Show Rudi the old coin and see what he remembers.",
    hints: ["The game booths are right of the food row.",
            "Show Rudi the old coin, then play his balloon-dart game.",
            "Pop 3 balloons: click when the moving marker crosses a balloon. Win the flashlight."] },
  { id: "batteries", chapter: 1, title: "Power for the flashlight",
    text: "A flashlight without batteries is just a metal tube. Joko at the carousel saw the thief drop something.",
    hints: ["The carousel is right of the booths.",
            "Talk to Joko, then search around the carousel base.",
            "Search the carousel base for the dropped batteries, then combine them with the flashlight."] },
  { id: "wheel", chapter: 1, title: "Ride the bianglala",
    text: "From the top of the ferris wheel I can see the whole market — and wherever our thief went.",
    hints: ["The bianglala is right of the carousel. Pak Karim runs it.",
            "Pay Pak Karim with the old coin and ride to the top.",
            "Ride the wheel, then use the brake lever: stop the gondola beside the red scarf to grab it."] },
  { id: "wulan", chapter: 2, title: "The fortune teller",
    text: "Mbak Wulan reads cards and people. My clues might mean more in her tent than in my notebook.",
    hints: ["Her tent is right of the bianglala. Go inside.",
            "Tell her what you found: the thread, the coin, the smell of clove and greasepaint.",
            "In the deduction, choose: red costume thread, old coin, clove and stage makeup."] },
  { id: "haunted", chapter: 2, title: "The mirror room",
    text: "The haunted house hides something behind its mirrors. My lit flashlight should keep the ghosts honest.",
    hints: ["The haunted house is right of the tent. Enter with the lit flashlight.",
            "Click each mirror to tilt it. Bounce the lamplight onto the portrait.",
            "Tilt the mirrors to angles 3, 1, 3 (watch the gold pips) and the portrait will reveal its secret."] },
  { id: "padlock", chapter: 3, title: "The caravan padlock",
    text: "Bramantyo's caravan is padlocked with four number wheels. Wulan said: the day the market was born.",
    hints: ["Backstage is right of the haunted house. You need the performer's pass to slip in.",
            "The poster scrap from the haunted house carries a date.",
            "The market was founded 12.07.1971 — set the padlock wheels to 1-2-0-7."] },
  { id: "dock", chapter: 3, title: "What the river keeps",
    text: "Pak Burhan saw Bramantyo throw a crate in the river. Whatever is inside, he wanted it gone.",
    hints: ["The river dock is right of backstage.",
            "Borrow Pak Burhan's rope and boat hook from the jetty.",
            "Combine rope + boat hook, then fish the floating crate out of the river."] },
  { id: "finale", chapter: 4, title: "The grand finale",
    text: "Midnight. Bramantyo will 'vanish' grandfather's keris on the main stage. Time to choose how this ends.",
    hints: ["The main stage is left of backstage. Bring the sheath and your evidence.",
            "Confront Bramantyo: expose him with the thread, scarf and sheath — or help his trick land.",
            "Ending A: show the evidence. Ending B: offer to help, then light the firecrackers on cue."] }
];

// Hotspot shorthand: id, label, verb, rect [x,y,w,h], stand point, look text,
// action id, extras (exit scene, visibility flags).
function H(id, name, verb, rect, stand, look, action, extra) {
  var h = { id: id, name: name, verb: verb, rect: rect, stand: stand, look: look, action: action || null };
  if (extra) for (var k in extra) h[k] = extra[k];
  return h;
}

// The thirteen scenes: walk band, resident characters, and every hotspot.
PM.SCENES = {
  gate: {
    name: "Market Gate", walkTop: 452, walkBottom: 578,
    npcs: [
      { id: "darto", x: 350, y: 512, scale: 0.94 },
      { id: "wiryo", x: 1018, y: 540, scale: 1.0 }
    ],
    hotspots: [
      H("case", "empty keris case", "Look at", [958, 362, 132, 96], [1018, 540],
        "The velvet cushion is empty. The Keris Naga Api sat here for forty years.", "examineCase"),
      H("darto", "Pak Darto", "Talk to", [306, 386, 92, 130], [396, 530], null, "talkDarto"),
      H("wiryo", "Mbah Wiryo", "Talk to", [976, 398, 88, 146], [940, 552], null, "talkWiryo"),
      H("banner", "market banner", "Look at", [478, 110, 324, 112], [640, 540],
        "PASAR MALAM NUSANTARA. Tonight is the last night — at dawn the whole market folds into trucks and memory."),
      H("lanternstall", "lantern stall", "Look at", [24, 300, 184, 200], [150, 548],
        "Paper lanterns in every colour a sunset ever invented. Grandfather says a market without lanterns is just a parking lot."),
      H("posterboard", "poster board", "Look at", [792, 326, 104, 138], [844, 548],
        "MALAM TERAKHIR — the last night. Grand finale at midnight: The Great Bramantyo and 'The Vanishing Heirloom'. Hm. Vanishing what, exactly?"),
      H("wheelview", "bianglala in the distance", "Look at", [742, 128, 330, 300], [700, 548],
        "The bianglala turns slowly over the market, gondolas glowing like paper lanterns with people inside."),
      H("stringlights", "string lights", "Look at", [120, 150, 380, 90], [320, 548],
        "Bulbs on sagging wires, chasing each other in circles. The pasar malam's heartbeat."),
      H("exit-food", "food-stall row", "Go to", [1196, 360, 84, 220], [1210, 548], null, null,
        { exit: "foodrow", enterAt: [90, 548] })
    ]
  },
  foodrow: {
    name: "Food-Stall Row", walkTop: 452, walkBottom: 578,
    npcs: [{ id: "lastri", x: 520, y: 512, scale: 0.96 }],
    hotspots: [
      H("lastri", "Bu Lastri", "Talk to", [478, 380, 88, 136], [580, 545], null, "talkLastri"),
      H("grill", "satay grill", "Look at", [390, 452, 262, 70], [520, 556],
        "Chicken satay over coconut charcoal, fanned to a glow. My stomach files a formal complaint."),
      H("teajar", "iced-tea jar", "Look at", [120, 374, 70, 100], [190, 548],
        "Es teh manis — sweet iced tea the colour of late afternoon. Five thousand a glass."),
      H("bakso", "bakso pot", "Look at", [906, 420, 104, 66], [956, 548],
        "Beef meatballs bobbing in broth with fried shallots. The steam alone could sell tickets."),
      H("crates", "supply crates", "Search", [706, 452, 110, 96], [752, 556],
        "Crates of bottles and banana leaves behind Bu Lastri's stall.", "searchCrates"),
      H("menu", "menu board", "Look at", [288, 426, 74, 100], [330, 552],
        "Sate 15, Bakso 12, Es teh 5. Honest prices, written in chalk and confidence."),
      H("exit-gate", "market gate", "Go to", [0, 360, 70, 220], [60, 548], null, null,
        { exit: "gate", enterAt: [1160, 548] }),
      H("exit-booths", "game booths", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
        { exit: "booths", enterAt: [90, 548] })
    ]
  },
  booths: {
    name: "Game Booths", walkTop: 452, walkBottom: 578,
    npcs: [{ id: "rudi", x: 640, y: 518, scale: 0.98 }],
    hotspots: [
      H("rudi", "Rudi", "Talk to", [598, 388, 86, 134], [706, 548], null, "talkRudi"),
      H("balloonwall", "balloon wall", "Play", [462, 296, 356, 210], [640, 556],
        "Thirty-two balloons in rainbow ranks, waiting for a dart with destiny.", "playDarts"),
      H("prizes", "prize shelf", "Look at", [470, 438, 340, 66], [640, 560],
        "A flashlight, a toy keris and a plush rabbit. One of these is coming home with me."),
      H("ringtoss", "ring-toss bottles", "Look at", [104, 348, 190, 120], [210, 548],
        "Bottles in a pyramid, rings on a peg. The laws of physics are not in the player's favour."),
      H("duckpond", "duck pond", "Look at", [962, 436, 250, 76], [1086, 552],
        "Numbered ducks sailing in circles, smug as little admirals."),
      H("balloons", "balloon bunch", "Look at", [348, 252, 96, 150], [392, 548],
        "Balloons straining at their strings like they have somewhere better to be."),
      H("exit-food", "food-stall row", "Go to", [0, 360, 70, 220], [60, 548], null, null,
        { exit: "foodrow", enterAt: [1160, 548] }),
      H("exit-carousel", "carousel", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
        { exit: "carousel", enterAt: [110, 548] })
    ]
  },
  carousel: {
    name: "Komidi Putar Carousel", walkTop: 452, walkBottom: 578,
    npcs: [
      { id: "joko", x: 1006, y: 530, scale: 0.98 },
      { id: "sinta", x: 268, y: 540, scale: 0.92 }
    ],
    hotspots: [
      H("joko", "Joko", "Talk to", [966, 402, 84, 132], [930, 552], null, "talkJoko"),
      H("sinta", "Sinta", "Talk to", [232, 430, 76, 114], [330, 556], null, "talkSinta"),
      H("horses", "carousel horses", "Look at", [420, 300, 500, 220], [640, 564],
        "Painted horses galloping nowhere at a stately pace, manes flying, saddles jewelled."),
      H("carouselbase", "carousel base", "Search", [470, 500, 400, 56], [640, 570],
        "Dust, confetti and whatever fairgoers drop in the dark.", "searchCarousel"),
      H("gulali", "cotton-candy tree", "Look at", [268, 330, 112, 140], [330, 556],
        "Gulali — spun sugar clouds on sticks. Sinta makes them look like weather."),
      H("lever", "carousel lever", "Look at", [1032, 424, 84, 124], [1010, 556],
        "Joko's lever. PUTAR means turn, and he guards it like a ship's wheel."),
      H("exit-booths", "game booths", "Go to", [0, 360, 70, 220], [60, 548], null, null,
        { exit: "booths", enterAt: [1160, 548] }),
      H("exit-wheel", "bianglala ferris wheel", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
        { exit: "wheel", enterAt: [110, 548] })
    ]
  },
  wheel: {
    name: "Bianglala Ferris Wheel", walkTop: 452, walkBottom: 578,
    npcs: [{ id: "karim", x: 992, y: 524, scale: 0.98 }],
    hotspots: [
      H("karim", "Pak Karim", "Talk to", [950, 396, 86, 132], [902, 550], null, "talkKarim"),
      H("gondola", "boarding gondola", "Ride", [404, 452, 210, 66], [520, 552],
        "The next gondola swings in, door open, smelling of rain and popcorn.", "rideWheel"),
      H("brake", "brake lever", "Use", [784, 404, 80, 144], [800, 556],
        "The brake lever. Pak Karim can stop the wheel with a gondola exactly where he wants it.", "useBrake"),
      H("scarfspot", "red scarf on the strut", "Look at", [616, 316, 76, 100], [668, 552],
        "Something red is snagged high on the support strut, fluttering like a flag of surrender.", null,
        { unless: "scarfTaken" }),
      H("heightsign", "height sign", "Look at", [1128, 352, 126, 80], [1170, 552],
        "24 METER. From the top, the whole market is a tray of jewels."),
      H("bench", "bench", "Look at", [92, 486, 158, 70], [170, 556],
        "A bench for watching the wheel and eating things on sticks. A noble purpose."),
      H("exit-carousel", "carousel", "Go to", [0, 360, 70, 220], [60, 548], null, null,
        { exit: "carousel", enterAt: [1160, 548] }),
      H("exit-tent", "fortune teller's tent", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
        { exit: "tent", enterAt: [110, 548] })
    ]
  }
};

// Scenes 6-13: tent, haunted house, backstage, caravan, dock and the finale stage.
PM.SCENES.tent = {
  name: "Fortune Teller's Tent", walkTop: 452, walkBottom: 578, npcs: [],
  hotspots: [
    H("tentdoor", "tent doorway", "Go in", [576, 372, 128, 176], [640, 556],
      "Warm light and incense spill from the doorway. The cards are already shuffling themselves, probably.", null,
      { exit: "tentin", enterAt: [1120, 552] }),
    H("tentsign", "Mbak Wulan's sign", "Look at", [436, 222, 408, 60], [640, 552],
      "MBAK WULAN · PERAMAL — fortune teller. Below, in smaller paint: 'No refunds on destiny.'"),
    H("offering", "offering table", "Look at", [424, 462, 110, 90], [478, 556],
      "Flowers, fruit and incense for the spirits of the market. They have good taste."),
    H("aframe", "A-frame sign", "Look at", [872, 446, 92, 106], [916, 556],
      "NASIB ANDA? — 'Your fate?' A crescent moon winks from the board."),
    H("bunting", "moon-and-star bunting", "Look at", [400, 286, 480, 80], [640, 556],
      "Gold stars and teal crescents strung across the tent. The night sky, but tidier."),
    H("exit-wheel", "bianglala ferris wheel", "Go to", [0, 360, 70, 220], [60, 548], null, null,
      { exit: "wheel", enterAt: [1160, 548] }),
    H("exit-haunted", "haunted house", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
      { exit: "haunted", enterAt: [110, 548] })
  ]
};
PM.SCENES.tentin = {
  name: "Inside the Tent", walkTop: 470, walkBottom: 582,
  npcs: [{ id: "wulan", x: 786, y: 484, scale: 0.96 }],
  hotspots: [
    H("wulan", "Mbak Wulan", "Talk to", [742, 336, 90, 150], [700, 562], null, "talkWulan"),
    H("crystal", "crystal ball", "Look at", [584, 316, 112, 112], [640, 562],
      "Mist swirls inside the crystal ball, briefly forming a ferris wheel, a keris, and what might be my face."),
    H("tarotspread", "tarot spread", "Look at", [462, 408, 190, 70], [560, 562],
      "Five cards face down in a fan. The middle one is The Moon — things are not what they seem."),
    H("candles", "candles", "Look at", [428, 376, 54, 84], [470, 560],
      "Two fat candles, flames leaning toward the conversation like eavesdroppers."),
    H("potions", "potion shelf", "Look at", [80, 238, 228, 130], [200, 558],
      "Bottles of coloured liquid labelled in looping script: 'courage', 'luck', 'do not shake'."),
    H("charms", "hanging charms", "Look at", [104, 96, 320, 120], [260, 556],
      "Crescent charms turning slowly on threads, catching candlelight."),
    H("exit-tent", "tent doorway", "Go out", [1074, 262, 138, 290], [1120, 556], null, null,
      { exit: "tent", enterAt: [640, 556] })
  ]
};
PM.SCENES.haunted = {
  name: "Rumah Hantu — Haunted House", walkTop: 452, walkBottom: 578, npcs: [],
  hotspots: [
    H("haunteddoor", "haunted house door", "Go in", [580, 336, 120, 220], [640, 560],
      "A ghost-faced knocker grins at me. Five thousand rupiah of pure courage required.", "enterHaunted"),
    H("hauntedsign", "RUMAH HANTU sign", "Look at", [446, 208, 388, 62], [640, 552],
      "RUMAH HANTU — haunted house. One letter flickers like it is trying to warn me."),
    H("litwindow", "lit window", "Look at", [456, 304, 88, 106], [500, 552],
      "A shadow crosses the lit window. Probably a curtain. Probably."),
    H("boardedwindow", "boarded window", "Look at", [736, 304, 88, 106], [780, 552],
      "Boarded up from the inside, which is exactly the wrong side for comfort."),
    H("pumpkin", "carved pumpkin", "Look at", [418, 532, 70, 62], [452, 570],
      "A grinning pumpkin with a candle inside. He knows something and he is not telling."),
    H("priceboard", "price board", "Look at", [382, 450, 176, 48], [470, 556],
      "MASUK 5 RIBU — entry five thousand. Fear, reasonably priced."),
    H("exit-tent", "fortune teller's tent", "Go to", [0, 360, 70, 220], [60, 548], null, null,
      { exit: "tent", enterAt: [1160, 548] }),
    H("exit-backstage", "backstage caravans", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
      { exit: "backstage", enterAt: [110, 548], needs: "pass",
        lockedText: "A rope and a stern sign: ARTISTS ONLY. I need a performer's pass to slip backstage." })
  ]
};
PM.SCENES.hauntedin = {
  name: "The Mirror Room", walkTop: 470, walkBottom: 582, npcs: [], dark: true,
  hotspots: [
    H("mirror1", "first mirror", "Tilt", [388, 300, 86, 130], [430, 566],
      "A tall oval mirror on a stand. It tilts with a click, like it enjoys this.", "tiltMirror1"),
    H("mirror2", "middle mirror", "Tilt", [598, 262, 86, 130], [640, 566],
      "The middle mirror. Something pale and polite looks back from inside it.", "tiltMirror2"),
    H("mirror3", "third mirror", "Tilt", [796, 300, 86, 130], [838, 566],
      "The third mirror, angled toward the portrait. Lamplight wants to travel.", "tiltMirror3"),
    H("portrait", "founder's portrait", "Look at", [1000, 82, 216, 272], [1050, 562],
      "The house's founder, stern as a tax audit. Her eyes follow me. Her frame hides something, I can feel it."),
    H("lamp", "oil lamp", "Look at", [156, 330, 82, 96], [220, 560],
      "A fixed oil lamp, burning steady. Its beam is the key to this room."),
    H("armour", "suit of armour", "Look at", [52, 226, 116, 256], [150, 562],
      "A suit of armour with a red plume. Empty. I checked twice. It checked back."),
    H("compartment", "hidden compartment", "Open", [1026, 386, 162, 98], [1080, 564],
      "A compartment sprang open under the portrait!", "openCompartment",
      { when: "portraitLit" }),
    H("shardspot", "glint on the floor", "Take", [700, 528, 70, 40], [730, 570],
      "A shard of mirror on the floorboards, catching the lamplight.", "takeShard",
      { unless: "shardTaken" }),
    H("exit-haunted", "door out", "Go out", [4, 294, 92, 258], [90, 560], null, null,
      { exit: "haunted", enterAt: [640, 562] })
  ]
};
PM.SCENES.backstage = {
  name: "Backstage Caravans", walkTop: 452, walkBottom: 578, npcs: [],
  hotspots: [
    H("padlock", "caravan padlock", "Use", [1046, 356, 96, 110], [1094, 556],
      "A four-wheel combination padlock on Bramantyo's door. The wheels wait for a date.", "openPadlock",
      { unless: "caravanOpen" }),
    H("caravandoor", "Bramantyo's caravan door", "Go in", [1040, 330, 120, 220], [1094, 556],
      "The padlock hangs open. Inside: makeup, costumes, and hopefully answers.", null,
      { exit: "caravanin", enterAt: [120, 556], when: "caravanOpen" }),
    H("wulancaravan", "Wulan's caravan", "Look at", [70, 268, 420, 268], [300, 554],
      "Mbak Wulan's caravan, lamplit and smelling of incense. A crescent is painted by the door."),
    H("wayangscreen", "wayang shadow screen", "Look at", [528, 324, 200, 162], [624, 560],
      "Four shadow puppets hang on the screen, out of story order. The dalang would weep.", "wayangPuzzle"),
    H("costumes", "costume laundry line", "Look at", [520, 258, 240, 110], [640, 554],
      "Capes and tailcoats drying on a line, dancing a little in the night breeze."),
    H("propcrates", "prop crates", "Search", [492, 486, 110, 76], [540, 562],
      "Crates stencilled FRAGILE, MAGIC, and DO NOT SHAKE (AGAIN).", "searchProps"),
    H("exit-haunted", "haunted house", "Go to", [0, 360, 70, 220], [60, 548], null, null,
      { exit: "haunted", enterAt: [1160, 548] }),
    H("exit-dock", "river dock", "Go to", [1206, 360, 74, 220], [1216, 548], null, null,
      { exit: "dock", enterAt: [110, 548] }),
    H("exit-stage", "main stage", "Go to", [330, 120, 200, 120], [430, 548],
      "Beyond the caravans, the main stage glows. The finale starts at midnight.", "goStage")
  ]
};
PM.SCENES.caravanin = {
  name: "Inside Bramantyo's Caravan", walkTop: 470, walkBottom: 582, npcs: [],
  hotspots: [
    H("makeup", "makeup table", "Look at", [326, 392, 310, 60], [480, 564],
      "Greasepaint pots, brushes, and a tin of clove cigarettes. The smell from the satay stall — confirmed.", "examineMakeup"),
    H("mirror", "bulb-ringed mirror", "Look at", [398, 188, 186, 244], [490, 562],
      "Fourteen bulbs chase each other around the mirror. Even the furniture here performs."),
    H("rack", "costume rack", "Search", [752, 236, 316, 230], [900, 564],
      "Capes and tailcoats in a row. One cape is missing its red silk scarf.", "searchRack"),
    H("trunk", "locked trunk", "Open", [784, 446, 242, 106], [905, 568],
      "A heavy trunk with brass bands and a keyhole that looks recently used.", "openTrunk"),
    H("programme", "show programme", "Look at", [1068, 208, 136, 184], [1120, 560],
      "TONIGHT: The Great Bramantyo presents 'The Vanishing Heirloom'. He is going to vanish grandfather's keris. On stage. For applause."),
    H("window", "round window", "Look at", [84, 144, 132, 132], [160, 556],
      "Through the porthole, the bianglala turns over the market like a slow lighthouse."),
    H("exit-backstage", "caravan door", "Go out", [10, 310, 96, 242], [100, 560], null, null,
      { exit: "backstage", enterAt: [1094, 556] })
  ]
};
PM.SCENES.dock = {
  name: "River Dock", walkTop: 452, walkBottom: 578,
  npcs: [{ id: "burhan", x: 430, y: 536, scale: 1.0 }],
  hotspots: [
    H("burhan", "Pak Burhan", "Talk to", [388, 404, 86, 136], [492, 556], null, "talkBurhan"),
    H("boat", "Pak Burhan's boat", "Look at", [724, 356, 356, 180], [820, 560],
      "A wooden river boat with an eye painted on the prow, watching the current for trouble."),
    H("crate", "floating crate", "Look at", [1024, 434, 84, 74], [1010, 562],
      "A crate bobbing mid-river, stencilled with a magician's star. Too far to reach by hand.", "fishCrate",
      { unless: "crateRetrieved" }),
    H("rope", "coil of rope", "Take", [580, 470, 66, 58], [612, 556],
      "A coil of good river rope on the jetty.", "takeRope", { unless: "ropeTaken" }),
    H("hook", "boat hook", "Take", [468, 472, 66, 60], [510, 558],
      "A long boat hook leaning on a crate.", "takeHook", { unless: "hookTaken" }),
    H("lanternpost", "lantern post", "Look at", [668, 366, 76, 140], [700, 556],
      "A lantern on a post, painting a gold road across the black water."),
    H("fishtrap", "fish trap", "Look at", [356, 506, 88, 56], [398, 562],
      "A woven fish trap, empty. The river keeps its secrets tonight."),
    H("cat", "sleeping cat", "Look at", [196, 516, 84, 44], [240, 562],
      "The dock cat, asleep on a warm crate, tail twitching at dream-fish. She saw everything and will tell nothing. Professional."),
    H("exit-backstage", "backstage caravans", "Go to", [0, 360, 70, 220], [60, 548], null, null,
      { exit: "backstage", enterAt: [1160, 548] })
  ]
};
PM.SCENES.stage = {
  name: "Panggung Utama — Main Stage", walkTop: 470, walkBottom: 584,
  npcs: [
    { id: "bramantyo", x: 760, y: 468, scale: 1.06 },
    { id: "wiryo", x: 330, y: 556, scale: 0.98 }
  ],
  hotspots: [
    H("bramantyo", "The Great Bramantyo", "Talk to", [712, 316, 98, 156], [660, 540], null, "talkBramantyo"),
    H("wiryo-stage", "Mbah Wiryo", "Talk to", [290, 424, 84, 136], [398, 562], null, "talkWiryoStage"),
    H("gongs", "gamelan gongs", "Play", [258, 340, 196, 118], [360, 548],
      "Three bronze gongs, deep to bright. The finale pattern lives in the wayang story: king, hero, servant, ogre.", "playGongs"),
    H("curtain", "velvet curtain", "Look at", [240, 130, 150, 330], [330, 548],
      "Red velvet, gold rope, a century of applause soaked into the folds."),
    H("backdrop", "painted backdrop", "Look at", [470, 128, 360, 120], [640, 548],
      "MALAM TERAKHIR — the last night, painted larger than life."),
    H("footlights", "footlights", "Look at", [280, 424, 720, 44], [640, 556],
      "A row of footlights turning the stage edge into a line of small suns."),
    H("exit-backstage", "backstage", "Go to", [0, 360, 70, 220], [60, 548], null, null,
      { exit: "backstage", enterAt: [430, 548] })
  ]
};

// Item combinations: using one item on another (either order) yields a result.
PM.COMBOS = [
  { a: "flashlight", b: "batteries", gives: "torch",
    line: "Batteries in, switch on — a bright honest beam. The haunted house just lost its best argument." },
  { a: "rope", b: "hook", gives: "grapple",
    line: "Rope tied fast to the boat hook. Now I can fish for whatever Bramantyo threw away." },
  { a: "thread", b: "scarf", gives: null,
    line: "The thread matches the scarf's silk exactly — same dye, same weave. Evidence, gift-wrapped." },
  { a: "magnifier", b: "stub", gives: null,
    line: "Under the magnifier: ticket 0712, and a smudge of greasepaint on the corner. Makeup again." },
  { a: "magnifier", b: "coin", gives: null,
    line: "A wayang dancer stamped in old bronze. Stage money — the kind a performer carries." },
  { a: "tarot", b: "mirror", gives: null,
    line: "The Moon card and a mirror shard. Wulan would call that a sentence. I call it a hint." }
];

// Dialogue trees: lines play in order, then branching choices may set flags,
// hand over items, advance quests or jump to another tree. Who is speaking is a
// character id from characters.js; "sari" is the detective herself.
PM.DIALOGUES = {
  opening: { lines: [
    ["wiryo", "Sari! Thank the lanterns you're here. The Keris Naga Api — gone from its case. Stolen, not an hour ago."],
    ["sari", "Grandfather, breathe. Whoever took it is still inside the market. The pasar malam doesn't pack up until dawn."],
    ["wiryo", "That keris has guarded this family for five generations. Find it before the last trick of the night, detective."],
    ["sari", "Then I'd better start where every good case starts: the scene of the crime. That empty case."]
  ]},
  wiryo_intro: { lines: [
    ["wiryo", "Forty years that keris sat in my stall, and tonight of all nights — the last night — someone takes it."],
    ["sari", "Did you see anyone near the case, Mbah?"],
    ["wiryo", "I was arguing with the wind about my awning. When I turned back, the lid was open and the cushion empty."]
  ], choices: [
    { text: "Tell me about the keris.", goto: "wiryo_keris" },
    { text: "I'll find it before dawn.", lines: [
      ["wiryo", "I know you will. You have your grandmother's eyes and my stubbornness. A dangerous combination."]] }
  ]},
  wiryo_keris: { lines: [
    ["wiryo", "The Keris Naga Api — the Fire Dragon keris. Meteor iron in the blade, a dragon in the pamor pattern."],
    ["wiryo", "Collectors offered me a house for it once. I told them some things are not for sale, only for keeping."],
    ["sari", "And tonight someone decided to keep it themselves. Not on my watch, Mbah."]
  ]},
  darto_intro: { lines: [
    ["darto", "Evening, Sari! Tickets for the bianglala? Best view in the market, and I say that as a man who sells them."],
    ["sari", "Not tonight, Pak Darto. Grandfather's keris was stolen from its case. Did you see anything?"]
  ], choices: [
    { text: "Who came near the case at dusk?", goto: "darto_thief" },
    { text: "How is business on the last night?", goto: "darto_market" },
    { text: "Keep an eye out for me.", lines: [
      ["darto", "Both eyes, detective. And the one in the back of my head my wife swears I have."]] }
  ]},
  darto_thief: { lines: [
    ["darto", "Now that you ask... a tall fellow in a magician's cape stopped by the case at dusk. Admired it a long time."],
    ["darto", "When he left, I found this ticket stub by the stall. Number 0712. Not one of mine — I keep mine in order."],
    ["sari", "A cape, a long look, and a dropped stub. Pak Darto, you're a treasure."],
    ["darto", "Tell that to my wife. Here, take the stub — evidence, yes?"]
  ], choices: [
    { text: "Take the ticket stub.", give: "stub", set: "gotStub", lines: [
      ["sari", "Evidence indeed. If you see the cape again, shout. Loudly. In harmony, if possible."]] }
  ]},
  darto_market: { lines: [
    ["darto", "Last night of the season! Tomorrow we fold the whole market into trucks and drive to the next town."],
    ["darto", "Fifty years I've sold tickets. The bianglala turns, the lanterns sway, and somebody always loses a sandal."]
  ]},
  lastri_intro: { lines: [
    ["lastri", "Sari! Sit, sit — satay first, questions after. That is the rule of my stall and of life."],
    ["sari", "I wish I could, Bu Lastri. Grandfather's keris was stolen. A man in a cape, smelling of... something. Did he pass here?"],
    ["lastri", "A cape? Hmm. My sambal ran out an hour ago and my memory runs on sambal. Fetch me a bottle from the crates, then we talk."]
  ]},
  lastri_chili: { lines: [
    ["lastri", "Ah, my sambal! Now my brain works again. Yes — a tall man in a cape bought satay at dusk."],
    ["lastri", "He paid with this old coin, see? Wayang dancer on it. And he smelled of clove cigarettes and stage makeup."],
    ["lastri", "Then he hurried toward the game booths, checking his pocket like it held something precious."],
    ["sari", "Clove, greasepaint, an old coin, and the booths. Bu Lastri, your sambal is a detective's best friend."]
  ], choices: [
    { text: "Take the old coin.", give: "coin", set: "gotCoin", lines: [
      ["lastri", "Take it, take it. And when you catch him, bring him here. I'll feed him satay until he confesses."]] }
  ]},
  lastri_thief: { lines: [
    ["lastri", "The caped man? Clove smoke, greasepaint, old coin, off to the booths. That is all my grill saw, detective."]
  ]},
  rudi_intro: { lines: [
    ["rudi", "Step up, step up! Three darts, three balloons, one prize! Sari — detective discount: free advice with every game."],
    ["sari", "I'm looking for a tall man in a magician's cape, Rudi. He won a prize here at dusk."]
  ], choices: [
    { text: "Show him the old coin.", goto: "rudi_coin", if: "gotCoin" },
    { text: "What prizes can I win?", goto: "rudi_prize" },
    { text: "Maybe later.", lines: [["rudi", "The balloons aren't going anywhere. Well. Unless you pop them."]] }
  ]},
  rudi_coin: { lines: [
    ["rudi", "That coin! He tried to pay me with one just like it — stage money, I told him. He laughed and paid cash."],
    ["rudi", "Won himself a prize, too. Chose the red silk scarf, of all things. Then off toward the carousel, whistling."],
    ["sari", "A red scarf. Like the thread on the case latch. Rudi, I need to win that flashlight on your shelf."],
    ["rudi", "For the detective? One dart, on the house. Pop three balloons and the flashlight is yours. Aim true!"]
  ], choices: [
    { text: "Take the dart.", give: "dart", set: "gotDart", lines: [
      ["sari", "One dart, three balloons. No pressure, Sari."]] }
  ]},
  rudi_prize: { lines: [
    ["rudi", "Top shelf: a flashlight, a toy keris, and a plush rabbit named Colonel Fluff. Pop three balloons, pick your prize."]
  ]},
  joko_intro: { lines: [
    ["joko", "Mind the horses, Sari! Komidi putar waits for no one. Well — it waits for me. I have the lever."],
    ["sari", "Joko, a man in a cape came past here at dusk. Did you notice anything?"],
    ["joko", "He stopped right there, patted his pockets like he'd lost something, and hurried on to the bianglala. Dropped something shiny by the base, I think."]
  ]},
  joko_batteries: { lines: [
    ["joko", "Batteries! So that's what he dropped. His loss, your flashlight's gain, detective."]
  ]},
  sinta_intro: { lines: [
    ["sinta", "Gulali, Kak Sari? Pink cloud, blue cloud, or the secret yellow one?"],
    ["sari", "Later, Sinta. I'm hunting a thief in a cape. Did he pass the carousel?"],
    ["sinta", "He bought a pink gulali and asked when the finale starts. Midnight, I told him. He smiled like a cat in a fish market."]
  ], choices: [
    { text: "Tell me about the wayang puppets.", goto: "sinta_wayang" },
    { text: "Keep selling clouds, Sinta.", lines: [
      ["sinta", "One day I'll sell a real cloud. You'll see."]] }
  ]},
  sinta_wayang: { lines: [
    ["sinta", "Grandpa dalang taught me: every story starts with the KING, then the HERO, then the funny SERVANT, and the OGRE comes last."],
    ["sinta", "King, hero, servant, ogre. If the puppets are out of order, the story can't be told and the box won't open."],
    ["sari", "King, hero, servant, ogre. Noted in the official notebook, Sinta. Thank you."]
  ]},
  karim_intro: { lines: [
    ["karim", "Assalamualaikum, Sari. The bianglala turns for everyone tonight — even detectives."],
    ["sari", "Waalaikumsalam, Pak Karim. I need eyes over the whole market. A ride to the top?"],
    ["karim", "One old coin, or five thousand new rupiah. The wheel is not sentimental, but I am."]
  ], choices: [
    { text: "Pay with the old coin and ride.", goto: "karim_ride", if: "gotCoin", unless: "rodeWheel" },
    { text: "Did a caped man ride tonight?", lines: [
      ["karim", "He rode alone at dusk, watching the backstage caravans the whole way round. Performers always watch the caravans."]] },
    { text: "Not yet, Pak.", lines: [["karim", "The wheel will wait. It has waited forty years; it is good at it."]] }
  ]},
  karim_ride: { lines: [
    ["karim", "An old coin! Haven't seen one since I was a boy. Up you go, detective — mind the sway at the top."],
    ["sari", "The whole market below me... lanterns, steam, the stage. And there — backstage, a tall figure in a cape slipping between the caravans!"],
    ["sari", "And something red is snagged on the strut below. A scarf! Pak Karim — can you stop my gondola beside it on the way down?"],
    ["karim", "With the brake lever, if your timing is brave. Pull it when the gondola swings past the scarf!"]
  ]},
  karim_scarf: { lines: [
    ["karim", "Got it! A red silk scarf, and not a thread out of place. The wheel provides, detective."]
  ]},
  wulan_intro: { lines: [
    ["wulan", "Come in, Sari. The cards told me a detective would visit, carrying questions and smelling of satay smoke."],
    ["sari", "Mbak Wulan, grandfather's keris was stolen. I have clues, but they don't speak yet."],
    ["wulan", "Then let us make them speak. Tell me what you found, and choose carefully — the cards dislike guessing."]
  ], choices: [
    { text: "Lay out my clues.", goto: "wulan_deduction" },
    { text: "Read my fortune instead.", goto: "wulan_cards" }
  ]},
  wulan_deduction: { lines: [
    ["wulan", "Three truths, detective. First: what did the empty case give you?"]
  ], choices: [
    { text: "A red silk thread — costume thread.", goto: "wulan_deduction2", lines: [
      ["wulan", "Costume silk. Not a thief of opportunity — a performer. He paid Bu Lastri with an old coin, stage money."]] },
    { text: "A broken lock and splinters.", lines: [
      ["wulan", "No. The lid was opened gently, by someone who knew it. Look again in your mind, detective."]], goto: "wulan_deduction" },
    { text: "Nothing at all.", lines: [
      ["wulan", "The case gave you a thread of red silk. Even empty things speak. Again."]], goto: "wulan_deduction" }
  ]},
  wulan_deduction2: { lines: [
    ["wulan", "And the third truth: what did Bu Lastri's grill smell on him?"]
  ], choices: [
    { text: "Clove cigarettes and stage makeup.", goto: "wulan_reveal" },
    { text: "Rain and river mud.", lines: [
      ["wulan", "Mud on his shoes, yes — but the smell, detective. Clove and greasepaint. A stage smell."]], goto: "wulan_deduction2" }
  ]},
  wulan_reveal: { lines: [
    ["wulan", "Red costume silk. Stage money. Clove and greasepaint. Your thief performs tonight, Sari."],
    ["wulan", "The Great Bramantyo. His caravan is backstage, padlocked with four wheels. The code is the day this market was born."],
    ["wulan", "Take my old performer's pass — backstage doors open for it. And The Moon card, for the dark places."],
    ["sari", "Bramantyo. The magician. 'The Vanishing Heirloom' — he's going to vanish grandfather's keris on stage."]
  ], choices: [
    { text: "Take the pass and the card.", give: "pass", set: "gotPass", lines: [
      ["wulan", "The haunted house keeps a secret behind its mirrors, too. Lamplight knows the way. Go carefully, detective."]] }
  ]},
  wulan_cards: { lines: [
    ["wulan", "The Moon. Things are not what they seem, and mirrors lie politely. A tall man, a red thread, a stage at midnight."],
    ["sari", "That's... uncomfortably specific for a card, Mbak."],
    ["wulan", "The cards are only specific when you already know the answer, detective."]
  ]},
  burhan_intro: { lines: [
    ["burhan", "Evening, Sari. Mind the jetty — the river is in a taking mood tonight."],
    ["sari", "Pak Burhan, did a man in a cape come to the dock tonight?"],
    ["burhan", "He did. Threw a crate in the river, watched it float, and left whistling. Whatever's inside, he wanted it gone."],
    ["burhan", "My rope and boat hook are on the jetty. Borrow them — a detective's fishing is better than no fishing."]
  ]},
  burhan_crate: { lines: [
    ["burhan", "Firecrackers! He threw away a whole string of them. A magician afraid of noise — now there's a clue with a fuse."]
  ]},
  bramantyo_finale: { lines: [
    ["bramantyo", "Ladies and gentlemen! For my final trick of the season — The Vanishing Heirloom!"],
    ["sari", "Not so fast, Bramantyo. Before anything vanishes, the audience deserves the truth about grandfather's keris."],
    ["bramantyo", "The little detective. Come to spoil the show, or to see how it's done?"]
  ], choices: [
    { text: "Show the evidence: thread, scarf, sheath.", goto: "bramantyo_expose" },
    { text: "Help the trick land — and return the keris.", goto: "bramantyo_encore", if: "gotCrackers" },
    { text: "Step away from the keris.", lines: [
      ["bramantyo", "Or what, detective? You'll arrest me with a magnifying glass? Choose, Sari — the crowd is watching."]],
      goto: "bramantyo_finale" }
  ]},
  bramantyo_expose: { lines: [
    ["sari", "Red costume silk from the case latch. Your scarf, rescued from the bianglala. And the empty sheath, from your own trunk."],
    ["sari", "You stole the Keris Naga Api to vanish it on stage and keep it. The crowd can see the evidence, Bramantyo."],
    ["bramantyo", "I... it was only for the trick! A real heirloom, a real vanish — they'd have talked about it for years!"],
    ["wiryo", "They will talk about this instead, young man. Give my granddaughter the keris."],
    ["bramantyo", "Take it. Take it! The Great Bramantyo... apologises. To the family, and to the market."]
  ]},
  bramantyo_encore: { lines: [
    ["sari", "Here's my offer, Bramantyo. The trick lands, the crowd gasps, and the keris reappears in grandfather's hands."],
    ["sari", "You return it in front of everyone, I keep your secret, and nobody's last night is ruined."],
    ["bramantyo", "You would... help me? After I stole it? Detective, you have a showman's heart. On my cue, then — the firecrackers!"],
    ["bramantyo", "Ladies and gentlemen — the heirloom was never gone. It was only waiting to come home!"]
  ]},
  wiryo_finale: { lines: [
    ["wiryo", "Whatever you choose, Sari, choose it like a detective and finish it like family."]
  ]},
  wiryo_stage: { lines: [
    ["wiryo", "Front row, as always. Forty years I've watched the finale from this seat. Make this one count, Sari."]
  ]}
};
