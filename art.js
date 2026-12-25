/* =========================================================
   Hand-drawn ornaments and ceremony illustrations, built as SVG strings.
   Line art draws in `currentColor`, so each event's accent colour tints it.
   ========================================================= */
const ART = (() => {
  const f = (n) => +n.toFixed(1);
  const svg = (body, viewBox = "0 0 200 200", cls = "art") =>
    `<svg class="${cls}" viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="2" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;

  // A point on the quadratic curve p0 → p1 (control) → p2.
  const quad = (p0, p1, p2, t) => [
    (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
    (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1],
  ];

  /* ---------- small motifs ---------- */

  // Marigold: three rings of round petals around a dark centre.
  function marigold(cx, cy, r, c1 = "#f28a1e", c2 = "#ffc531") {
    let s = "";
    const rings = [[r, 13, c1], [r * 0.72, 10, c2], [r * 0.44, 7, c1]];
    rings.forEach(([rr, n, col], k) => {
      const pr = rr * 0.36;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + k * 0.4;
        s += `<circle cx="${f(cx + Math.cos(a) * (rr - pr))}" cy="${f(cy + Math.sin(a) * (rr - pr))}" r="${f(pr)}" fill="${col}" stroke="rgba(110,40,0,.35)" stroke-width=".6"/>`;
      }
    });
    return s + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.17)}" fill="#a84d00" stroke="none"/>`;
  }

  // A leaf pointing "up" from its base at (x, y), rotated by `deg`.
  const leaf = (x, y, deg, len = 44, w = 9, fill = "currentColor", op = 0.14) =>
    `<g transform="translate(${f(x)} ${f(y)}) rotate(${deg})">` +
    `<path d="M0 0 C${-w} ${f(-len * 0.28)} ${f(-w * 0.8)} ${f(-len * 0.7)} 0 ${-len} C${f(w * 0.8)} ${f(-len * 0.7)} ${w} ${f(-len * 0.28)} 0 0Z" fill="${fill}" fill-opacity="${op}"/>` +
    `<path d="M0 -3 L0 ${-len + 6}" stroke-width="1.1"/></g>`;

  const sparkle = (x, y, s = 1, delay = 0) =>
    `<path class="twinkle" style="animation-delay:${delay}s" transform="translate(${x} ${y}) scale(${s})" ` +
    `d="M0 -7 C1 -2 2 -1 7 0 C2 1 1 2 0 7 C-1 2 -2 1 -7 0 C-2 -1 -1 -2 0 -7Z" fill="currentColor" stroke="none"/>`;

  const flame = (x, y, h, w) =>
    `<path d="M${x} ${y} C${x - w} ${y - h * 0.35} ${x - w * 0.6} ${y - h * 0.75} ${x} ${y - h} C${x + w * 0.6} ${y - h * 0.75} ${x + w} ${y - h * 0.35} ${x} ${y}Z" fill="#ffc45e" stroke="none"/>` +
    `<path d="M${x} ${y - 2} C${x - w * 0.45} ${y - h * 0.3} ${x - w * 0.3} ${y - h * 0.55} ${x} ${y - h * 0.68} C${x + w * 0.3} ${y - h * 0.55} ${x + w * 0.45} ${y - h * 0.3} ${x} ${y - 2}Z" fill="#fff4d2" stroke="none"/>`;

  /* ---------- ceremony illustrations ---------- */

  // Satsang — a lit diya resting on lotus petals.
  function diya() {
    let rays = "";
    for (let i = 0; i < 9; i++) {
      const a = ((-90 + (i - 4) * 21) * Math.PI) / 180;
      rays += `<line x1="${f(100 + Math.cos(a) * 50)}" y1="${f(80 + Math.sin(a) * 50)}" x2="${f(100 + Math.cos(a) * 62)}" y2="${f(80 + Math.sin(a) * 62)}" stroke-width="1.4" opacity=".55"/>`;
    }
    const dots = [[66, 136], [83, 141], [100, 143], [117, 141], [134, 136]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="currentColor" stroke="none"/>`).join("");
    return svg(`
      <circle cx="100" cy="82" r="42" fill="url(#g-glow)" stroke="none" class="glow"/>
      ${rays}
      <g class="flicker" style="transform-origin:100px 110px">${flame(100, 110, 60, 16)}</g>
      <path d="M100 110 V117"/>
      <path d="M36 118 Q100 106 164 118 Q158 154 100 158 Q42 154 36 118Z" fill="currentColor" fill-opacity=".14"/>
      <path d="M44 124 Q100 114 156 124" stroke-width="1.3" opacity=".7"/>
      ${dots}
      <path d="M100 190 C70 194 40 186 24 172 C46 166 74 172 100 190Z" fill="currentColor" fill-opacity=".06"/>
      <path d="M100 190 C130 194 160 186 176 172 C154 166 126 172 100 190Z" fill="currentColor" fill-opacity=".06"/>
      <path d="M100 187 C80 187 58 179 46 165 C66 162 88 169 100 187Z" fill="currentColor" fill-opacity=".1"/>
      <path d="M100 187 C120 187 142 179 154 165 C134 162 112 169 100 187Z" fill="currentColor" fill-opacity=".1"/>
      <path d="M100 186 C90 178 90 168 100 159 C110 168 110 178 100 186Z" fill="currentColor" fill-opacity=".18"/>
    `);
  }

  // Shagun — a kalash crowned with mango leaves and a coconut.
  function kalash() {
    const leaves = [-64, -32, 0, 32, 64].map((d) => leaf(100, 88, d, 48, 10)).join("");
    let beads = "";
    for (let x = 60; x <= 140; x += 10) {
      const u = (x - 100) / 50;
      beads += `<circle cx="${x}" cy="${f(149 - 7 * u * u)}" r="1.8" fill="currentColor" stroke="none"/>`;
    }
    return svg(`
      ${leaves}
      <ellipse cx="100" cy="66" rx="17" ry="21" fill="currentColor" fill-opacity=".22"/>
      <path d="M89 54 Q100 48 111 54 M87 62 Q100 56 113 62" stroke-width="1.2" opacity=".8"/>
      <path d="M100 45 L95 36 M100 45 L100 33 M100 45 L105 36" stroke-width="1.4"/>
      <ellipse cx="100" cy="91" rx="30" ry="6" fill="currentColor" fill-opacity=".16"/>
      <path d="M80 95 L83 106 M120 95 L117 106"/>
      <path d="M83 100 q4.25 3 8.5 0 t8.5 0 t8.5 0 t8.5 0" stroke="#e23b4e" stroke-width="1.6"/>
      <path d="M83 106 C46 114 40 160 70 176 C86 185 114 185 130 176 C160 160 154 114 117 106Z" fill="currentColor" fill-opacity=".12"/>
      <path d="M52 136 Q100 150 148 136" stroke-width="1.4"/>
      <path d="M50 156 Q100 170 150 156" stroke-width="1.4"/>
      ${beads}
      <circle cx="100" cy="124" r="8"/>
      <circle cx="100" cy="124" r="2.6" fill="currentColor" stroke="none"/>
      <path d="M100 112 V116 M100 132 V136 M88 124 H92 M108 124 H112" stroke-width="1.4"/>
      <ellipse cx="100" cy="187" rx="34" ry="4.5" opacity=".45"/>
      ${sparkle(34, 64, 0.9, 0.2)}${sparkle(168, 70, 0.7, 1.1)}
    `);
  }

  // Saant — a brass bowl of haldi, with a marigold garland above.
  function haldi() {
    const p0 = [44, 50], p1 = [100, 84], p2 = [156, 50];
    let garland = `<path d="M${p0} Q${p1} ${p2}" stroke-width="1.2"/>`;
    for (let k = 1; k < 10; k++) {
      const [x, y] = quad(p0, p1, p2, k / 10);
      garland += k % 3 === 0
        ? marigold(x, y, 9)
        : `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="${k % 2 ? "#ffc531" : "#f28a1e"}" stroke="none"/>`;
    }
    const splash = [[30, 96, 3], [22, 112, 2], [172, 92, 3], [180, 108, 2.2], [60, 186, 2], [146, 188, 2.4]]
      .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2a20c" stroke="none"/>`).join("");
    return svg(`
      ${garland}
      ${marigold(44, 50, 13)}${marigold(156, 50, 13, "#ffc531", "#f28a1e")}
      <path d="M50 120 Q66 92 100 94 Q134 92 150 120Z" fill="#f2a20c" stroke="none"/>
      <path d="M64 112 q10 -10 22 -9 M114 104 q14 0 24 10" stroke="#fff3c4" stroke-width="1.8" opacity=".85"/>
      <path d="M38 120 L50 152 Q100 172 150 152 L162 120" fill="currentColor" fill-opacity=".14"/>
      <ellipse cx="100" cy="120" rx="62" ry="9" fill="currentColor" fill-opacity=".08"/>
      <path d="M46 136 Q100 152 154 136" stroke-width="1.3" opacity=".7"/>
      <path d="M84 163 L80 177 H120 L116 163"/>
      ${marigold(34, 160, 12)}${marigold(168, 162, 11, "#ffc531", "#f28a1e")}
      ${leaf(48, 172, -60, 26, 6, "#2f8f3a", 0.5)}${leaf(154, 174, 62, 24, 6, "#2f8f3a", 0.5)}
      ${splash}
    `);
  }

  // Sehra Bandi — a safa with kalgi, and strands of the sehra hanging from its brim.
  function sehra() {
    let strands = "";
    for (let x = 54; x <= 146.1; x += 8.36) {
      const t = (x - 46) / 108;
      const y0 = 100 - 28 * t * (1 - t) + 1;
      const len = 76 - Math.abs(x - 100) * 0.5;
      strands += `<path d="M${f(x)} ${f(y0)} V${f(y0 + len)}" stroke-width=".9" opacity=".8"/>`;
      for (let y = y0 + 9; y < y0 + len - 5; y += 9) strands += `<circle cx="${f(x)}" cy="${f(y)}" r="2" fill="currentColor" stroke="none"/>`;
      strands += `<circle cx="${f(x)}" cy="${f(y0 + len)}" r="3.6" fill="#fff" fill-opacity=".9" stroke-width="1.2"/>`;
    }
    return svg(`
      <path d="M100 64 C95 48 97 30 107 19 C113 12 124 11 129 19 C121 18 115 22 113 30 C110 42 107 54 100 64Z" fill="currentColor" fill-opacity=".28"/>
      <path d="M100 62 C100 46 104 30 114 21" stroke-width="1" opacity=".85"/>
      <path d="M101 52 l-5 -3 M102.5 43 l-5 -4 M105.5 34 l-4 -5 M104 48 l5 -2 M107 39 l5 -3" stroke-width=".9" opacity=".7"/>
      <circle cx="129.5" cy="21" r="2.4" fill="currentColor" stroke="none"/>
      <path d="M46 100 C42 62 76 38 100 38 C124 38 158 62 154 100 Q100 84 46 100Z" fill="currentColor" fill-opacity=".15"/>
      <path d="M50 86 Q100 66 150 84"/>
      <path d="M54 72 Q96 52 141 63"/>
      <path d="M68 54 Q100 45 126 47"/>
      <path d="M60 97 Q88 70 146 57" stroke-width="1.3" opacity=".7"/>
      <path d="M46 100 Q100 84 154 100" stroke-width="3.2"/>
      <circle cx="100" cy="70" r="8.5" fill="currentColor" fill-opacity=".3"/>
      <circle cx="100" cy="70" r="3.4" fill="#e0115f" stroke="none"/>
      ${strands}
      ${sparkle(26, 44, 0.8, 0.4)}${sparkle(176, 40, 0.9, 1.3)}
    `);
  }

  // Barat — a dhol with its sticks, strap and a few musical notes.
  function dhol() {
    let zig = "M60 86";
    for (let i = 1; i <= 8; i++) zig += ` L${60 + i * 10} ${i % 2 ? 154 : 86}`;
    const note = (x, y, s) =>
      `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="6" ry="4.4" transform="rotate(-20)" fill="currentColor" stroke="none"/>` +
      `<path d="M5 -2 V-26 L19 -30 V-6"/><ellipse cx="14" cy="-4" rx="6" ry="4.4" transform="rotate(-20 14 -4)" fill="currentColor" stroke="none"/></g>`;
    return svg(`
      <path d="M62 84 C68 34 132 34 138 84" stroke-width="2.4"/>
      ${marigold(100, 46, 8)}
      <path d="M56 84 H144 V156 H56Z" fill="currentColor" fill-opacity=".12" stroke="none"/>
      <path d="M56 82 H144 M56 158 H144"/>
      <path d="${zig}" stroke-width="1.4"/>
      <ellipse cx="144" cy="120" rx="15" ry="38" fill="currentColor" fill-opacity=".08"/>
      <ellipse cx="56" cy="120" rx="16" ry="38" fill="currentColor" fill-opacity=".22"/>
      <ellipse cx="56" cy="120" rx="10" ry="29" stroke-width="1.2"/>
      <path d="M150 64 L184 28" stroke-width="3"/><circle cx="185" cy="27" r="3.4" fill="currentColor"/>
      <path d="M154 78 C168 62 182 58 194 62" stroke-width="3"/>
      ${note(26, 64, 1)}${note(150, 182, 0.8)}
      ${sparkle(30, 160, 0.8, 0.6)}${sparkle(176, 120, 0.7, 1.4)}
    `);
  }

  // Wedding — the mandap with its garlands, and the sacred fire beneath.
  function mandap() {
    let scallop = "M32 76";
    for (let i = 0; i < 7; i++) scallop += " q9.43 11 18.86 0";
    let garland = "";
    const g0 = [50, 84], g1 = [100, 118], g2 = [150, 84];
    for (let k = 0; k <= 14; k++) {
      const [x, y] = quad(g0, g1, g2, k / 14);
      garland += `<circle cx="${f(x)}" cy="${f(y)}" r="2.8" fill="${k % 2 ? "#ffc531" : "#f28a1e"}" stroke="none"/>`;
    }
    let sparks = "";
    [[92, 120, 0], [106, 112, 0.7], [99, 104, 1.4], [112, 124, 2]].forEach(([x, y, d]) => {
      sparks += `<circle class="spark" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="1.6" fill="#ffd37a" stroke="none"/>`;
    });
    return svg(`
      <path d="M100 20 V8"/><circle cx="100" cy="24" r="4" fill="currentColor"/>
      <path d="M30 76 Q34 42 100 28 Q166 42 170 76Z" fill="currentColor" fill-opacity=".13"/>
      <path d="M46 64 Q100 42 154 64" stroke-width="1.2" opacity=".7"/>
      <path d="${scallop}" stroke-width="1.6"/>
      <path d="M40 80 V184 M50 80 V184 M150 80 V184 M160 80 V184"/>
      <path d="M36 84 H54 M36 178 H54 M146 84 H164 M146 178 H164" stroke-width="2.4"/>
      ${garland}
      ${marigold(45, 92, 7)}${marigold(155, 92, 7)}
      <path d="M66 184 H134 L126 170 H74Z" fill="currentColor" fill-opacity=".16"/>
      <path d="M74 170 H126 L120 158 H80Z" fill="currentColor" fill-opacity=".1"/>
      <g class="flicker" style="transform-origin:100px 158px">
        ${flame(86, 158, 26, 9)}${flame(114, 158, 26, 9)}${flame(100, 158, 44, 13)}
      </g>
      ${sparks}
    `);
  }

  // Reception — a glowing chandelier among twinkling stars.
  function chandelier() {
    const candle = (x, yb) =>
      `<path d="M${x - 3.5} ${yb} V${yb - 13} H${x + 3.5} V${yb}"/>` +
      `<ellipse cx="${x}" cy="${yb}" rx="8" ry="2.6" fill="currentColor" fill-opacity=".3"/>` +
      `<g class="flicker" style="transform-origin:${x}px ${yb - 14}px">${flame(x, yb - 14, 14, 5)}</g>`;
    const arm = (x, yb, yc) =>
      `<path d="M100 ${yc} C${f(100 - (100 - x) * 0.35)} ${yc + 24} ${x} ${yb + 24} ${x} ${yb}"/>` +
      `<path d="M${f((100 + x) / 2)} ${f(yc + 18)} v8" stroke-width="1"/><path d="M${f((100 + x) / 2)} ${f(yc + 26)} l-2.6 4 2.6 5 2.6 -5Z" fill="currentColor" fill-opacity=".5" stroke-width="1"/>`;
    let links = "";
    for (let y = 6; y < 36; y += 7) links += `<ellipse cx="100" cy="${y}" rx="2.2" ry="3.2" stroke-width="1.2"/>`;
    return svg(`
      ${links}
      <ellipse cx="100" cy="40" rx="10" ry="3.4" fill="currentColor" fill-opacity=".3"/>
      <path d="M100 40 V128"/>
      <ellipse cx="100" cy="58" rx="6" ry="9" fill="currentColor" fill-opacity=".18"/>
      <ellipse cx="100" cy="100" rx="10" ry="13" fill="currentColor" fill-opacity=".18"/>
      ${arm(64, 70, 80)}${arm(136, 70, 80)}
      ${arm(34, 104, 116)}${arm(66, 108, 116)}${arm(134, 108, 116)}${arm(166, 104, 116)}
      ${candle(64, 70)}${candle(136, 70)}${candle(34, 104)}${candle(66, 108)}${candle(134, 108)}${candle(166, 104)}
      <path d="M100 128 L94 140 L100 154 L106 140Z" fill="currentColor" fill-opacity=".4"/>
      <path d="M86 132 v10 M114 132 v10 M78 128 v8 M122 128 v8" stroke-width="1"/>
      ${sparkle(24, 40, 1, 0)}${sparkle(176, 34, 1.1, 0.8)}${sparkle(18, 152, 0.8, 1.6)}${sparkle(182, 156, 0.9, 0.4)}${sparkle(150, 186, 0.6, 1.2)}${sparkle(48, 184, 0.7, 2)}
    `);
  }

  /* ---------- ornaments ---------- */

  // A slowly turning mandala used behind sections.
  function mandala() {
    const C = 300;
    let s = "";
    const rings = [
      [60, 12, 34, 10], [100, 16, 40, 12], [150, 24, 44, 11], [200, 32, 48, 10], [252, 40, 40, 8],
    ];
    for (const [r, n, l, w] of rings) {
      for (let i = 0; i < n; i++) {
        const a = (360 / n) * i;
        s += `<path transform="rotate(${f(a)} ${C} ${C})" d="M${C} ${C - r} C${C - w} ${C - r - l * 0.4} ${C - w * 0.6} ${C - r - l * 0.9} ${C} ${C - r - l} C${C + w * 0.6} ${C - r - l * 0.9} ${C + w} ${C - r - l * 0.4} ${C} ${C - r}Z"/>`;
      }
      s += `<circle cx="${C}" cy="${C}" r="${r}"/>`;
    }
    s += `<circle cx="${C}" cy="${C}" r="294" stroke-dasharray="2 7"/><circle cx="${C}" cy="${C}" r="24"/><circle cx="${C}" cy="${C}" r="8" fill="currentColor"/>`;
    return svg(s, "0 0 600 600", "mandala-svg").replace('stroke-width="2"', 'stroke-width="1.1"');
  }

  // Paisley-and-curl flourish for the corners of each frame (drawn for the top-left).
  function corner() {
    return svg(`
      <path d="M4 96 V4 H96" stroke-width="1.4"/>
      <path d="M11 78 V11 H78" stroke-width=".8" opacity=".7"/>
      <path d="M11 11 C32 13 46 26 42 42 C39 54 24 52 26 42 C27.5 35 35 36 35 41"/>
      <path d="M11 11 C13 32 26 46 42 42" opacity=".85"/>
      <path d="M44 44 C56 46 64 56 62 66 C61 72 54 72 54 67" stroke-width="1.4"/>
      <path d="M44 44 C46 56 56 64 66 62" stroke-width="1.4" opacity=".85"/>
      <circle cx="11" cy="11" r="3.4" fill="currentColor" stroke="none"/>
      <circle cx="68" cy="68" r="2.2" fill="currentColor" stroke="none"/>
      <circle cx="58" cy="18" r="1.6" fill="currentColor" stroke="none"/><circle cx="18" cy="58" r="1.6" fill="currentColor" stroke="none"/>
      ${leaf(30, 18, 68, 14, 4)}${leaf(18, 30, 22, 14, 4)}
    `, "0 0 100 100", "corner-svg");
  }

  // Toran: marigold swags with hanging strings and mango leaves, sized to `width`.
  function toran(width) {
    const swag = 92, n = Math.max(3, Math.round(width / swag)), w = n * swag, H = 96;
    let s = `<path d="M0 5 H${w}" stroke="#7a4a10" stroke-width="2.2"/>`;
    for (let i = 0; i < n; i++) {
      const x0 = i * swag, xm = x0 + swag / 2, x1 = x0 + swag;
      for (let k = 1; k < 14; k++) {
        const [x, y] = quad([x0, 5], [xm, 50], [x1, 5], k / 14);
        s += `<circle cx="${f(x)}" cy="${f(y)}" r="${k % 2 ? 5.2 : 4.4}" fill="${k % 2 ? "#f28a1e" : "#ffc531"}" stroke="rgba(110,40,0,.3)" stroke-width=".6"/>`;
      }
      s += `<g class="sway" style="transform-origin:${xm}px 28px;animation-delay:${-(i % 4) * 0.7}s">` +
        `<path d="M${xm} 28 V58" stroke="#7a4a10" stroke-width="1"/>` +
        `${leaf(xm, 56, 180, 32, 8, "#2f8f3a", 0.95).replace('stroke-width="1.1"', 'stroke="#185c22" stroke-width="1"')}</g>`;
    }
    for (let i = 0; i <= n; i++) {
      const x = i * swag;
      s += `<g class="sway" style="transform-origin:${x}px 5px;animation-delay:${-(i % 3) * 0.9}s">` +
        `<path d="M${x} 5 V70" stroke="#7a4a10" stroke-width="1"/>` +
        marigold(x, 16, 7) + marigold(x, 32, 6.5, "#ffc531", "#f28a1e") + marigold(x, 47, 6) +
        `<path d="M${x} 56 l-5 9 h10Z" fill="#d6b062" stroke="#8a6424" stroke-width=".8"/><circle cx="${x}" cy="68" r="2.4" fill="#d6b062"/></g>`;
    }
    return `<svg viewBox="0 0 ${w} ${H}" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false" fill="none">${s}</svg>`;
  }

  // Gold wax seal with an "R & R" monogram.
  function seal() {
    let d = "";
    for (let i = 0; i <= 96; i++) {
      const a = (i / 96) * Math.PI * 2;
      const r = 62 + 2.8 * Math.sin(7 * a) + 1.8 * Math.sin(13 * a + 0.7) + 1.2 * Math.sin(23 * a + 2);
      d += `${i ? "L" : "M"}${f(70 + Math.cos(a) * r)} ${f(70 + Math.sin(a) * r)}`;
    }
    return `<svg viewBox="0 0 140 140" aria-hidden="true" focusable="false">
      <path d="${d}Z" fill="url(#g-seal)"/>
      <circle cx="70" cy="70" r="49" fill="none" stroke="#8b6220" stroke-width="2" opacity=".55"/>
      <circle cx="70" cy="70" r="54" fill="none" stroke="#fff1c2" stroke-width="1" stroke-dasharray="1 4" opacity=".55"/>
      <circle cx="70" cy="70" r="44" fill="none" stroke="#fff3cc" stroke-width=".8" opacity=".5"/>
      <text x="71" y="82" text-anchor="middle" font-family="Great Vibes, cursive" font-size="40" fill="#fff4cf" opacity=".55">R&amp;R</text>
      <text x="70" y="81" text-anchor="middle" font-family="Great Vibes, cursive" font-size="40" fill="#7a5214">R&amp;R</text>
      <ellipse cx="50" cy="40" rx="22" ry="11" fill="#fff" opacity=".18" transform="rotate(-30 50 40)"/>
    </svg>`;
  }

  // Kids' doodles.
  const doodles = {
    sun: `<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="#f59f00" stroke-width="3" stroke-linecap="round"><circle cx="30" cy="30" r="11" fill="#ffd43b"/><path d="M30 6v7M30 47v7M6 30h7M47 30h7M13 13l5 5M42 42l5 5M47 13l-5 5M13 47l5-5"/></g></svg>`,
    heart: `<svg viewBox="0 0 40 36" aria-hidden="true"><path d="M20 33 C6 23 2 15 5 9 C8 3 16 3 20 10 C24 3 32 3 35 9 C38 15 34 23 20 33Z" fill="#ff6b8b" stroke="#e03163" stroke-width="2" stroke-linejoin="round"/></svg>`,
    star: `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3 L25 15 L38 16 L28 25 L31 37 L20 30 L9 37 L12 25 L2 16 L15 15Z" fill="#ffe066" stroke="#f08c00" stroke-width="2" stroke-linejoin="round"/></svg>`,
    balloon: (c) => `<svg viewBox="0 0 40 90" aria-hidden="true"><ellipse cx="20" cy="22" rx="16" ry="20" fill="${c}"/><ellipse cx="14" cy="14" rx="4" ry="6" fill="#fff" opacity=".35"/><path d="M17 42 h6 l-3 4Z" fill="${c}"/><path d="M20 46 C14 58 26 66 18 88" stroke="#888" stroke-width="1.2" fill="none"/></svg>`,
  };

  return { diya, kalash, haldi, sehra, dhol, mandap, chandelier, mandala, corner, toran, seal, marigold, doodles };
})();
