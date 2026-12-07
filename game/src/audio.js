// audio.js — every sound in Misteri Pasar Malam is synthesised with WebAudio:
// a gamelan-flavoured pentatonic loop (metallophone plucks over a soft gong),
// crowd murmur, crickets, and effects for clicks, pickups, pops and gongs.
// No audio files, no network. Sound starts on the first click, M mutes.
"use strict";
var PM = window.PM || (window.PM = {});

PM.Audio = {
  ctx: null, master: null, musicGain: null, muted: false, started: false,
  step: 0, nextNoteTime: 0, timer: null,

  init: function () {
    if (this.ctx) { if (this.ctx.state === "suspended") this.ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.9;
    this.master.connect(this.ctx.destination);
    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.5;
    this.musicGain.connect(this.master);
    this.startAmbience();
    this.startMusic();
    this.started = true;
  },
  setMuted: function (muted) {
    this.muted = muted;
    if (this.master) this.master.gain.value = muted ? 0 : 0.9;
  },
  // Duck the music under dialogue so lines land in a quieter market.
  duck: function (on) {
    if (!this.musicGain || !this.ctx) return;
    var target = on ? 0.22 : 0.5;
    this.musicGain.gain.cancelScheduledValues(this.ctx.currentTime);
    this.musicGain.gain.linearRampToValueAtTime(target, this.ctx.currentTime + 0.45);
  },
  footstep: function () { this.noise(0.07, 0.05, 300, "lowpass"); },

  // Crowd murmur: looped filtered noise with slow swells. Crickets: pulsed
  // high sine chirps. Both sit far under the music.
  startAmbience: function () {
    var ctx = this.ctx;
    var len = ctx.sampleRate * 3;
    var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02; // brown-ish rumble
      data[i] = last * 3.2;
    }
    var crowd = ctx.createBufferSource();
    crowd.buffer = buffer; crowd.loop = true;
    var crowdFilter = ctx.createBiquadFilter();
    crowdFilter.type = "bandpass"; crowdFilter.frequency.value = 520; crowdFilter.Q.value = 0.55;
    var crowdGain = ctx.createGain(); crowdGain.gain.value = 0.16;
    var swell = ctx.createOscillator(); swell.frequency.value = 0.07;
    var swellGain = ctx.createGain(); swellGain.gain.value = 0.05;
    swell.connect(swellGain); swellGain.connect(crowdGain.gain);
    crowd.connect(crowdFilter); crowdFilter.connect(crowdGain); crowdGain.connect(this.master);
    crowd.start(); swell.start();
    // Crickets.
    var cricket = ctx.createOscillator(); cricket.type = "sine"; cricket.frequency.value = 4300;
    var cricketGain = ctx.createGain(); cricketGain.gain.value = 0;
    var pulse = ctx.createOscillator(); pulse.type = "square"; pulse.frequency.value = 13;
    var pulseGain = ctx.createGain(); pulseGain.gain.value = 0.012;
    var pulseOffset = ctx.createConstantSource(); pulseOffset.offset.value = 0.012;
    pulse.connect(pulseGain); pulseGain.connect(cricketGain.gain);
    pulseOffset.connect(cricketGain.gain);
    cricket.connect(cricketGain); cricketGain.connect(this.master);
    cricket.start(); pulse.start(); pulseOffset.start();
  },

  // Slendro-flavoured scale and a gentle interlocking melody (kotekan feel):
  // two metallophone voices answering each other over a low gong cycle.
  SCALE: [0, 2, 5, 7, 10, 12, 14, 17],           // semitones from the root
  ROOT: 261.63,                                    // middle C
  MELODY_A: [4, -1, 5, 4, 3, -1, 4, -1, 2, -1, 3, 2, 1, -1, 2, -1,
             4, -1, 5, 6, 5, -1, 4, 3, 2, -1, 1, 2, 0, -1, -1, -1],
  MELODY_B: [-1, 2, -1, 3, -1, 2, -1, 1, -1, 1, -1, 2, -1, 0, -1, 1,
             -1, 3, -1, 4, -1, 3, -1, 2, -1, 0, -1, 1, -1, 0, -1, -1],
  startMusic: function () {
    this.step = 0;
    this.nextNoteTime = this.ctx.currentTime + 0.1;
    var self = this;
    this.timer = setInterval(function () { self.schedule(); }, 90);
  },
  schedule: function () {
    if (!this.ctx) return;
    var stepDur = 0.34;
    while (this.nextNoteTime < this.ctx.currentTime + 0.28) {
      var idx = this.step % 32;
      var a = this.MELODY_A[idx], b = this.MELODY_B[idx];
      if (a >= 0) this.pluck(this.noteFreq(a, 1), this.nextNoteTime, 0.20, 1.5);
      if (b >= 0) this.pluck(this.noteFreq(b, 0), this.nextNoteTime + stepDur / 2, 0.13, 1.1);
      if (idx % 16 === 0) this.gong(this.noteFreq(0, -1), this.nextNoteTime, 0.16, 4.5);
      if (idx % 8 === 4) this.pluck(this.noteFreq(0, -1), this.nextNoteTime, 0.10, 2.2);
      this.nextNoteTime += stepDur;
      this.step++;
    }
  },
  noteFreq: function (degree, octave) {
    var semi = this.SCALE[degree % this.SCALE.length] + 12 * Math.floor(degree / this.SCALE.length);
    return this.ROOT * Math.pow(2, (semi + octave * 12) / 12);
  },
  // A metallophone pluck: bright attack, long shimmering decay, two partials.
  pluck: function (freq, when, vol, decay) {
    var ctx = this.ctx;
    [[1, 1], [2.76, 0.34], [5.4, 0.12]].forEach(function (partial) {
      var osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * partial[0];
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0, when);
      gain.gain.linearRampToValueAtTime(vol * partial[1], when + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);
      osc.connect(gain); gain.connect(PM.Audio.musicGain);
      osc.start(when); osc.stop(when + decay + 0.1);
    });
  },
  // A deep gong: inharmonic partials swelling then fading.
  gong: function (freq, when, vol, decay) {
    var ctx = this.ctx;
    [[1, 1], [1.48, 0.6], [2.09, 0.42], [2.94, 0.25]].forEach(function (partial) {
      var osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * partial[0];
      var gain = ctx.createGain();
      gain.gain.setValueAtTime(0, when);
      gain.gain.linearRampToValueAtTime(vol * partial[1], when + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + decay);
      osc.connect(gain); gain.connect(PM.Audio.musicGain);
      osc.start(when); osc.stop(when + decay + 0.1);
    });
  },

  // ---- Effects -------------------------------------------------------------
  tone: function (freq, dur, vol, type, slideTo) {
    if (!this.ctx) return;
    var ctx = this.ctx, when = ctx.currentTime;
    var osc = ctx.createOscillator();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, when);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, when + dur);
    var gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, when);
    gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    osc.connect(gain); gain.connect(this.master);
    osc.start(when); osc.stop(when + dur + 0.05);
  },
  noise: function (dur, vol, filterFreq, type) {
    if (!this.ctx) return;
    var ctx = this.ctx, when = ctx.currentTime;
    var len = Math.floor(ctx.sampleRate * dur);
    var buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buffer.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = ctx.createBufferSource(); src.buffer = buffer;
    var filter = ctx.createBiquadFilter();
    filter.type = type || "bandpass"; filter.frequency.value = filterFreq;
    var gain = ctx.createGain(); gain.gain.value = vol;
    src.connect(filter); filter.connect(gain); gain.connect(this.master);
    src.start(when);
  },
  click: function () { this.tone(880, 0.07, 0.10, "triangle", 660); },
  hover: function () { this.tone(1320, 0.04, 0.03, "sine"); },
  pickup: function () {
    this.tone(660, 0.12, 0.14, "triangle");
    var self = this;
    setTimeout(function () { self.tone(990, 0.16, 0.14, "triangle"); }, 70);
  },
  success: function () {
    var self = this;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, i) {
      setTimeout(function () { self.pluck(freq, self.ctx.currentTime, 0.22, 1.6); }, i * 95);
    });
  },
  error: function () { this.tone(196, 0.22, 0.12, "sawtooth", 147); },
  pop: function () { this.noise(0.09, 0.5, 1800, "highpass"); this.tone(420, 0.08, 0.16, "square", 90); },
  door: function () { this.noise(0.35, 0.14, 420, "lowpass"); this.tone(147, 0.3, 0.08, "triangle", 110); },
  page: function () { this.noise(0.16, 0.12, 2600, "bandpass"); },
  splash: function () { this.noise(0.5, 0.3, 900, "lowpass"); },
  crackle: function () {
    for (var i = 0; i < 14; i++) {
      var self = this;
      setTimeout(function () { self.noise(0.06, 0.4, 2400, "highpass"); }, i * 90 + Math.random() * 60);
    }
  },
  gongHit: function (degree) {
    if (!this.ctx) return;
    this.gong(this.noteFreq(degree, 0), this.ctx.currentTime, 0.3, 3.2);
  },
  fanfare: function () {
    var self = this;
    [0, 2, 4, 5, 7].forEach(function (degree, i) {
      setTimeout(function () {
        self.pluck(self.noteFreq(degree, 1), self.ctx.currentTime, 0.26, 2.2);
      }, i * 130);
    });
    setTimeout(function () { self.gong(self.noteFreq(0, 0), self.ctx.currentTime, 0.3, 5); }, 680);
  }
};
