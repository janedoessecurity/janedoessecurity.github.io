// The clickable rack on /lab/. Original pixel art, laid out from _data/hardware.yml: to add, move or remove hardware, edit that file.
// This file only changes for a new kind of drawing: add it to ART below.
(function () {
  'use strict';
  var U = 24, W = 176, L = 12, R = 164, TOP = 48, OUT = '#1d1b26';   // U = pixels per rack unit, L and R = the frame's sides
  var IN0 = 28, IN1 = 148, PX = 20, PW = 136;                        // the opening between the posts, and a panel screwed across it
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  var G;
  function r(x, y, w, h, c) { G.fillStyle = c; G.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function poly(pts, c) {   // crisp convex fill, one column at a time
    var xs = pts.map(function (p) { return p[0]; }), x1 = Math.round(Math.max.apply(0, xs));
    for (var x = Math.round(Math.min.apply(0, xs)); x < x1; x++) {
      var cx = x + .5, a = 1e9, b = -1e9;
      pts.forEach(function (p, i) {
        var q = pts[(i + 1) % pts.length];
        if (p[0] === q[0] || cx < Math.min(p[0], q[0]) || cx > Math.max(p[0], q[0])) return;
        var y = p[1] + (cx - p[0]) / (q[0] - p[0]) * (q[1] - p[1]);
        a = Math.min(a, y); b = Math.max(b, y);
      });
      if (Math.round(b) > Math.round(a)) r(x, Math.round(a), 1, Math.round(b) - Math.round(a), c);
    }
  }
  function cable(p, c, shade, thick) {   // a curve through four control points
    thick = thick || 2;
    for (var pass = 0; pass < 2; pass++) for (var i = 0; i <= 90; i++) {
      var t = i / 90, s = 1 - t, f = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t], x = 0, y = 0;
      for (var k = 0; k < 4; k++) { x += f[k] * p[k * 2]; y += f[k] * p[k * 2 + 1]; }
      if (pass) r(x, y, thick, thick, c); else r(x, y + 1, thick, thick, shade);
    }
  }
  function screw(x, y) { r(x + 1, y, 2, 4, '#c9c6d2'); r(x, y + 1, 4, 2, '#c9c6d2'); r(x + 1, y + 1, 2, 2, '#6f6b7d'); }
  function screws(y, h) { (h < 20 ? [h / 2 - 2] : [3, h - 7]).forEach(function (d) { screw(PX + 2, y + d); screw(PX + PW - 6, y + d); }); }
  function plate(y, h, c, hi) { r(PX, y, PW, h, OUT); r(PX + 1, y + 1, PW - 2, h - 2, c); r(PX + 1, y + 1, PW - 2, 1, hi); }
  var FONT = { D: [6, 5, 5, 5, 6], O: [7, 5, 5, 5, 7], E: [7, 4, 6, 4, 7], C: [7, 4, 4, 4, 7], R: [6, 5, 6, 5, 5], P: [7, 5, 7, 4, 4] };
  function text(s, x, y, c) { s.split('').forEach(function (ch, n) { (FONT[ch] || []).forEach(function (row, j) { for (var i = 0; i < 3; i++) if (row & (4 >> i)) r(x + n * 4 + i, y + j, 1, 1, c); }); }); }

  // Each drawing gets its box (x, y, w, h), the item from the data file, and everything in the rack.
  // `live` is drawn over the top on every frame. `size` is for things that stand somewhere instead of being screwed in.
  var ART = {
    panel: { draw: function (b) { plate(b.y, b.h, '#2b2a36', '#45434f'); screws(b.y, b.h); } },
    screen: {
      draw: function (b) {
        plate(b.y, b.h, '#15141d', '#2e2c3a'); screws(b.y, b.h);
        var x = 40, y = b.y + 7, h = b.h - 15;
        r(x - 1, y - 1, 103, h + 2, '#000000'); r(x, y, 64, h, '#1d3f7d'); r(x + 64, y, 37, h, '#16183f');
        G.save(); G.beginPath(); G.rect(x, y, 64, h); G.clip();
        poly([[x - 6, y + 16], [x + 26, y], [x + 66, y + 20], [x + 34, y + 36]], '#4a5278');              // the street
        poly([[x + 28, y + 30], [x + 50, y + 15], [x + 68, y + 24], [x + 44, y + 37]], '#37b98a');         // the lawn
        poly([[x + 2, y + 14], [x + 27, y + 2], [x + 54, y + 15], [x + 29, y + 28]], '#8fdcf2');           // the office floor
        poly([[x + 2, y + 9], [x + 27, y - 3], [x + 27, y + 2], [x + 2, y + 14]], '#d8f5ff');               // back walls
        poly([[x + 27, y - 3], [x + 54, y + 10], [x + 54, y + 15], [x + 27, y + 2]], '#b4e6f7');
        poly([[x + 36, y + 14], [x + 46, y + 10], [x + 54, y + 15], [x + 43, y + 21]], '#2b63b8');          // the security room
        [[10, 12], [17, 15], [24, 18], [18, 9], [25, 12], [32, 21], [43, 13]].forEach(function (d) { r(x + d[0], y + d[1], 4, 2, '#f4fbff'); r(x + d[0], y + d[1] + 2, 4, 1, '#4f8fb8'); r(x + d[0] + 1, y + d[1] - 2, 2, 2, '#1d2350'); });
        poly([[x + 48, y + 22], [x + 54, y + 18], [x + 62, y + 22], [x + 56, y + 26]], '#c96a7a');          // my home, off limits
        r(x + 50, y + 25, 11, 4, '#e9f4ee'); r(x + 53, y + 26, 2, 2, '#7fb6c9');
        G.restore();
        text('DOE CORP', x + 67, y + 3, '#b98cff'); r(x + 67, y + 10, 20, 1, '#70e5a5');
        r(x + 67, y + 13, 8, 3, '#39c78a'); r(x + 77, y + 14, 14, 1, '#cfd3f2');
        r(x + 67, y + 18, 28, 1, '#cfd3f2'); r(x + 67, y + 20, 18, 1, '#cfd3f2');
        for (var i = 0; i < 4; i++) { r(x + 67 + i * 8, y + h - 5, 7, 4, '#5a4bb0'); r(x + 68 + i * 8, y + h - 4, 5, 2, '#16183f'); }
      },
      live: function (b, o, t) {
        var x = 40, y = b.y + 7;
        r(x + 88, y + 9, 2, 2, Math.floor(t / 700) % 2 ? '#70e5a5' : '#16183f');                           // the prompt
        var walk = Math.abs((t / 450) % 16 - 8); r(x + 14 + walk, y + 17 + Math.floor(walk / 2), 2, 3, '#7536c4');   // someone crossing the office
      }
    },
    'patch-panel': {
      draw: function (b, o) {
        plate(b.y, b.h, '#ebe8f0', '#ffffff'); screws(b.y, b.h);
        for (var i = 0; i < 12; i++) { var x = 33 + i * 9.2; r(x + 2, b.y + 1, 2, 1, '#6f6b7d'); r(x, b.y + 3, 7, 6, '#a39db3'); r(x + 1, b.y + 4, 5, 4, '#4a4560'); r(x + 2, b.y + 7, 3, 1, '#8a5fe0'); }
        // Leads run from the panel down to whatever is fitted below it
        (o.patched || []).forEach(function (p, n) {
          var x = 33 + (p - 1) * 9.2, y = b.y + 3;
          r(x, y, 7, 6, '#ffffff'); r(x + 1, y + 5, 5, 2, '#c9c4d6');
          cable([x + 2, y + 7, x - 8 + n * 4, y + 26, x + 10, y + 34, x + 25, y + 27], '#f4f2f8', '#a59fb8', 3);
        });
      }
    },
    'switch-shelf': {
      draw: function (b) {
        var y = b.y, h = b.h;
        r(IN0, y, IN1 - IN0, h, '#33264f');
        r(PX, y, 12, h, OUT); r(PX + 1, y + 1, 10, h - 2, '#2b2a36'); r(PX + PW - 12, y, 12, h, OUT); r(PX + PW - 11, y + 1, 10, h - 2, '#2b2a36');
        poly([[32, y + 6], [39, y + h - 3], [32, y + h - 3]], '#1f1d29'); poly([[144, y + 2], [144, y + h - 3], [132, y + h - 3]], '#1f1d29');
        r(32, y + h - 4, 112, 4, OUT); r(33, y + h - 4, 110, 1, '#5b3fa8'); screws(y, h);
        poly([[42, y + 7], [46, y + 3], [130, y + 3], [134, y + 7]], '#8d62f0');                            // the top, lit purple
        r(41, y + 7, 94, 13, OUT); r(42, y + 7, 92, 12, '#f1eff5'); r(42, y + 17, 92, 2, '#cfcad9');
        for (var i = 0; i < 8; i++) { r(55 + i * 8.5 + (i > 3 ? 2 : 0), y + 9, 7, 7, '#23212d'); r(57 + i * 8.5 + (i > 3 ? 2 : 0), y + 14, 3, 1, '#6f6b7d'); }
        r(129, y + 9, 2, 1, '#8a8596'); r(129, y + 11, 2, 1, '#d8433a'); r(129, y + 14, 2, 1, '#37b98a');
        r(45, y + 13, 2, 2, '#5aa9ff');
      },
      live: function (b, o, t, all) {
        var patch = all.filter(function (i) { return i.patched; })[0];
        ((patch && patch.patched) || []).forEach(function (p) { if (p > 8) return; r(55 + (p - 1) * 8.5 + (p > 4 ? 2 : 0), b.y + 9, 2, 1, Math.sin(t / 310 + p * 2) > -.5 ? '#70e5a5' : '#1f6b48'); });
      }
    },
    vent: {
      draw: function (b) {
        plate(b.y, b.h, '#24222e', '#3e3c49');
        for (var j = 0; j < Math.floor((b.h - 4) / 4); j++) for (var i = 0; i < 21; i++) {
          var x = 33 + i * 5 + (j % 2 ? 2 : 0), y = b.y + 3 + j * 4, c = x > 122 || x < 37 ? '#8a4dff' : x > 110 ? '#6b4bb5' : '#80749c';
          r(x + 1, y, 2, 3, c); r(x, y + 1, 4, 1, c);
        }
        screws(b.y, b.h);
      }
    },
    gateway: {
      size: [44, 22],
      draw: function (b) {
        var x = b.x, y = b.y;
        r(x + 4, y, 36, 1, OUT); poly([[x + 1, y + 11], [x + 4, y + 1], [x + 40, y + 1], [x + 43, y + 11]], '#d9ccff');
        for (var i = 0; i < 16; i++) r(x + 5 + i * 2 + (i % 2), y + 2 + (i % 2), 1, 1, '#a88cf0');
        r(x + 20, y + 5, 1, 3, '#7d7594'); r(x + 24, y + 5, 1, 3, '#7d7594'); r(x + 21, y + 8, 3, 1, '#7d7594');
        r(x, y + 10, 44, 11, OUT); r(x + 1, y + 11, 42, 9, '#f1eff5'); r(x + 1, y + 11, 42, 1, '#ffffff'); r(x + 1, y + 18, 42, 2, '#cfcad9'); r(x + 2, y + 21, 40, 1, OUT);
      },
      live: function (b, o, t) { r(b.x + 21, b.y + 14, 2, 2, Math.sin(t / 900) > -.7 ? '#5aa9ff' : '#9cc4f2'); }
    },
    pi: {
      size: [34, 17],
      draw: function (b) {
        var x = b.x, y = b.y;
        poly([[x, y + 8], [x + 5, y], [x + 34, y], [x + 30, y + 8]], '#3a3848');
        r(x + 13, y + 2, 8, 4, '#1c1a25'); r(x + 15, y + 1, 4, 6, '#1c1a25'); r(x + 16, y + 3, 2, 2, '#5b5670');
        r(x, y + 8, 30, 9, OUT); r(x + 1, y + 8, 28, 8, '#24222e'); r(x + 1, y + 8, 28, 1, '#4d4a5e'); poly([[x + 30, y + 8], [x + 34, y], [x + 34, y + 9], [x + 30, y + 17]], '#1a1822');
        r(x + 19, y + 11, 5, 2, '#0c0b12');
      },
      live: function (b, o, t) { r(b.x + 4, b.y + 12, 2, 1, Math.sin(t / 260) + Math.sin(t / 97) > -.6 ? '#70e5a5' : '#1f6b48'); }
    },
    robot: {
      size: [40, 41],
      draw: function (b) {
        var x = b.x, y = b.y, O = '#f0681c', D = '#c24a0c', H = '#ff8c42';
        r(x, y + 12, 6, 8, D); r(x + 1, y + 13, 5, 5, O); r(x + 34, y + 12, 6, 8, D); r(x + 34, y + 13, 5, 5, O);
        r(x + 5, y, 30, 24, D); r(x + 4, y + 1, 32, 22, D); r(x + 5, y + 1, 30, 21, O); r(x + 6, y + 1, 28, 1, H);
        r(x + 10, y + 6, 3, 7, OUT); r(x + 27, y + 6, 3, 7, OUT); r(x + 10, y + 6, 1, 7, '#4a4658'); r(x + 27, y + 6, 1, 7, '#4a4658');
        [7, 13, 24, 30].forEach(function (d) { r(x + d - 1, y + 22, 5, 17, D); r(x + d, y + 22, 3, 6, O); r(x + d, y + 30, 3, 7, O); r(x + d - 1, y + 36, 6, 4, O); r(x + d - 1, y + 39, 6, 1, D); });
      }
    },
    leds: {   // the strip on the right-hand wall, and the glow it throws
      draw: function (b) { r(b.x + 5, b.y, 3, b.h, '#4a2f86'); },
      live: function (b, o, t) {
        for (var y = b.y + 4, n = 0; y < b.y + b.h - 3; y += 10, n++) {
          var hi = Math.sin(t / 1100 + n * .8) > 0;
          r(b.x + 3, y, 7, 3, hi ? '#8a4dff' : '#7a3df0'); r(b.x + 5, y - 1, 3, 5, hi ? '#a46cff' : '#8a4dff'); r(b.x + 5, y, 3, 3, hi ? '#f3e6ff' : '#dcc2ff');
        }
      }
    }
  };

  function setup(root) {
    var data = JSON.parse(root.querySelector('.rk-data').textContent), units = data.units, cv = root.querySelector('canvas');
    if (!cv.getContext) return;
    var BOT = TOP + units * U, H = BOT + 30;
    cv.width = W; cv.height = H;

    // ---- where everything goes ----
    var items = data.items.filter(function (o) { if (!ART[o.art]) console.warn('No rack drawing called ' + o.art + ' (' + o.id + '), using a plain one'); return true; });
    items.forEach(function (o) {
      var a = o.at, art = o.draw = ART[o.art] || ART.panel, s = art.size || [40, 20];
      if (a.place === 'side') o.box = { x: IN1 - 16, y: TOP, w: 14, h: units * U };
      else if (a.place) o.box = { x: Math.round(L + (R - L) * a.x / 100 - s[0] / 2), y: a.place === 'top' ? TOP - s[1] : BOT - s[1] - (a.back ? 20 : 0), w: s[0], h: s[1] };
      else {
        o.unit = a.unit; o.height = a.height || 1; o.box = { x: PX, y: TOP + (o.unit - 1) * U, w: PW, h: o.height * U };
        if (o.unit < 1 || o.unit - 1 + o.height > units) console.warn(o.id + ' does not fit in this rack');
      }
      o.hit = o.box;
    });
    var fitted = items.filter(function (o) { return o.unit; }).sort(function (a, b) { return a.unit - b.unit; });
    var tray = items.filter(function (o) { return o.at.place === 'tray'; }).sort(function (a, b) { return (b.at.back ? 1 : 0) - (a.at.back ? 1 : 0); });
    fitted.forEach(function (o, i) { var n = fitted[i + 1]; if (n && o.unit + o.height > n.unit) console.warn(o.id + ' overlaps ' + n.id); });
    // Whatever no one has claimed is reserved. Space taken up by things standing on the tray isn't offered
    var gaps = [], at = 1, floor = units + 1;
    tray.forEach(function (o) { floor = Math.min(floor, 1 + (o.box.y - TOP) / U); });
    fitted.concat([{ unit: units + 1, height: 0 }]).forEach(function (o) {
      var end = Math.min(o.unit, floor);
      if (end - at >= .5) gaps.push({ y: TOP + (at - 1) * U, h: (end - at) * U });
      at = Math.max(at, o.unit + o.height);
    });
    var lights = items.filter(function (o) { return o.at.place === 'side'; })[0];
    if (lights) {   // only the part of the strip you can see is clickable: the biggest opening
      var open = [], from = TOP;
      fitted.forEach(function (o) { open.push([from, o.box.y]); from = o.box.y + o.box.h; });
      open.push([from, BOT]); open.sort(function (a, b) { return (b[1] - b[0]) - (a[1] - a[0]); });
      lights.hit = { x: lights.box.x, y: open[0][0] + 2, w: 14, h: Math.max(open[0][1] - open[0][0] - 4, 0) };
    }

    // ---- the still picture, drawn once ----
    var base = document.createElement('canvas'), out = cv.getContext('2d'); base.width = W; base.height = H; G = base.getContext('2d');
    var y, i;
    r(0, BOT - 14, W, H, '#7a4a30'); r(0, BOT - 14, W, 1, '#a86f48'); for (y = BOT - 6; y < H; y += 9) r(0, y, W, 1, '#643a24');   // the table
    for (i = 0; i < 5; i++) r(14 + i * 38, BOT - 14 + (i % 2) * 9, 1, 9, '#643a24');
    r(L + 3, BOT + 8, R - L - 2, 4, '#4d2b1a');
    r(L, TOP - 12, R - L, BOT - TOP + 12, '#2c2142');                                                                              // inside
    r(IN0, TOP, 5, BOT - TOP, '#4b2f8f'); r(IN0 + 5, TOP, 3, BOT - TOP, '#3a2768');
    if (lights) { r(IN1 - 26, TOP, 6, BOT - TOP, '#3a2768'); r(IN1 - 20, TOP, 20, BOT - TOP, '#5a35b5'); r(IN1 - 4, TOP, 4, BOT - TOP, '#47298f'); lights.draw.draw(lights.box); }
    r(IN0, BOT - 7, IN1 - IN0, 11, '#1b1826'); for (i = IN0 + 5; i < IN1 - 5; i += 6) r(i, BOT - 5, 2, 6, '#5b3fa8');               // the slotted tray
    if (data.cables) {
      cable([60, BOT - 96, 46, BOT - 40, 60, BOT - 30, 70, BOT - 26], '#14121b', '#0c0b12');
      cable([40, BOT - 60, 70, BOT - 20, 110, BOT - 22, 132, BOT - 34], '#14121b', '#0c0b12');
      cable([128, BOT - 84, 146, BOT - 30, 110, BOT - 8, 100, BOT - 10], '#14121b', '#0c0b12');
      cable([80, BOT - 18, 70, BOT - 52, 100, BOT - 48, 88, BOT - 18], '#a77cf5', '#5b3fa8');
      cable([34, BOT - 62, 38, BOT - 40, 58, BOT - 26, 70, BOT - 18], '#d9ccff', '#7f64c4');
    }
    tray.forEach(function (o) { o.draw.draw(o.box, o); });
    [L, IN1].forEach(function (x, side) {                                                                                           // the posts
      r(x, TOP - 18, 16, BOT - TOP + 26, OUT); r(x + 1, TOP - 17, 14, BOT - TOP + 24, '#a9a6b3'); r(x + (side ? 13 : 1), TOP - 17, 2, BOT - TOP + 24, side ? '#85818f' : '#cbc8d3');
      for (y = TOP + 4; y < BOT; y += 8) r(x + (side ? 3 : 11), y, 2, 2, lights ? '#5a35b5' : OUT);
    });
    r(L, TOP - 18, R - L, 18, OUT); r(L + 1, TOP - 17, R - L - 2, 16, '#b9b6c2'); r(L + 17, TOP - 17, R - L - 34, 1, '#dedbe5'); r(L + 17, TOP - 3, R - L - 34, 2, '#95919f');
    for (i = 0; i < 90; i++) r(L + 2 + (i * 37) % (R - L - 4), TOP - 15 + (i * 11) % 12, 1, 1, i % 2 ? '#c9c6d1' : '#a7a4b0');         // brushed metal
    r(L, TOP - 20, 17, 3, OUT); r(R - 17, TOP - 20, 17, 3, OUT); r(L + 16, TOP - 17, 1, 16, '#85818f'); r(R - 17, TOP - 17, 1, 16, '#85818f');
    [[L + 5, TOP - 14], [L + 10, TOP - 8], [R - 9, TOP - 14], [R - 14, TOP - 8]].forEach(function (p) { r(p[0], p[1], 3, 3, '#6f6b7d'); r(p[0] + 1, p[1] + 1, 1, 1, OUT); });
    [[L + 4, 1], [R - 4, -1]].forEach(function (p) { poly([[p[0], TOP - 20], [p[0], TOP - 28], [p[0] + p[1] * 9, TOP - 28], [p[0] + p[1] * 14, TOP - 20]], '#8d8998'); r(p[0] + (p[1] > 0 ? 2 : -7), TOP - 26, 5, 3, '#c9c6d2'); });
    fitted.slice().reverse().forEach(function (o) { o.draw.draw(o.box, o, items); });
    items.forEach(function (o) { if (o.at.place === 'top') o.draw.draw(o.box, o); });

    // The lights are drawn first, then anything in front of them goes back on top
    function frame(t) {
      G = out; out.clearRect(0, 0, W, H); out.drawImage(base, 0, 0);
      if (lights) {
        out.save(); out.beginPath();
        var from = TOP; fitted.forEach(function (o) { out.rect(IN0, from, IN1 - IN0, o.box.y - from); from = o.box.y + o.box.h; }); out.rect(IN0, from, IN1 - IN0, BOT - 8 - from); out.clip();
        lights.draw.live(lights.box, lights, t); out.restore();
      }
      items.forEach(function (o) { if (o !== lights && o.draw.live) o.draw.live(o.box, o, t, items); });
    }

    if (root.classList.contains('rk-mini')) { root.hidden = false; frame(0); return; }   // the homepage preview: just the picture

    // ---- one real button per piece of hardware ----
    var spots = root.querySelector('.rk-spots'), say = root.querySelector('.rk-say'), live = root.querySelector('.rk-live'), panel = root.querySelector('.rk-panel');
    var infos = [].slice.call(root.querySelectorAll('.rk-info')), rest = 'Pick a part to inspect it.', current = null;
    var list = items.filter(function (o) { return o.hit.h > 0; }).map(function (o) { return { id: o.id, name: o.name, b: o.hit, z: o.at.place === 'tray' ? 2 : 1 }; });
    gaps.forEach(function (g) { list.push({ id: 'reserved', name: 'Reserved for expansion', gap: true, z: 0, b: { x: IN0 + 3, y: g.y + 3, w: (lights ? IN1 - 18 : IN1 - 3) - IN0 - 3, h: g.h - 6 } }); });
    list.sort(function (a, b) { return a.b.y - b.b.y; }).forEach(function (s) {
      var e = s.el = document.createElement('button');
      e.type = 'button'; e.className = 'rk-spot' + (s.gap ? ' rk-gap' : ''); e.setAttribute('aria-label', s.name); e.setAttribute('aria-pressed', 'false');
      e.style.cssText = 'left:' + s.b.x / W * 100 + '%;top:' + s.b.y / H * 100 + '%;width:' + s.b.w / W * 100 + '%;height:' + s.b.h / H * 100 + '%;z-index:' + s.z;
      if (s.gap && s.b.h >= 16) e.textContent = 'reserved';
      e.addEventListener('click', function () { pick(s, true); });
      ['mouseenter', 'focus'].forEach(function (n) { e.addEventListener(n, function () { say.textContent = s.name; }); });
      ['mouseleave', 'blur'].forEach(function (n) { e.addEventListener(n, function () { say.textContent = rest; }); });
      spots.appendChild(e);
    });
    function pick(s, byHand) {
      current = s;
      list.forEach(function (o) { o.el.setAttribute('aria-pressed', String(o === s)); });
      infos.forEach(function (n) { n.hidden = n.dataset.id !== s.id; });
      if (!byHand) return;
      live.textContent = 'Now showing: ' + s.name;
      // On a phone the details sit below the rack, so bring them into view
      if (panel.getBoundingClientRect().top > window.innerHeight - 160) panel.scrollIntoView({ block: 'start', behavior: still.matches ? 'auto' : 'smooth' });
    }
    root.querySelector('.rk-step').addEventListener('click', function (e) {
      var d = +e.target.dataset.step; if (d) pick(list[(list.indexOf(current) + d + list.length) % list.length], true);
    });
    var tabs = root.querySelector('.rk-tabs');
    if (tabs) {
      tabs.hidden = false;
      tabs.addEventListener('click', function (e) {
        var v = e.target.dataset.view; if (!v) return;
        root.dataset.view = v;
        tabs.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.view === v)); });
      });
    }

    // ---- the lights blink slowly, only while on screen, and never if the visitor prefers stillness ----
    var pause = root.querySelector('.rk-pause'), running = !still.matches, seen = false, timer = null, clock = 0;
    function sync() {
      pause.textContent = running ? 'Pause' : 'Play';
      clearInterval(timer); timer = null;
      if (running && seen && !document.hidden) timer = setInterval(function () { clock += 200; frame(clock); }, 200);
    }
    pause.addEventListener('click', function () { running = !running; sync(); });
    document.addEventListener('visibilitychange', sync);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }).observe(cv);
    else seen = true;

    root.classList.add('is-live');
    root.querySelector('.rk-draw').hidden = pause.hidden = root.querySelector('.rk-step').hidden = false;
    say.textContent = rest; frame(0); sync();
    if (list.length) pick(list.filter(function (s) { return items[0] && s.id === items[0].id; })[0] || list[0]);
  }
  document.querySelectorAll('.rk:not(.is-live), .rk-mini').forEach(setup);
})();
