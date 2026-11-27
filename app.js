/**
 * ZBLL Master — Application Engine (Siêu Cấp Edition)
 * Production-ready speedcubing web app for mastering ZBLL and ZBLS.
 */
(function () {
  'use strict';

  // ─── Constants ──────────────────────────────────────────────────────
  const STORAGE_KEY = 'zbll-master-progress';
  const SEARCH_DEBOUNCE_MS = 250;
  const TOAST_DURATION_MS = 3000;

  // ─── State ──────────────────────────────────────────────────────────
  let currentTab = 'zbll';
  let currentZBLLSubset = 'all';
  let currentZBLLDifficulty = 0;
  let currentZBLSCategory = 'all';
  let currentZBLSDifficulty = 0;
  let searchQuery = '';

  // Detail panel navigation
  let currentCaseList = [];
  let currentCaseIndex = -1;
  let currentCaseType = 'zbll';

  // Practice state
  let practiceMode = 'random-zbll';
  let practiceSubset = 'all';
  let practiceActive = false;
  let practiceTimer = null;
  let practiceStartTime = 0;
  let practiceElapsed = 0;
  let practiceScore = 0;
  let practiceStreak = 0;
  let practiceTotalAnswered = 0;
  let practiceCurrentCase = null;
  let practiceAlgoRevealed = false;

  let progress = {
    learned: {},
    practiceHistory: [],
    streak: 0,
    lastPractice: '',
    bestTime: null
  };

  // ─── Helpers ────────────────────────────────────────────────────────

  function debounce(fn, ms) {
    let id;
    return function (...args) {
      clearTimeout(id);
      id = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  function starsHTML(difficulty, max = 5) {
    let s = '';
    const diff = Math.min(Math.max(difficulty || 0, 0), max);
    for (let i = 1; i <= max; i++) {
      s += i <= diff ? '★' : '☆';
    }
    return s;
  }

  function escapeHTML(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ─── Algorithm Formatting ──────────────────────────────────────────

  function formatAlgorithm(algo) {
    if (!algo) return '';
    const moves = algo.trim().split(/\s+/);
    return moves.map(m => {
      let cls = 'algo-move';
      if (/^[xyz][2']?$/i.test(m)) {
        cls = 'algo-rotation';
      } else if (/^[rufldb]/.test(m) || /w/.test(m)) {
        cls = 'algo-wide';
      } else if (/2$/.test(m)) {
        cls = 'algo-double';
      } else if (/'/.test(m)) {
        cls = 'algo-prime';
      }
      return `<span class="${cls}">${escapeHTML(m)}</span>`;
    }).join(' ');
  }

  // ─── Toast Notifications ──────────────────────────────────────────

  function showToast(message, type = 'info') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span class="toast-message">${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('visible'), 10);
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 300);
    }, TOAST_DURATION_MS);
  }

  function copyToClipboard(text) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Algorithm copied! 📋', 'success');
      }).catch(() => fallbackCopy(text));
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Algorithm copied! 📋', 'success');
    } catch {
      showToast('Failed to copy', 'error');
    }
    ta.remove();
  }

  // ─── Progress & localStorage ──────────────────────────────────────

  function loadProgress() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) progress = Object.assign(progress, JSON.parse(stored));
    } catch {
      // keep defaults
    }
    if (!progress.learned) progress.learned = {};
    if (!progress.practiceHistory) progress.practiceHistory = [];
    return progress;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.warn('Storage quota exceeded');
    }
  }

  function isLearned(caseId) {
    return !!progress.learned[caseId];
  }

  function toggleLearned(caseId) {
    if (progress.learned[caseId]) {
      delete progress.learned[caseId];
    } else {
      progress.learned[caseId] = true;
    }
    saveProgress();
    updateStatsSummary();
  }

  // ─── Data Access Helpers ──────────────────────────────────────────

  function getAllZBLLCases() {
    if (!window.ZBLL_DATA || !window.ZBLL_DATA.subsets) return [];
    const cases = [];
    window.ZBLL_DATA.subsets.forEach(s => {
      if (s.cases) {
        s.cases.forEach(c => {
          c._subset = s.name;
          cases.push(c);
        });
      }
    });
    return cases;
  }

  function getAllZBLSCases() {
    if (!window.ZBLS_DATA || !window.ZBLS_DATA.categories) return [];
    const cases = [];
    window.ZBLS_DATA.categories.forEach(cat => {
      if (cat.cases) {
        cat.cases.forEach(c => {
          c._category = cat.name;
          cases.push(c);
        });
      }
    });
    return cases;
  }

  function getFilteredZBLLCases(subset, difficulty, query) {
    let cases = getAllZBLLCases();
    if (subset && subset !== 'all') {
      cases = cases.filter(c => (c._subset || '').toLowerCase() === subset.toLowerCase());
    }
    if (difficulty && difficulty > 0) {
      cases = cases.filter(c => c.difficulty === difficulty);
    }
    if (query) {
      const q = query.toLowerCase();
      cases = cases.filter(c =>
        (c.name || '').toLowerCase().includes(q) ||
        (c.id || '').toLowerCase().includes(q) ||
        (c.algorithms || []).some(a => a.toLowerCase().includes(q)) ||
        (c.recognition && (
          (c.recognition.description || '').toLowerCase().includes(q) ||
          (c.recognition.pattern || '').toLowerCase().includes(q) ||
          (c.recognition.visualCues || []).some(cue => cue.toLowerCase().includes(q))
        ))
      );
    }
    return cases;
  }

  function getFilteredZBLSCases(category, difficulty, query) {
    let cases = getAllZBLSCases();
    if (category && category !== 'all') {
      cases = cases.filter(c => (c._category || '').toLowerCase() === category.toLowerCase());
    }
    if (difficulty && difficulty > 0) {
      cases = cases.filter(c => c.difficulty === difficulty);
    }
    if (query) {
      const q = query.toLowerCase();
      cases = cases.filter(c =>
        (c.name || '').toLowerCase().includes(q) ||
        (c.id || '').toLowerCase().includes(q) ||
        (c.algorithms || []).some(a => a.toLowerCase().includes(q)) ||
        (c.setup || '').toLowerCase().includes(q) ||
        (c.recognition && (
          (c.recognition.description || '').toLowerCase().includes(q) ||
          (c.recognition.howToRecognize || '').toLowerCase().includes(q)
        ))
      );
    }
    return cases;
  }

  // ─── Tab Navigation ───────────────────────────────────────────────

  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll('.tab-btn').forEach(btn => {
      const active = btn.getAttribute('data-tab') === tabName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.tab-content').forEach(section => {
      const sectionTab = section.getAttribute('data-tab') || section.id.replace('-section', '');
      const active = sectionTab === tabName;
      section.classList.toggle('active', active);
      section.style.display = active ? 'block' : 'none';
    });

    if (tabName === 'zbll') {
      renderZBLLCards();
    } else if (tabName === 'zbls') {
      renderZBLSCards();
    } else if (tabName === 'practice') {
      initPracticeView();
    } else if (tabName === 'arena') {
      initArenaView();
    } else if (tabName === 'stats') {
      renderStats();
    }
  }

  // ─── Card Rendering ───────────────────────────────────────────────

  function buildCardHTML(c, type) {
    const subset = type === 'zbll' ? (c._subset || '') : (c._category || '');
    const learned = isLearned(c.id);
    const algo = (c.algorithms && c.algorithms[0]) || '';
    const diff = c.difficulty || 1;

    return `
      <div class="case-card${learned ? ' learned' : ''}" data-id="${escapeHTML(c.id)}" data-type="${type}" tabindex="0" role="button" aria-label="${escapeHTML(c.name || c.id)}">
        <div class="card-header">
          <span class="card-name">${escapeHTML(c.name || c.id)}</span>
          <span class="card-subset-badge">${escapeHTML(subset)}</span>
        </div>
        <div class="cube-display" id="cube-${escapeHTML(c.id)}"></div>
        <div class="card-algo">${formatAlgorithm(algo)}</div>
        <div class="card-footer" style="display:flex; justify-content:space-between; align-items:center; margin-top:8px;">
          <span class="difficulty-stars" style="color:var(--accent-warning); letter-spacing:2px;">${starsHTML(diff)}</span>
          <button class="learn-btn${learned ? ' active' : ''}" data-id="${escapeHTML(c.id)}" title="${learned ? 'Marked as learned' : 'Mark as learned'}" style="background:none; border:none; cursor:pointer; font-size:1.1rem; padding:4px 8px;">
            ${learned ? '✅' : '⚪'}
          </button>
        </div>
      </div>`;
  }

  const BATCH_SIZE = 36;
  let gridObserver = null;

  function renderCardsBatch(gridEl, cases, type, startIdx) {
    const endIdx = Math.min(startIdx + BATCH_SIZE, cases.length);
    const slice = cases.slice(startIdx, endIdx);

    const oldSentinel = gridEl.querySelector('.grid-load-sentinel');
    if (oldSentinel) oldSentinel.remove();

    const fragment = document.createElement('div');
    fragment.innerHTML = slice.map(c => buildCardHTML(c, type)).join('');

    while (fragment.firstElementChild) {
      gridEl.appendChild(fragment.firstElementChild);
    }

    slice.forEach(c => {
      const containerId = 'cube-' + c.id;
      if (c.lastLayerState && window.CubeRenderer) {
        try {
          window.CubeRenderer.renderMini(containerId, c.lastLayerState);
        } catch (e) { /* ignore */ }
      }
    });

    if (endIdx < cases.length) {
      const remaining = cases.length - endIdx;
      const sentinel = document.createElement('div');
      sentinel.className = 'grid-load-sentinel';
      sentinel.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 24px;';
      sentinel.innerHTML = `<button class="btn btn-ghost" style="padding: 10px 24px; border: 1px solid var(--border-accent);">⬇️ Tải thêm ${Math.min(BATCH_SIZE, remaining)} cases (còn ${remaining})</button>`;
      sentinel.querySelector('button').onclick = () => renderCardsBatch(gridEl, cases, type, endIdx);
      gridEl.appendChild(sentinel);

      if ('IntersectionObserver' in window) {
        if (gridObserver) gridObserver.disconnect();
        gridObserver = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            gridObserver.disconnect();
            renderCardsBatch(gridEl, cases, type, endIdx);
          }
        }, { rootMargin: '300px' });
        gridObserver.observe(sentinel);
      }
    }
  }

  function renderCardsIntoGrid(gridEl, cases, type) {
    if (!gridEl) return;
    if (gridObserver) gridObserver.disconnect();

    if (cases.length === 0) {
      gridEl.innerHTML = `
        <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 48px 24px; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 12px;">🔍</div>
          <h3 style="color: var(--text-secondary); margin-bottom: 8px;">No algorithms found</h3>
          <p>Try adjusting your search query, difficulty, or subset filter.</p>
        </div>`;
      return;
    }

    gridEl.innerHTML = '';
    renderCardsBatch(gridEl, cases, type, 0);

    if (!gridEl._delegated) {
      gridEl._delegated = true;
      gridEl.addEventListener('click', (e) => {
        const learnBtn = e.target.closest('.learn-btn');
        if (learnBtn) {
          e.stopPropagation();
          const id = learnBtn.getAttribute('data-id');
          toggleLearned(id);
          const learned = isLearned(id);
          const card = learnBtn.closest('.case-card');
          if (card) card.classList.toggle('learned', learned);
          learnBtn.classList.toggle('active', learned);
          learnBtn.textContent = learned ? '✅' : '⚪';
          showToast(learned ? 'Marked as learned! 🎉' : 'Unmarked case', 'success');
          return;
        }

        const card = e.target.closest('.case-card');
        if (!card) return;
        const id = card.getAttribute('data-id');
        const t = card.getAttribute('data-type');
        const list = t === 'zbll' ?
          getFilteredZBLLCases(currentZBLLSubset, currentZBLLDifficulty, searchQuery) :
          getFilteredZBLSCases(currentZBLSCategory, currentZBLSDifficulty, searchQuery);
        const idx = list.findIndex(c => c.id === id);
        const caseData = list[idx];
        if (caseData) {
          currentCaseList = list;
          currentCaseIndex = idx >= 0 ? idx : 0;
          currentCaseType = t;
          showCaseDetail(caseData, t);
        }
      });
    }
  }

  // ─── ZBLL Tab ─────────────────────────────────────────────────────

  function renderZBLLCards() {
    const grid = document.getElementById('zbll-grid') || document.getElementById('zbll-card-grid');
    const cases = getFilteredZBLLCases(currentZBLLSubset, currentZBLLDifficulty, searchQuery);
    const countEl = document.getElementById('zbll-count') || document.getElementById('zbll-cases-count');
    if (countEl) {
      countEl.innerHTML = `<span class="count-number" style="font-weight:700; color:var(--accent-primary);">${cases.length}</span> cases available`;
    }
    renderCardsIntoGrid(grid, cases, 'zbll');
  }

  function setupZBLLFilters() {
    // Subset pills
    document.querySelectorAll('#zbll-subset-filters [data-subset]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentZBLLSubset = btn.getAttribute('data-subset');
        document.querySelectorAll('#zbll-subset-filters [data-subset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderZBLLCards();
      });
    });

    // Difficulty stars
    document.querySelectorAll('#zbll-difficulty-filter [data-stars]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.getAttribute('data-stars'), 10) || 0;
        currentZBLLDifficulty = currentZBLLDifficulty === val ? 0 : val;
        document.querySelectorAll('#zbll-difficulty-filter [data-stars]').forEach(b => b.classList.remove('active'));
        if (currentZBLLDifficulty > 0) btn.classList.add('active');
        else document.querySelector('#zbll-difficulty-filter [data-stars="0"]')?.classList.add('active');
        renderZBLLCards();
      });
    });
  }

  // ─── ZBLS Tab ─────────────────────────────────────────────────────

  function populateZBLSCategories() {
    const filterContainer = document.getElementById('zbls-pair-filters');
    if (!filterContainer || !window.ZBLS_DATA || !window.ZBLS_DATA.categories) return;

    let html = '<button class="pill-btn active" data-category="all">All</button>';
    window.ZBLS_DATA.categories.forEach(cat => {
      const shortName = cat.name.replace(/^EO \+ /, '');
      html += `<button class="pill-btn" data-category="${escapeHTML(cat.name)}" title="${escapeHTML(cat.description)}">${escapeHTML(shortName)}</button>`;
    });
    filterContainer.innerHTML = html;

    filterContainer.querySelectorAll('[data-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentZBLSCategory = btn.getAttribute('data-category');
        filterContainer.querySelectorAll('[data-category]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderZBLSCards();
      });
    });
  }

  function renderZBLSCards() {
    const grid = document.getElementById('zbls-grid') || document.getElementById('zbls-card-grid');
    const cases = getFilteredZBLSCases(currentZBLSCategory, currentZBLSDifficulty, searchQuery);
    const countEl = document.getElementById('zbls-count') || document.getElementById('zbls-cases-count');
    if (countEl) {
      countEl.innerHTML = `<span class="count-number" style="font-weight:700; color:var(--accent-secondary);">${cases.length}</span> cases available`;
    }
    renderCardsIntoGrid(grid, cases, 'zbls');
  }

  function setupZBLSFilters() {
    populateZBLSCategories();

    document.querySelectorAll('#zbls-difficulty-filter [data-stars]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseInt(btn.getAttribute('data-stars'), 10) || 0;
        currentZBLSDifficulty = currentZBLSDifficulty === val ? 0 : val;
        document.querySelectorAll('#zbls-difficulty-filter [data-stars]').forEach(b => b.classList.remove('active'));
        if (currentZBLSDifficulty > 0) btn.classList.add('active');
        else document.querySelector('#zbls-difficulty-filter [data-stars="0"]')?.classList.add('active');
        renderZBLSCards();
      });
    });
  }

  // ─── Case Detail Modal Panel ──────────────────────────────────────

  function showCaseDetail(caseData, type) {
    const panel = document.getElementById('case-detail-panel');
    const overlay = document.getElementById('detail-overlay');
    if (!panel) return;

    currentCaseType = type || 'zbll';

    // Name & Badge
    const nameEl = document.getElementById('detail-case-name') || panel.querySelector('.detail-case-name');
    if (nameEl) nameEl.textContent = caseData.name || caseData.id;

    const badgeEl = document.getElementById('detail-subset-badge') || panel.querySelector('.detail-subset-badge');
    if (badgeEl) {
      badgeEl.textContent = type === 'zbll' ? (caseData._subset || 'ZBLL') : (caseData._category || 'ZBLS');
    }

    // Stars
    const starsEl = document.getElementById('detail-stars');
    if (starsEl) starsEl.innerHTML = starsHTML(caseData.difficulty || 1);

    // Large Cube diagram
    const cubeDisplay = document.getElementById('detail-cube-display');
    if (cubeDisplay && window.CubeRenderer) {
      window.CubeRenderer.clear('detail-cube-display');
      if (caseData.lastLayerState) {
        window.CubeRenderer.renderLarge('detail-cube-display', caseData.lastLayerState);
      } else {
        cubeDisplay.innerHTML = `<div style="font-size:4rem; text-align:center; padding:30px;">🧊</div>`;
      }
    }

    // Algorithms
    const primaryAlgoEl = document.getElementById('detail-primary-algo');
    const altContainer = document.getElementById('detail-alt-algorithms');
    const algos = caseData.algorithms || [];

    if (primaryAlgoEl) {
      primaryAlgoEl.innerHTML = formatAlgorithm(algos[0] || '');
      const primaryCopyBtn = document.querySelector('[data-copy-target="detail-primary-algo"]');
      if (primaryCopyBtn) {
        primaryCopyBtn.onclick = () => copyToClipboard(algos[0] || '');
      }
    }

    if (altContainer) {
      if (algos.length > 1) {
        let altHtml = '<div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--text-muted); margin-bottom:8px;">Alternatives</div>';
        for (let i = 1; i < algos.length; i++) {
          altHtml += `
            <div class="algo-row" style="display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.25); padding:8px 12px; border-radius:6px; margin-bottom:6px; border:1px solid var(--border-subtle);">
              <code class="algo-display">${formatAlgorithm(algos[i])}</code>
              <button class="copy-btn" data-algo="${escapeHTML(algos[i])}" title="Copy" style="background:none; border:none; cursor:pointer; color:var(--text-secondary);">📋</button>
            </div>`;
        }
        altContainer.innerHTML = altHtml;
        altContainer.querySelectorAll('.copy-btn').forEach(btn => {
          btn.onclick = () => copyToClipboard(btn.getAttribute('data-algo'));
        });
      } else {
        altContainer.innerHTML = '';
      }
    }

    // Recognition
    const rec = caseData.recognition || {};
    const recDesc = document.getElementById('detail-recognition-desc');
    if (recDesc) recDesc.textContent = rec.description || 'Observe the top layer stickers to identify this case.';

    const visualCues = document.getElementById('detail-visual-cues');
    if (visualCues) {
      const cues = rec.visualCues || [];
      if (cues.length) {
        visualCues.innerHTML = cues.map(c => `<li>${escapeHTML(c)}</li>`).join('');
      } else if (rec.howToRecognize) {
        visualCues.innerHTML = `<li>${escapeHTML(rec.howToRecognize)}</li>`;
      } else {
        visualCues.innerHTML = `<li>Pattern: ${escapeHTML(rec.pattern || 'Standard recognition')}</li>`;
      }
    }

    const patternTips = document.getElementById('detail-pattern-tips');
    if (patternTips) {
      const tips = rec.tips ? [rec.tips] : [];
      if (caseData.setup) tips.push(`Setup: ${caseData.setup}`);
      if (rec.pattern) tips.push(`Key cue: ${rec.pattern}`);
      patternTips.innerHTML = tips.map(t => `<li>${escapeHTML(t)}</li>`).join('');
    }

    // Finger Tricks
    const ft = caseData.fingerTricks || {};
    const gripEl = document.getElementById('detail-grip-desc');
    if (gripEl) gripEl.textContent = ft.grip || 'Home grip (right thumb on front bottom, left hand stabilizing).';

    const breakdownEl = document.getElementById('detail-move-breakdown');
    if (breakdownEl) {
      if (ft.breakdown && ft.breakdown.length) {
        let tableHtml = `
          <table class="move-breakdown-table">
            <thead>
              <tr>
                <th>Moves</th>
                <th>Finger Technique</th>
                <th>Speed</th>
              </tr>
            </thead>
            <tbody>`;
        ft.breakdown.forEach(b => {
          tableHtml += `
            <tr>
              <td>${formatAlgorithm(b.moves)}</td>
              <td>${escapeHTML(b.technique)}</td>
              <td><span style="padding:2px 6px; border-radius:4px; font-size:0.75rem; background:rgba(0,212,255,0.15); color:var(--accent-primary);">${escapeHTML(b.speed || 'fast')}</span></td>
            </tr>`;
        });
        tableHtml += '</tbody></table>';
        breakdownEl.innerHTML = tableHtml;
      } else {
        breakdownEl.innerHTML = '<p style="color:var(--text-muted); font-size:0.85rem;">Execute smoothly with standard finger tricks.</p>';
      }
    }

    const ftTipsList = document.getElementById('detail-ft-tips-list');
    if (ftTipsList) {
      ftTipsList.innerHTML = `<li>${escapeHTML(ft.tips || 'Keep wrists relaxed for smooth transitions.')}</li>`;
    }

    // Nav buttons
    const prevBtn = document.getElementById('detail-prev-btn');
    const nextBtn = document.getElementById('detail-next-btn');
    if (prevBtn) prevBtn.disabled = currentCaseIndex <= 0;
    if (nextBtn) nextBtn.disabled = currentCaseIndex >= currentCaseList.length - 1;

    // Open panel
    panel.classList.add('open', 'active');
    if (overlay) overlay.classList.add('active');
    document.body.classList.add('detail-open');
  }

  function closeCaseDetail() {
    const panel = document.getElementById('case-detail-panel');
    const overlay = document.getElementById('detail-overlay');
    if (panel) panel.classList.remove('open', 'active');
    if (overlay) overlay.classList.remove('active');
    document.body.classList.remove('detail-open');
  }

  function navigateDetail(dir) {
    const newIdx = currentCaseIndex + dir;
    if (newIdx >= 0 && newIdx < currentCaseList.length) {
      currentCaseIndex = newIdx;
      showCaseDetail(currentCaseList[currentCaseIndex], currentCaseType);
    }
  }

  // ─── SpeedCubeDB Scramble & Trainer Engine ────────────────────────

  function invertAlgorithm(algo) {
    if (!algo) return '';
    const clean = algo.replace(/[()[\]]/g, '').trim().split(/\s+/);
    const inverted = clean.reverse().map(move => {
      if (move.endsWith("2") || move.endsWith("2'")) return move.replace("'", "");
      if (move.endsWith("'")) return move.slice(0, -1);
      return move + "'";
    });
    return inverted.join(' ');
  }

  function generateZBLLScramble(caseData) {
    if (!caseData) return 'L\' U L U2\' R\' L\' U L U R U R\' U R y\'';
    if (caseData.setup) {
      return caseData.setup;
    }
    const primary = caseData.algorithms?.[0] || '';
    const inv = invertAlgorithm(primary);
    const aufMoves = ['', 'U ', "U' ", 'U2 '];
    const pre = aufMoves[Math.floor(Math.random() * aufMoves.length)];
    const post = aufMoves[Math.floor(Math.random() * aufMoves.length)];
    return (pre + inv + (inv && post ? ' ' : '') + post).trim();
  }

  // Timer States: 'idle' | 'holding' | 'ready' | 'running' | 'stopped'
  let timerState = 'idle';
  let timerHoldTimeout = null;
  let timerInterval = null;
  let timerStartTime = 0;
  let trainerSolves = [];
  let currentScramble = '';

  function initPracticeView() {
    setupTrainerSubsetFilters();
    if (!practiceCurrentCase) {
      nextPracticeCase();
    }
    updateTrainerStatsDisplay();
  }

  function setupTrainerSubsetFilters() {
    document.querySelectorAll('#trainer-subset-filters [data-subset]').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('#trainer-subset-filters [data-subset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        practiceSubset = btn.getAttribute('data-subset');
        nextPracticeCase();
      };
    });

    document.querySelectorAll('#practice-mode-selector [data-mode]').forEach(btn => {
      btn.onclick = () => {
        practiceMode = btn.getAttribute('data-mode');
        document.querySelectorAll('#practice-mode-selector [data-mode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        nextPracticeCase();
      };
    });

    document.getElementById('trainer-new-scramble')?.addEventListener('click', () => {
      nextPracticeCase();
    });

    document.getElementById('trainer-copy-scramble')?.addEventListener('click', () => {
      copyToClipboard(currentScramble);
    });

    document.getElementById('trainer-debate-case-btn')?.addEventListener('click', () => {
      if (practiceCurrentCase) {
        startDebateForCase(practiceCurrentCase);
      }
    });

    document.getElementById('trainer-detail-btn')?.addEventListener('click', () => {
      if (practiceCurrentCase) {
        showCaseDetail(practiceCurrentCase, 'zbll');
      }
    });

    // Spacebar / Touch on Timer Box
    const timerBox = document.getElementById('trainer-timer-box');
    if (timerBox) {
      timerBox.onmousedown = (e) => {
        if (e.button === 0) onTimerKeyDown();
      };
      timerBox.onmouseup = () => onTimerKeyUp();
      timerBox.ontouchstart = (e) => {
        e.preventDefault();
        onTimerKeyDown();
      };
      timerBox.ontouchend = (e) => {
        e.preventDefault();
        onTimerKeyUp();
      };
    }
  }

  function nextPracticeCase() {
    let pool = [];
    if (practiceMode === 'random-zbls') {
      pool = getAllZBLSCases();
    } else {
      if (practiceSubset && practiceSubset !== 'all') {
        pool = getFilteredZBLLCases(practiceSubset, 0, '');
      } else {
        pool = getAllZBLLCases();
      }
    }

    if (!pool.length) {
      pool = getAllZBLLCases();
    }

    // Pick random case
    let picked;
    if (pool.length === 1) {
      picked = pool[0];
    } else {
      do {
        picked = pool[Math.floor(Math.random() * pool.length)];
      } while (picked === practiceCurrentCase && pool.length > 1);
    }

    practiceCurrentCase = picked;
    currentScramble = generateZBLLScramble(picked);

    // Update Scramble display
    const scrambleEl = document.getElementById('trainer-scramble-display');
    if (scrambleEl) scrambleEl.textContent = currentScramble;

    // Reset timer state
    resetTimerToIdle();

    // Hide solution card
    const solCard = document.getElementById('trainer-solution-card');
    if (solCard) solCard.classList.add('hidden');
  }

  function resetTimerToIdle() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerState = 'idle';

    const timerBox = document.getElementById('trainer-timer-box');
    const timerDisplay = document.getElementById('trainer-timer-display');
    const timerHint = document.getElementById('trainer-timer-hint');

    if (timerBox) {
      timerBox.className = 'trainer-timer-wrapper';
    }
    if (timerDisplay) {
      timerDisplay.textContent = '0.00';
    }
    if (timerHint) {
      timerHint.innerHTML = '⌨️ <strong>Giữ SPACE</strong> (hoặc nhấn giữ) để sẵn sàng • Thả ra để bắt đầu tính giờ';
    }
  }

  function onTimerKeyDown() {
    if (timerState === 'running') {
      stopTimer();
      return;
    }
    if (timerState === 'idle' || timerState === 'stopped') {
      timerState = 'holding';
      const timerBox = document.getElementById('trainer-timer-box');
      const timerHint = document.getElementById('trainer-timer-hint');
      if (timerBox) timerBox.className = 'trainer-timer-wrapper holding';
      if (timerHint) timerHint.textContent = '⏳ Đang chuẩn bị... Giữ nguyên!';

      if (timerHoldTimeout) clearTimeout(timerHoldTimeout);
      timerHoldTimeout = setTimeout(() => {
        if (timerState === 'holding') {
          timerState = 'ready';
          if (timerBox) timerBox.className = 'trainer-timer-wrapper ready';
          if (timerHint) timerHint.innerHTML = '🟢 <strong>SẴN SÀNG!</strong> Thả SPACE để bắt đầu tính giờ!';
        }
      }, 300);
    }
  }

  function onTimerKeyUp() {
    if (timerHoldTimeout) clearTimeout(timerHoldTimeout);

    if (timerState === 'ready') {
      startTimer();
    } else if (timerState === 'holding') {
      // Released too quickly
      resetTimerToIdle();
    }
  }

  function startTimer() {
    timerState = 'running';
    timerStartTime = Date.now();

    const timerBox = document.getElementById('trainer-timer-box');
    const timerHint = document.getElementById('trainer-timer-hint');
    if (timerBox) timerBox.className = 'trainer-timer-wrapper running';
    if (timerHint) timerHint.innerHTML = '⚡ <strong>Đang giải...</strong> Bấm SPACE để dừng lại!';

    // Hide solution card during solve
    const solCard = document.getElementById('trainer-solution-card');
    if (solCard) solCard.classList.add('hidden');

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      const elapsed = Date.now() - timerStartTime;
      const s = Math.floor(elapsed / 1000);
      const cs = Math.floor((elapsed % 1000) / 10);
      const display = document.getElementById('trainer-timer-display');
      if (display) display.textContent = `${s}.${cs.toString().padStart(2, '0')}`;
    }, 15);
  }

  function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = null;
    timerState = 'stopped';

    const elapsedMs = Date.now() - timerStartTime;
    const finalSec = elapsedMs / 1000;

    const timerBox = document.getElementById('trainer-timer-box');
    const timerHint = document.getElementById('trainer-timer-hint');
    const display = document.getElementById('trainer-timer-display');

    if (timerBox) timerBox.className = 'trainer-timer-wrapper';
    if (display) display.textContent = finalSec.toFixed(2);
    if (timerHint) timerHint.innerHTML = `🏁 Hoàn thành: <strong>${finalSec.toFixed(2)}s</strong> • Bấm <strong>[N]</strong> sang case tiếp • <strong>[S]</strong> xem lời giải`;

    // Record solve
    trainerSolves.push(finalSec);
    practiceScore++;
    practiceStreak++;

    if (!progress.bestTime || finalSec < progress.bestTime) {
      progress.bestTime = finalSec;
      saveProgress();
      showToast(`🔥 Kỷ lục mới: ${finalSec.toFixed(2)}s!`, 'success');
    }

    updateTrainerStatsDisplay();
    revealPracticeAlgorithm();
  }

  function updateTrainerStatsDisplay() {
    const elCount = document.getElementById('trainer-stat-count');
    const elBest = document.getElementById('trainer-stat-best');
    const elAo5 = document.getElementById('trainer-stat-ao5');
    const elStreak = document.getElementById('trainer-stat-streak');

    if (elCount) elCount.textContent = trainerSolves.length;
    if (elStreak) elStreak.textContent = practiceStreak;
    if (elBest) elBest.textContent = progress.bestTime ? `${progress.bestTime.toFixed(2)}s` : '—';

    if (elAo5) {
      if (trainerSolves.length >= 5) {
        const last5 = trainerSolves.slice(-5).sort((a, b) => a - b);
        // discard fastest and slowest, average middle 3
        const mid3 = (last5[1] + last5[2] + last5[3]) / 3;
        elAo5.textContent = `${mid3.toFixed(2)}s`;
      } else {
        elAo5.textContent = '—';
      }
    }
  }

  function revealPracticeAlgorithm() {
    if (!practiceCurrentCase) return;

    const solCard = document.getElementById('trainer-solution-card');
    if (!solCard) return;

    // Render Cube Diagram
    const cubeContainer = document.getElementById('practice-cube-display');
    if (cubeContainer && window.CubeRenderer) {
      window.CubeRenderer.clear('practice-cube-display');
      if (practiceCurrentCase.lastLayerState) {
        window.CubeRenderer.renderLarge('practice-cube-display', practiceCurrentCase.lastLayerState);
      } else {
        cubeContainer.innerHTML = `<div style="font-size:4rem; text-align:center; padding:30px;">🧊</div>`;
      }
    }

    // Name & Badges
    const nameEl = document.getElementById('trainer-case-name');
    if (nameEl) nameEl.textContent = practiceCurrentCase.name || practiceCurrentCase.id;

    const badgeEl = document.getElementById('trainer-case-badge');
    if (badgeEl) badgeEl.textContent = `Subset ${practiceCurrentCase._subset || 'ZBLL'}`;

    // Recognition
    const cuesEl = document.getElementById('trainer-case-cues');
    if (cuesEl) {
      const rec = practiceCurrentCase.recognition || {};
      cuesEl.innerHTML = `💡 <strong>Nhận diện:</strong> ${escapeHTML(rec.description || rec.pattern || 'Quan sát block màu & headlights')}`;
    }

    // Primary Algorithm
    const primaryEl = document.getElementById('trainer-primary-algo');
    const algos = practiceCurrentCase.algorithms || [];
    if (primaryEl) {
      primaryEl.innerHTML = formatAlgorithm(algos[0] || '');
    }

    // Alt Algos
    const altBox = document.getElementById('trainer-alt-algos-box');
    if (altBox) {
      if (algos.length > 1) {
        altBox.innerHTML = `<span>Biến thể SpeedCubeDB:</span> <code style="color:var(--text-primary);">${escapeHTML(algos.slice(1).join('  |  '))}</code>`;
      } else {
        altBox.innerHTML = '';
      }
    }

    solCard.classList.remove('hidden');
  }

  // ─── 20 AI Debate Arena Engine ────────────────────────────────────

  const DEFAULT_20_AGENTS = [
    { id: "gpt-6-sol", name: "Astra 6 Sol", role: "Chuyên Gia Thẩm Định & Chốt Thuật Toán", color: "bg-emerald-600", avatar: "SOL" },
    { id: "gpt-6-luna", name: "Astra 6 Luna", role: "Hacker & Soi Bẫy Fingertrick", color: "bg-rose-600", avatar: "LUN" },
    { id: "gpt-6-astra", name: "GPT-6 Astra", role: "Chiến Lược Gia Tốc Độ", color: "bg-cyan-600", avatar: "AST" },
    { id: "claude-sonnet-5-5", name: "Claude Sonnet 5.5", role: "Kiến Trúc Sư Trưởng ZBLL", color: "bg-indigo-600", avatar: "SON" },
    { id: "claude-opus-4-6", name: "Claude Opus 4.6", role: "Đại Sư Phân Tích Không Gian 3D", color: "bg-purple-600", avatar: "OPU" },
    { id: "claude-haiku-4-5", name: "Claude Haiku 4.5", role: "Chuyên Gia Phản Xạ Nhanh", color: "bg-amber-600", avatar: "HAI" },
    { id: "kimi-k3.1-pro", name: "Kimi 3.1 Pro", role: "Bậc Thầy Bóc Tách Bẫy Thuật Toán", color: "bg-red-600", avatar: "KIM" },
    { id: "deepseek-v4-flash", name: "DeepSeek V4", role: "Kỹ Sư Tối Ưu Hóa Số Bước (HTM/STM)", color: "bg-blue-600", avatar: "DSK" },
    { id: "deepseek-r2-reasoner", name: "DeepSeek R2", role: "Chuyên Gia Suy Luận Nhóm Hoán Vị", color: "bg-teal-600", avatar: "R2" },
    { id: "qwen3.8-max", name: "Qwen 3.8 Max", role: "Bách Khoa Toàn Thư SpeedCubeDB", color: "bg-orange-600", avatar: "QWN" },
    { id: "qwen2.5-coder-32b", name: "Qwen Coder", role: "Mô Phỏng Động Học & Xoay Ngón Tay", color: "bg-lime-600", avatar: "QWC" },
    { id: "grok-4.6", name: "Grok 4.6", role: "Kiểm Thử Viên Quái Chiêu & Anti-Regrip", color: "bg-pink-600", avatar: "GRK" },
    { id: "gemini-2.5-pro", name: "Gemini 2.5 Pro", role: "Chuyên Gia Đồ Họa & Nhận Diện Màu", color: "bg-sky-600", avatar: "GEM" },
    { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", role: "Trợ Lý Tốc Độ & Phản Xạ Cuber", color: "bg-yellow-600", avatar: "GFL" },
    { id: "llama-3.3-70b", name: "Llama 3.3 70B", role: "Huấn Luyện Viên Cầm Cube (Home Grip)", color: "bg-fuchsia-600", avatar: "LLM" },
    { id: "mistral-large-2411", name: "Mistral Large", role: "Chiến Lược Gia Thi Đấu WCA", color: "bg-red-700", avatar: "MST" },
    { id: "command-r-plus", name: "Command R+", role: "Chuyên Gia Tra Cứu SpeedCubeDB", color: "bg-cyan-700", avatar: "CMD" },
    { id: "minimax-01", name: "MiniMax 01", role: "Chuyên Gia Hoán Vị Góc & Headlights", color: "bg-violet-600", avatar: "MMX" },
    { id: "glm-4-plus", name: "GLM-4 Plus", role: "Chuyên Viên Thống Kê & Xác Suất", color: "bg-stone-600", avatar: "GLM" },
    { id: "cubemaster-ai", name: "CubeMaster AI", role: "Trọng Tài Danh Dự WCA & Cố Vấn ZBLL", color: "bg-amber-700", avatar: "CUB" }
  ];

  let arenaAgents = DEFAULT_20_AGENTS;
  let selectedAgentIds = ["claude-sonnet-5-5", "kimi-k3.1-pro", "gpt-6-luna", "deepseek-v4-flash", "gpt-6-sol"];

  function initArenaView() {
    renderArenaRoster();
    setupArenaEvents();
  }

  function renderArenaRoster() {
    const grid = document.getElementById('arena-roster-grid');
    if (!grid) return;

    let html = '';
    arenaAgents.forEach(a => {
      const isSel = selectedAgentIds.includes(a.id);
      html += `
        <div class="ai-roster-card ${isSel ? 'active' : ''}" data-id="${a.id}">
          <div class="ai-avatar ${a.color}">${a.avatar || a.name.slice(0, 2)}</div>
          <div style="overflow:hidden;">
            <div class="ai-info-name">${escapeHTML(a.name)}</div>
            <div class="ai-info-role">${escapeHTML(a.role)}</div>
          </div>
        </div>`;
    });
    grid.innerHTML = html;

    grid.querySelectorAll('.ai-roster-card').forEach(card => {
      card.onclick = () => {
        const id = card.getAttribute('data-id');
        if (selectedAgentIds.includes(id)) {
          if (selectedAgentIds.length > 1) {
            selectedAgentIds = selectedAgentIds.filter(x => x !== id);
            card.classList.remove('active');
          } else {
            showToast('Phải có ít nhất 1 AI tham gia tranh luận!', 'warning');
          }
        } else {
          selectedAgentIds.push(id);
          card.classList.add('active');
        }
      };
    });

    // Populate single select dropdown
    const singleSelect = document.getElementById('arena-single-model');
    if (singleSelect) {
      singleSelect.innerHTML = arenaAgents.map(a => `<option value="${a.id}">${escapeHTML(a.name)} (${escapeHTML(a.role)})</option>`).join('');
    }
  }

  function setupArenaEvents() {
    const chatMode = document.getElementById('arena-chat-mode');
    const singleModel = document.getElementById('arena-single-model');

    if (chatMode && singleModel) {
      chatMode.onchange = () => {
        singleModel.classList.toggle('hidden', chatMode.value !== 'single');
      };
    }

    // Preset buttons
    document.querySelectorAll('.arena-preset-btn').forEach(btn => {
      btn.onclick = () => {
        const p = btn.getAttribute('data-prompt');
        const input = document.getElementById('arena-input-text');
        if (input) {
          input.value = p;
          sendArenaMessage();
        }
      };
    });

    const sendBtn = document.getElementById('arena-send-btn');
    if (sendBtn) {
      sendBtn.onclick = sendArenaMessage;
    }

    const input = document.getElementById('arena-input-text');
    if (input) {
      input.onkeydown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          sendArenaMessage();
        }
      };
    }
  }

  function appendDebateBubble(sender, role, text, avatarColor) {
    const feed = document.getElementById('arena-debate-feed');
    if (!feed) return;

    const div = document.createElement('div');
    div.className = 'debate-bubble';
    
    // Quick markdown formatting for bold, code, bullets
    let formatted = escapeHTML(text)
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^### (.*$)/gim, '<h4 style="color:var(--accent-primary); margin:6px 0;">$1</h4>')
      .replace(/^- (.*$)/gim, '<li style="margin-left:14px;">$1</li>')
      .replace(/\n/g, '<br>');

    div.innerHTML = `
      <div class="ai-avatar ${avatarColor || 'bg-blue-600'}">${sender.slice(0, 2).toUpperCase()}</div>
      <div class="debate-content-box">
        <div class="debate-header-row">
          <span class="debate-sender">${escapeHTML(sender)}</span>
          <span class="debate-role">${escapeHTML(role || 'Chuyên gia')}</span>
        </div>
        <div class="debate-body">${formatted}</div>
      </div>
    `;
    feed.appendChild(div);
    feed.scrollTop = feed.scrollHeight;
  }

  async function sendArenaMessage() {
    const input = document.getElementById('arena-input-text');
    const text = input ? input.value.trim() : '';
    if (!text) return;

    appendDebateBubble('Bạn (Cuber)', 'Đề bài', text, 'bg-cyan-800');
    if (input) input.value = '';

    const sendBtn = document.getElementById('arena-send-btn');
    const progress = document.getElementById('arena-progress');
    const progressText = document.getElementById('arena-progress-text');
    const mode = document.getElementById('arena-chat-mode')?.value || 'multi';

    if (sendBtn) sendBtn.disabled = true;
    if (progress) progress.classList.remove('hidden');

    try {
      if (mode === 'single') {
        const modelId = document.getElementById('arena-single-model')?.value || 'gpt-6-sol';
        if (progressText) progressText.textContent = 'Đang gọi AI chuyên gia trả lời...';
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model: modelId, message: text })
        });
        const data = await res.json();
        appendDebateBubble(data.name, data.role, data.reply, data.color);
      } else {
        // Multi-Agent STREAMING
        if (progressText) progressText.textContent = 'Hội đồng 20 AI đang triệu tập tranh luận...';
        const res = await fetch('/api/multi-stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, selectedAgents: selectedAgentIds })
        });

        if (res.ok && res.body) {
          const reader = res.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split('\n\n');
            buffer = lines.pop();

            for (const line of lines) {
              if (line.startsWith('data: ')) {
                const eventData = JSON.parse(line.slice(6));
                if (eventData.type === 'status') {
                  if (progressText) progressText.textContent = eventData.message;
                } else if (eventData.type === 'agent_reply') {
                  appendDebateBubble(eventData.name, eventData.role, eventData.reply, eventData.color);
                }
              }
            }
          }
        } else {
          // Local fallback simulation if server not running or network blocked
          simulateLocalDebate(text);
        }
      }
    } catch (err) {
      // Local graceful simulation
      simulateLocalDebate(text);
    } finally {
      if (sendBtn) sendBtn.disabled = false;
      setTimeout(() => {
        if (progress) progress.classList.add('hidden');
      }, 1000);
    }
  }

  function simulateLocalDebate(text) {
    const squad = arenaAgents.filter(a => selectedAgentIds.includes(a.id)).slice(0, 4);
    squad.forEach((agent, i) => {
      setTimeout(() => {
        let reply = '';
        if (agent.id.includes('sonnet')) {
          reply = `Về cấu trúc Last Layer trong đề bài này: SpeedCubeDB tối ưu thuật toán dựa trên chu trình hoán vị góc & cạnh không phá vỡ Cross và F2L. Lời khuyên là hãy luyện 2-gen (R, U) bất cứ khi nào có thể.`;
        } else if (agent.id.includes('luna')) {
          reply = `Soi kỹ ngón tay: Cẩn thận các move U2 hoặc F/B. Đa số cuber bị vấp vì regrip bàn tay phải không cần thiết. Hãy đổi sang ngón trỏ đẩy (push flick)!`;
        } else if (agent.id.includes('kimi')) {
          reply = `Cảnh báo bẫy nhận diện: Chú ý headlights ở mặt trước và block 1x2. Đừng nhầm lẫn với trường hợp đối xứng ngược chiều kim đồng hồ!`;
        } else {
          reply = `Chốt đánh giá: Thuật toán chính xác, chuẩn TPS 11+ cho thi đấu WCA. Hãy áp dụng vào ZB Trainer và bấm Spacebar luyện tập ngay!`;
        }
        appendDebateBubble(agent.name, agent.role, reply, agent.color);
      }, (i + 1) * 600);
    });
  }

  function startDebateForCase(caseData) {
    switchTab('arena');
    const primary = caseData.algorithms?.[0] || '';
    const alts = (caseData.algorithms || []).slice(1).join(' | ');
    const cues = caseData.recognition?.description || caseData.recognition?.pattern || '';
    const prompt = `Tranh luận về case ZBLL [${caseData.name || caseData.id}] (Subset ${caseData._subset || 'ZBLL'}):\n- Công thức SpeedCubeDB chính: ${primary}\n- Các công thức biến thể: ${alts || 'Không'}\n- Dấu hiệu nhận diện: ${cues}\nPhân tích fingertricks, movecount và cách thực hiện đạt TPS cao nhất!`;

    const input = document.getElementById('arena-input-text');
    if (input) {
      input.value = prompt;
      sendArenaMessage();
    }
  }

  // Hook detail modal debate button
  document.getElementById('detail-debate-btn')?.addEventListener('click', () => {
    if (currentCaseList && currentCaseList[currentCaseIndex]) {
      closeCaseDetail();
      startDebateForCase(currentCaseList[currentCaseIndex]);
    }
  });

  // ─── Stats View ───────────────────────────────────────────────────

  function updateStatsSummary() {
    const totalLearned = Object.keys(progress.learned || {}).length;
    const zbllAll = getAllZBLLCases();
    const zbllLearned = zbllAll.filter(c => isLearned(c.id)).length;

    const elTotal = document.getElementById('stat-total-learned');
    if (elTotal) elTotal.textContent = totalLearned;

    const elStreak = document.getElementById('stat-study-streak');
    if (elStreak) elStreak.textContent = progress.streak || (progress.practiceHistory.length ? 1 : 0);

    const elBest = document.getElementById('stat-best-time');
    if (elBest) elBest.textContent = progress.bestTime ? `${progress.bestTime.toFixed(2)}s` : '—';

    const elAcc = document.getElementById('stat-accuracy');
    if (elAcc) {
      let totalQ = 0, totalCorrect = 0;
      progress.practiceHistory.forEach(h => {
        totalQ += h.count || 0;
        totalCorrect += h.correct || 0;
      });
      elAcc.textContent = totalQ > 0 ? `${Math.round((totalCorrect / totalQ) * 100)}%` : '0%';
    }
  }

  function renderStats() {
    updateStatsSummary();

    // Render subset progress bars
    const progressList = document.getElementById('zbll-progress-list');
    if (progressList && window.ZBLL_DATA?.subsets) {
      let html = '';
      window.ZBLL_DATA.subsets.forEach(sub => {
        const total = (sub.cases || []).length;
        const learned = (sub.cases || []).filter(c => isLearned(c.id)).length;
        const pct = total > 0 ? Math.round((learned / total) * 100) : 0;
        html += `
          <div class="progress-item" style="margin-bottom:14px;">
            <div class="progress-header" style="display:flex; justify-content:space-between; margin-bottom:4px; font-weight:600; font-size:0.9rem;">
              <span class="progress-name">Subset ${escapeHTML(sub.name)} (${sub.cases.length} cases)</span>
              <span class="progress-percent" style="color:var(--accent-primary);">${pct}% (${learned}/${total})</span>
            </div>
            <div class="progress-bar-track" style="height:8px; background:rgba(255,255,255,0.06); border-radius:4px; overflow:hidden;">
              <div class="progress-bar-fill" style="width:${pct}%; height:100%; background:linear-gradient(90deg, var(--accent-primary), var(--accent-secondary)); transition:width 0.4s ease;"></div>
            </div>
          </div>`;
      });
      progressList.innerHTML = html;
    }

    // Render practice chart
    const chartEl = document.getElementById('progress-chart');
    if (chartEl) {
      const history = (progress.practiceHistory || []).slice(-7);
      if (!history.length) {
        chartEl.innerHTML = `<div style="text-align:center; padding:32px; color:var(--text-muted);">No practice sessions recorded yet. Hop into Practice mode! ⏱️</div>`;
      } else {
        const max = Math.max(...history.map(h => h.count), 1);
        let chartHtml = `<div style="display:flex; align-items:flex-end; gap:16px; height:160px; padding-top:20px;">`;
        history.forEach(h => {
          const heightPct = Math.round((h.count / max) * 100);
          chartHtml += `
            <div style="flex:1; display:flex; flex-direction:column; align-items:center; height:100%;">
              <div style="font-size:0.75rem; color:var(--text-muted); margin-bottom:4px;">${h.count}</div>
              <div style="width:100%; max-width:32px; flex:1; display:flex; align-items:flex-end;">
                <div style="width:100%; height:${heightPct}%; background:var(--accent-primary); border-radius:4px 4px 0 0; box-shadow:var(--glow-cyan);"></div>
              </div>
              <div style="font-size:0.75rem; color:var(--text-secondary); margin-top:8px;">${h.date.slice(5)}</div>
            </div>`;
        });
        chartHtml += '</div>';
        chartEl.innerHTML = chartHtml;
      }
    }
  }

  // ─── Search ───────────────────────────────────────────────────────

  function handleSearch(q) {
    searchQuery = q.trim();
    if (currentTab === 'zbll') {
      renderZBLLCards();
    } else if (currentTab === 'zbls') {
      renderZBLSCards();
    }
  }

  const debouncedSearch = debounce(handleSearch, SEARCH_DEBOUNCE_MS);

  // ─── Keyboard Shortcuts ───────────────────────────────────────────

  function setupKeyboardShortcuts() {
    let spacePressed = false;

    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) {
        if (e.key === 'Escape') e.target.blur();
        return;
      }

      const modalOpen = document.getElementById('case-detail-panel')?.classList.contains('open');

      if (e.key === 'Escape') {
        if (modalOpen) closeCaseDetail();
      } else if (e.key === 'ArrowLeft') {
        if (modalOpen) {
          e.preventDefault();
          navigateDetail(-1);
        }
      } else if (e.key === 'ArrowRight') {
        if (modalOpen) {
          e.preventDefault();
          navigateDetail(1);
        }
      } else if (e.key === ' ' || e.code === 'Space') {
        if (currentTab === 'practice' && !modalOpen) {
          e.preventDefault();
          if (!spacePressed) {
            spacePressed = true;
            onTimerKeyDown();
          }
        }
      } else if (e.key === 's' || e.key === 'S') {
        if (currentTab === 'practice' && !modalOpen) {
          e.preventDefault();
          revealPracticeAlgorithm();
        }
      } else if (e.key === 'n' || e.key === 'N') {
        if (currentTab === 'practice' && !modalOpen) {
          e.preventDefault();
          nextPracticeCase();
        }
      } else if (e.key === 'Enter') {
        if (currentTab === 'practice' && !modalOpen) {
          e.preventDefault();
          nextPracticeCase();
        }
      }
    });

    document.addEventListener('keyup', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === ' ' || e.code === 'Space') {
        if (currentTab === 'practice') {
          e.preventDefault();
          spacePressed = false;
          onTimerKeyUp();
        }
      }
    });
  }

  // ─── Setup Event Listeners ────────────────────────────────────────

  function setupEventListeners() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    // Search bar
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => debouncedSearch(searchInput.value));
    }

    // Detail modal close
    document.getElementById('detail-close-btn')?.addEventListener('click', closeCaseDetail);
    document.getElementById('detail-overlay')?.addEventListener('click', closeCaseDetail);
    document.getElementById('detail-prev-btn')?.addEventListener('click', () => navigateDetail(-1));
    document.getElementById('detail-next-btn')?.addEventListener('click', () => navigateDetail(1));

    // Practice buttons
    document.getElementById('practice-show-algo')?.addEventListener('click', revealPracticeAlgorithm);
    document.getElementById('practice-next-case')?.addEventListener('click', nextPracticeCase);

    document.querySelectorAll('#practice-mode-selector [data-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        practiceMode = btn.getAttribute('data-mode');
        document.querySelectorAll('#practice-mode-selector [data-mode]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        initPracticeView();
      });
    });

    document.getElementById('practice-subset-dropdown')?.addEventListener('change', () => {
      nextPracticeCase();
    });

    // Mobile nav toggle
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => {
        const expanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !expanded);
        document.querySelector('.navbar-tabs')?.classList.toggle('mobile-open');
      });
    }

    // Setup filter hooks
    setupZBLLFilters();
    setupZBLSFilters();

    // Keyboard shortcuts
    setupKeyboardShortcuts();
  }

  // ─── Init ─────────────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    setupEventListeners();
    switchTab('zbll');
    console.log('⚡ ZBLL Master App initialized with 100 algorithms!');
  });

})();
