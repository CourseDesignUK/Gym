// Stick-figure exercise animations. Each draw(t) returns SVG for t = 0 (start) to 1 (end of the rep).
const Anim = (() => {
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const polar = (p, len, deg) => [p[0] + len * Math.cos(deg * Math.PI / 180), p[1] + len * Math.sin(deg * Math.PI / 180)];
  // Elbow position for a two-bone arm from shoulder s to hand h; side picks which way it bends.
  function elbow(s, h, side, a = 34, b = 34) {
    const dx = h[0] - s[0], dy = h[1] - s[1];
    const d = Math.min(Math.hypot(dx, dy), a + b - .01) || .01;
    const along = (a * a - b * b + d * d) / (2 * d), off = Math.sqrt(Math.max(a * a - along * along, 0)) * side;
    const ux = dx / Math.hypot(dx, dy), uy = dy / Math.hypot(dx, dy);
    return [s[0] + ux * along - uy * off, s[1] + uy * along + ux * off];
  }
  const line = (pts, cls) => `<polyline points="${pts.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="${cls}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
  const BODY = '#E8F0F9', ARM = '#FF5A1F', KIT = '#33415A';
  const head = p => `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="${BODY}"/>`;
  const floor = `<path d="M10 172H230" stroke="${KIT}" stroke-width="3"/>`;
  const weight = (p, r = 11) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="none" stroke="${BODY}" stroke-width="4"/><circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${BODY}"/>`;

  // Lying press, seen from the side. incline raises the shoulders.
  const press = (incline, r) => t => {
    const hip = [130, 125], sh = incline ? [88, 98] : [78, 125];
    const hand = mix([sh[0] + 4, sh[1] - 66], [sh[0] + (incline ? 14 : 20), sh[1] - 16], t);
    return floor + line([[sh[0] - 22, sh[1] + (incline ? -6 : 9)], [sh[0], sh[1] + 9], [hip[0] + 8, 134]], KIT) +
      line([[110, 134], [110, 170]], KIT) + line([sh, hip, [170, 120], [180, 168]], BODY) +
      head([sh[0] - 20, sh[1] - (incline ? 12 : 0)]) + line([sh, elbow(sh, hand, 1), hand], ARM) + weight(hand, r);
  };

  // Standing figure for curls and pushdowns: upper arm angle and forearm angle in degrees (90 = straight down).
  const standing = (from, to, kit) => t => {
    const sh = [110, 66], hip = [110, 116];
    const up = from[0] + (to[0] - from[0]) * t, fore = from[1] + (to[1] - from[1]) * t;
    const el = polar(sh, 30, up), hand = polar(el, 30, fore);
    return floor + line([sh, hip, [112, 144], [110, 170]], BODY) + head([113, 44]) + kit(hand) + line([sh, el, hand], ARM);
  };

  const bar = y => `<path d="M60 ${y}H180M60 ${y}V172M180 ${y}V172" stroke="${KIT}" stroke-width="4" fill="none"/>` + floor;
  const cable = (from, to) => `<path d="M${from}L${to}" stroke="${KIT}" stroke-width="3"/>`;
  const legs = (hip, foot) => line([hip, elbow(hip, foot, -1, 30, 30), foot], BODY);

  return {
    bench: press(false, 15),
    incline: press(true, 9),
    closegrip: press(false, 15),
    fly: t => { // seen from the head end
      const l = [102, 120], r = [138, 120];
      const a = -92 - 80 * t, lh = polar(l, 58, a), rh = polar(r, 58, -180 - a);
      return floor + line([[96, 134], [144, 134]], KIT) + line([[120, 134], [120, 170]], KIT) + line([l, r], BODY) + head([120, 111]) +
        line([l, elbow(l, lh, -1, 31, 31), lh], ARM) + line([r, elbow(r, rh, 1, 31, 31), rh], ARM) + weight(lh, 9) + weight(rh, 9);
    },
    pushup: t => {
      const hand = [70, 168], sh = mix([70, 104], [70, 142], t), foot = [200, 166];
      return floor + line([sh, mix(sh, foot, .45), foot], BODY) + head([sh[0] - 20, sh[1] - 6]) + line([sh, elbow(sh, hand, -1), hand], ARM);
    },
    dip: t => {
      const hand = [118, 104], sh = mix([112, 40], [96, 74], t), hip = [sh[0] + 18, sh[1] + 48];
      return floor + line([[88, 108], [160, 108]], KIT) + line([[150, 108], [150, 170]], KIT) +
        line([sh, hip, [hip[0] + 2, hip[1] + 26], [hip[0] + 26, hip[1] + 18]], BODY) + head([sh[0] - 4, sh[1] - 20]) +
        line([sh, elbow(sh, hand, -1), hand], ARM);
    },
    curl: standing([92, 88], [86, -55], h => weight(h, 13)),
    hammer: standing([92, 88], [88, -48], h => `<path d="M${h[0] - 3} ${h[1] - 12}l6 24" stroke="${BODY}" stroke-width="6" stroke-linecap="round"/>`),
    pushdown: standing([98, -35], [92, 82], h => `<path d="M158 12V172M158 16H138L${h[0]} ${h[1]}" stroke="${KIT}" stroke-width="3" fill="none"/>`),
    overhead: standing([-82, 128], [-85, 278], h => weight(h, 10)),

    pullup: t => {
      const hand = [120, 16], sh = mix([112, 74], [106, 32], t), hip = [sh[0] - 2, sh[1] + 48];
      return bar(16) + line([sh, hip, [hip[0] + 4, hip[1] + 26], [hip[0] - 20, hip[1] + 36]], BODY) + head([sh[0] - 6, sh[1] - 18]) + line([sh, elbow(sh, hand, 1, 30, 30), hand], ARM);
    },
    row: t => {
      const hip = [92, 116], sh = polar(hip, 50, -20), hand = mix([sh[0], sh[1] + 57], [118, 122], t);
      return floor + legs(hip, [108, 170]) + line([hip, sh], BODY) + head(polar(sh, 18, -20)) + line([sh, elbow(sh, hand, 1, 30, 30), hand], ARM) + weight(hand, 13);
    },
    pulldown: t => {
      const hip = [100, 134], sh = [94, 86], hand = mix([110, 30], [114, 84], t);
      return floor + line([[80, 142], [116, 142]], KIT) + line([[98, 142], [98, 170]], KIT) + cable([150, -6], hand) +
        line([sh, hip, [134, 134], [136, 170]], BODY) + head([96, 66]) + line([sh, elbow(sh, hand, 1, 30, 30), hand], ARM) + weight(hand, 5);
    },
    cablerow: t => {
      const hip = [88, 138], sh = [92, 90], hand = mix([150, 108], [106, 118], t);
      return floor + line([[68, 146], [114, 146]], KIT) + line([[160, 130], [160, 170]], KIT) + cable([206, 116], hand) +
        line([sh, hip, [122, 122], [156, 148]], BODY) + head([96, 70]) + line([sh, elbow(sh, hand, 1, 30, 30), hand], ARM) + weight(hand, 5);
    },
    ohp: t => {
      const sh = [110, 66], hand = mix([124, 60], [112, 7], t);
      return floor + line([sh, [110, 116], [112, 144], [110, 170]], BODY) + head([106, 44]) + line([sh, elbow(sh, hand, 1, 30, 30), hand], ARM) + weight(hand, 12);
    },
    lateral: t => { // seen from the front
      const l = [104, 68], r = [136, 68], lh = polar(l, 54, 96 + 80 * t), rh = polar(r, 54, 84 - 80 * t);
      return floor + line([l, r], BODY) + line([[120, 68], [120, 116], [108, 170]], BODY) + line([[120, 116], [132, 170]], BODY) + head([120, 46]) +
        line([l, lh], ARM) + line([r, rh], ARM) + weight(lh, 8) + weight(rh, 8);
    },
    squat: t => {
      const hip = mix([108, 112], [86, 140], t), sh = polar(hip, 50, -88 + 30 * t), back = [sh[0] - 6, sh[1] + 2];
      return floor + legs(hip, [112, 170]) + line([hip, sh], BODY) + head(polar(sh, 21, -80 + 20 * t)) + line([sh, [sh[0] + 6, sh[1] + 22], back], ARM) + weight(back, 14);
    },
    rdl: t => {
      const hip = mix([110, 113], [90, 118], t), ang = -90 + 76 * t, sh = polar(hip, 50, ang), hand = [sh[0] + 2, sh[1] + 56];
      return floor + legs(hip, [110, 170]) + line([hip, sh], BODY) + head(polar(sh, 20, ang)) + line([sh, hand], ARM) + weight(hand, 13);
    },
    lunge: t => {
      const hip = mix([110, 111], [110, 135], t), sh = [hip[0], hip[1] - 50];
      return floor + legs(hip, [76, 168]) + legs(hip, [146, 170]) + line([hip, sh], BODY) + head([sh[0] + 3, sh[1] - 21]) + line([sh, [sh[0], sh[1] + 56]], ARM) + weight([sh[0], sh[1] + 56], 9);
    },
    calf: t => {
      const y = -14 * t, sh = [110, 66 + y], hip = [110, 114 + y], ankle = [108, 162 + y];
      return floor + line([sh, hip, [111, 138 + y], ankle, [124, 170]], BODY) + head([113, 44 + y]) + line([sh, [sh[0], sh[1] + 58]], ARM) + weight([sh[0], sh[1] + 58], 10);
    },
    crunch: t => {
      const hip = [130, 164], ang = 182 + 36 * t, sh = polar(hip, 48, ang), h = polar(sh, 19, ang + 8 * t);
      return floor + line([sh, hip, [158, 136], [184, 168]], BODY) + head(h) + line([sh, polar(sh, 26, ang + 115), [h[0] - 2, h[1] - 6]], ARM);
    },
    plank: t => {
      const sh = [80, 138 + 3 * t], foot = [204, 168];
      return floor + line([sh, mix(sh, foot, .45), foot], BODY) + head([sh[0] - 20, sh[1] - 4]) + line([sh, [82, 168], [50, 168]], ARM);
    },
    legraise: t => {
      const sh = [110, 74], hip = [110, 122], knee = polar(hip, 28, 90 - 90 * t);
      return bar(16) + line([sh, hip, knee, polar(knee, 28, 92 - 88 * t)], BODY) + head([124, 64]) + line([sh, [110, 16]], ARM);
    }
  };
})();
