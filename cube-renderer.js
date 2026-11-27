/**
 * CubeRenderer – SVG-based last-layer diagram renderer for ZBLL / ZBLS.
 *
 * Renders the standard top-down view of the Rubik's cube last layer:
 *
 *          [B2] [B1] [B0]
 *     [L0] [U0] [U1] [U2] [R0]
 *     [L1] [U3] [U4] [U5] [R1]
 *     [L2] [U6] [U7] [U8] [R2]
 *          [F0] [F1] [F2]
 */
window.CubeRenderer = (() => {
  // ── Constants ─────────────────────────────────────────────────────────────
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const COLORS = {
    // Exact SpeedCubeDB jcube color codes (Y=Yellow, R=Red, O=Orange, B=Blue, G=Green, W=White)
    Y: '#FFD500',  // Yellow
    R: '#E11D48',  // Red
    O: '#F97316',  // Orange
    B: '#2563EB',  // Blue
    G: '#16A34A',  // Green
    W: '#FFFFFF',  // White
    U: '#FFD500',  // Up alias
    D: '#FFFFFF',  // Down alias
    X: '#334155',  // Unknown/gray
  };

  // SpeedCubeDB jcube keeps side stickers bright and clear (no heavy darkening)
  const SIDE_DARKEN = 0.94;

  function darkenColor(hex, factor) {
    const r = Math.round(parseInt(hex.slice(1, 3), 16) * factor);
    const g = Math.round(parseInt(hex.slice(3, 5), 16) * factor);
    const b = Math.round(parseInt(hex.slice(5, 7), 16) * factor);
    return `rgb(${r},${g},${b})`;
  }

  function resolveColor(code, isSide) {
    const base = COLORS[code] || COLORS.X;
    return isSide ? darkenColor(base, SIDE_DARKEN) : base;
  }

  // ── SVG helpers ───────────────────────────────────────────────────────────
  function el(tag, attrs, parent) {
    const e = document.createElementNS(SVG_NS, tag);
    if (attrs) Object.keys(attrs).forEach(k => e.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(e);
    return e;
  }

  // ── Build the embedded <style> for each SVG ──────────────────────────────
  function buildStyle() {
    return `
      @keyframes cube-fade-in {
        from { opacity: 0; transform: scale(0.85); }
        to   { opacity: 1; transform: scale(1); }
      }
      @keyframes cube-pulse {
        0%, 100% { filter: drop-shadow(0 0 4px currentColor) drop-shadow(0 0 8px currentColor); stroke-width: 2.5; }
        50%      { filter: drop-shadow(0 0 8px currentColor) drop-shadow(0 0 14px currentColor); stroke-width: 3.5; }
      }
      .sticker {
        animation: cube-fade-in 0.35s ease-out both;
        stroke: rgba(0,0,0,0.30);
        stroke-width: 1;
        transition: opacity 0.25s ease;
      }
      .sticker-highlight {
        animation: cube-pulse 1.6s ease-in-out infinite;
        stroke: #fff;
        stroke-width: 2.5;
      }
      .sticker-dimmed {
        opacity: 0.35;
      }
      .face-label {
        fill: rgba(255,255,255,0.55);
        font-family: 'Inter', system-ui, sans-serif;
        font-size: 11px;
        font-weight: 600;
        text-anchor: middle;
        dominant-baseline: central;
        pointer-events: none;
        user-select: none;
      }
    `;
  }

  // ── Layout calculator ────────────────────────────────────────────────────
  // Returns { viewBox, positions[] } where each position is
  //   { id, x, y, w, h, isSide, delay }
  function computeLayout() {
    const cell = 30;         // U-face cell size
    const gap  = 3;          // gap between cells
    const sideH = 12;        // side-strip height (thinner)
    const sideGap = 4;       // gap between side strip and U face
    const stride = cell + gap;

    // Origin of U-face grid (top-left of U[0])
    const ox = sideH + sideGap;
    const oy = sideH + sideGap;

    const positions = [];
    let idx = 0;

    // U face 3×3
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        positions.push({
          id: `U${r * 3 + c}`,
          x: ox + c * stride,
          y: oy + r * stride,
          w: cell,
          h: cell,
          isSide: false,
          delay: idx * 25,
        });
        idx++;
      }
    }

    // Front (bottom strip)
    for (let c = 0; c < 3; c++) {
      positions.push({
        id: `F${c}`,
        x: ox + c * stride,
        y: oy + 3 * stride - gap + sideGap,
        w: cell,
        h: sideH,
        isSide: true,
        delay: idx * 25,
      });
      idx++;
    }

    // Back (top strip) — reversed order: B2, B1, B0 left-to-right
    for (let c = 0; c < 3; c++) {
      positions.push({
        id: `B${2 - c}`,
        x: ox + c * stride,
        y: oy - sideGap - sideH,
        w: cell,
        h: sideH,
        isSide: true,
        delay: idx * 25,
      });
      idx++;
    }

    // Left (left strip)
    for (let r = 0; r < 3; r++) {
      positions.push({
        id: `L${r}`,
        x: ox - sideGap - sideH,
        y: oy + r * stride,
        w: sideH,
        h: cell,
        isSide: true,
        delay: idx * 25,
      });
      idx++;
    }

    // Right (right strip)
    for (let r = 0; r < 3; r++) {
      positions.push({
        id: `R${r}`,
        x: ox + 3 * stride - gap + sideGap,
        y: oy + r * stride,
        w: sideH,
        h: cell,
        isSide: true,
        delay: idx * 25,
      });
      idx++;
    }

    const totalW = ox + 3 * stride - gap + sideGap + sideH;
    const totalH = oy + 3 * stride - gap + sideGap + sideH;

    return { viewBox: `0 0 ${totalW} ${totalH}`, positions, totalW, totalH, ox, oy, stride, sideH, sideGap, gap, cell };
  }

  // ── Lookup sticker color code from state ─────────────────────────────────
  function colorFor(state, posId) {
    const face = posId.charAt(0);
    const idx  = parseInt(posId.slice(1), 10);
    const arr  = state[face];
    if (!arr || arr[idx] === undefined) return 'X';
    return arr[idx];
  }

  // ── Core render ──────────────────────────────────────────────────────────
  function renderLastLayer(containerId, state, options) {
    options = options || {};
    const container = typeof containerId === 'string'
      ? document.getElementById(containerId)
      : containerId;
    if (!container) return;

    // Clear previous content
    container.innerHTML = '';

    const { viewBox, positions, totalW, totalH, ox, oy, stride, sideH, sideGap, gap, cell } = computeLayout();

    const highlightSet = options.highlight
      ? new Set(options.highlight.map(h => h.toUpperCase()))
      : null;

    const svg = el('svg', {
      viewBox,
      width: '100%',
      height: '100%',
      xmlns: SVG_NS,
      style: 'display:block;',
    });

    // Clean, fast vector rendering (zero GPU blur lag)
    const g = el('g', null, svg);

    // Subtle dark cube base behind U-face
    el('rect', {
      x: ox - 2,
      y: oy - 2,
      width: 3 * stride - gap + 4,
      height: 3 * stride - gap + 4,
      rx: 4,
      ry: 4,
      fill: '#070e1c',
    }, g);

    // Render stickers
    positions.forEach(pos => {
      const code = colorFor(state, pos.id);
      const fill = resolveColor(code, pos.isSide);

      const attrs = {
        x: pos.x,
        y: pos.y,
        width: pos.w,
        height: pos.h,
        rx: 2.5,
        ry: 2.5,
        fill,
        stroke: 'rgba(0,0,0,0.45)',
        'stroke-width': 1,
        'data-pos': pos.id,
      };

      if (highlightSet) {
        if (highlightSet.has(pos.id)) {
          attrs.stroke = '#fff';
          attrs['stroke-width'] = 2;
        } else {
          attrs.opacity = '0.35';
        }
      }

      el('rect', attrs, g);
    });

    // Face labels
    if (options.showLabels) {
      const labelData = [
        { label: 'F', x: ox + stride * 1.5 - gap / 2, y: oy + 3 * stride - gap + sideGap + sideH + 11 },
        { label: 'B', x: ox + stride * 1.5 - gap / 2, y: oy - sideGap - sideH - 7 },
        { label: 'L', x: ox - sideGap - sideH / 2, y: oy + stride * 1.5 - gap / 2 + cell / 2 + 14 },
        { label: 'R', x: ox + 3 * stride - gap + sideGap + sideH / 2, y: oy + stride * 1.5 - gap / 2 + cell / 2 + 14 },
      ];

      labelData.forEach(ld => {
        el('text', {
          x: ld.x,
          y: ld.y,
          class: 'face-label',
        }, svg).textContent = ld.label;
      });
    }

    container.appendChild(svg);
    return svg;
  }

  // ── Convenience renderers ────────────────────────────────────────────────
  function renderMini(containerId, state) {
    return renderLastLayer(containerId, state, { size: 150, showLabels: false });
  }

  function renderLarge(containerId, state, options) {
    return renderLastLayer(containerId, state, Object.assign({ size: 280, showLabels: true }, options || {}));
  }

  // ── Clear ────────────────────────────────────────────────────────────────
  function clear(containerId) {
    const container = typeof containerId === 'string'
      ? document.getElementById(containerId)
      : containerId;
    if (container) container.innerHTML = '';
  }

  // ── Arrow renderer (bonus) ───────────────────────────────────────────────
  // arrows: [{ from: "U0", to: "F0", type: "cw"|"ccw" }, ...]
  function renderArrows(containerId, arrows) {
    const container = typeof containerId === 'string'
      ? document.getElementById(containerId)
      : containerId;
    if (!container) return;

    const svg = container.querySelector('svg');
    if (!svg) return;

    const { positions } = computeLayout();
    const posMap = {};
    positions.forEach(p => { posMap[p.id] = p; });

    // Unique defs id per container to avoid clashes
    let defs = svg.querySelector('defs');
    if (!defs) defs = el('defs', null, svg);

    // Arrow marker (if not yet defined)
    if (!svg.querySelector('#cube-arrow-cw')) {
      ['cw', 'ccw'].forEach(type => {
        const color = type === 'cw' ? '#00d4ff' : '#ff6b35';
        const marker = el('marker', {
          id: `cube-arrow-${type}`,
          viewBox: '0 0 10 10',
          refX: 8,
          refY: 5,
          markerWidth: 5,
          markerHeight: 5,
          orient: 'auto-start-reverse',
          fill: color,
        }, defs);
        el('path', { d: 'M 0 0 L 10 5 L 0 10 z' }, marker);
      });
    }

    const arrowGroup = el('g', { class: 'cube-arrows' }, svg);

    arrows.forEach(arrow => {
      const from = posMap[arrow.from.toUpperCase()];
      const to   = posMap[arrow.to.toUpperCase()];
      if (!from || !to) return;

      const x1 = from.x + from.w / 2;
      const y1 = from.y + from.h / 2;
      const x2 = to.x + to.w / 2;
      const y2 = to.y + to.h / 2;

      // Curved path
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const perpX = -dy * 0.3;
      const perpY =  dx * 0.3;

      const type = arrow.type || 'cw';
      const color = type === 'cw' ? '#00d4ff' : '#ff6b35';

      el('path', {
        d: `M ${x1} ${y1} Q ${mx + perpX} ${my + perpY} ${x2} ${y2}`,
        fill: 'none',
        stroke: color,
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'marker-end': `url(#cube-arrow-${type})`,
        opacity: 0.85,
      }, arrowGroup);
    });
  }

  // ── Public API ───────────────────────────────────────────────────────────
  return {
    COLORS,
    renderLastLayer,
    renderMini,
    renderLarge,
    clear,
    renderArrows,
  };
})();
