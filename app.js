(function () {
  'use strict';

  const STORAGE_KEY = 'zbll-master-progress';
  const TOAST_DURATION_MS = 3000;

  let currentTab = 'zbll';
  let currentZBLLSubset = 'all';
  let currentZBLLDifficulty = 0;
  let currentZBLSCategory = 'all';
  let currentZBLSDifficulty = 0;
  let searchQuery = '';

  let currentCaseList = [];
  let currentCaseIndex = -1;
  let currentCaseType = 'zbll';

  let practiceMode = 'random-zbll';
  let practiceSubset = 'all';
  let practiceCurrentCase = null;

  let progress = {
    learned: {},
    practiceHistory: [],
    streak: 0,
    lastPractice: '',
    bestTime: null
  };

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
        showToast('Algorithm copied!', 'success');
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
      showToast('Algorithm copied!', 'success');
    } catch {
      showToast('Failed to copy', 'error');
    }
    ta.remove();
  }

  function loadProgress() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) progress = Object.assign(progress, JSON.parse(stored));
    } catch {}
    if (!progress.learned) progress.learned = {};
    if (!progress.practiceHistory) progress.practiceHistory = [];
    return progress;
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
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
    } else if (tabName === 'stats') {
      renderStats();
    }
  }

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
        } catch {}
      }
    });

    if (endIdx < cases.length) {
      const remaining = cases.length - endIdx;
      const sentinel = document.createElement('div');
      sentinel.className = 'grid-load-sentinel';
      sentinel.style.cssText = 'grid-column: 1 / -1; text-align: center; padding: 24px;';
      sentinel.innerHTML = `<button class="btn btn-ghost" style="padding: 10px 24px; border: 1px solid var(--border-accent);">Tải thêm ${Math.min(BATCH_SIZE, remaining)} cases (còn ${remaining})</button>`;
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
          showToast(learned ? 'Marked as learned!' : 'Unmarked case', 'success');
          return;
        }

        const card = e.target.closest('.case-card');
        if (!card) return;
        const id = card.getAttribute('data-id');
        const t = card.getAttribute('data-type');
        const list = t === 'zbll'
          ? getFilteredZBLLCases(currentZBLLSubset, currentZBLLDifficulty, searchQuery)
          : getFilteredZBLSCases(currentZBLSCategory, currentZBLSDifficulty, searchQuery);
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
    document.querySelectorAll('#zbll-subset-filters [data-subset]').forEach(btn => {
      btn.addEventListener('click', () => {
        currentZBLLSubset = btn.getAttribute('data-subset');
        document.querySelectorAll('#zbll-subset-filters [data-subset]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderZBLLCards();
      });
    });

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

  function populateZBLSCategories() {
    const filterContainer = document.getElementById('zbls-pair-filters');
    if (!filterContainer || !window.ZBLS_DATA || !window.ZBLS_DATA.categories) return;

    let html = '<button class="pill-btn active" data-category="all">All</button>';
    window.ZBLS_DATA.categories.forEach(cat => {
      const shortName = cat.name.replace(/^EO \+ /, '');
      html += `<button class="pill-btn" data-category="${escapeHTML(cat.name)}" title="${escapeHTML(cat.description || '')}">${escapeHTML(shortName)}</button>`;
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

  function showCaseDetail(caseData, type) {
    const panel = document.getElementById('case-detail-panel');
    const overlay = document.getElementById('detail-overlay');
    if (!panel) return;

    currentCaseType = type || 'zbll';

    const nameEl = document.getElementById('detail-case-name') || panel.querySelector('.detail-case-name');
    if (nameEl) nameEl.textContent = caseData.name || caseData.id;

    const badgeEl = document.getElementById('detail-subset-badge') || panel.querySelector('.detail-subset-badge');
    if (badgeEl) {
      badgeEl.textContent = type === 'zbll' ? (caseData._subset || 'ZBLL') : (caseData._category || 'ZBLS');
    }

    const starsEl = document.getElementById('detail-stars');
    if (starsEl) starsEl.innerHTML = starsHTML(caseData.difficulty || 1);

    const cubeDisplay = document.getElementById('detail-cube-display');
    if (cubeDisplay && window.CubeRenderer) {
      window.CubeRenderer.clear('detail-cube-display');
      if (caseData.lastLayerState) {
        window.CubeRenderer.renderLarge('detail-cube-display', caseData.lastLayerState);
      }
    }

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
              <button class="copy-btn" data-algo="${escapeHTML(algos[i])}" title="Copy" style="background:none; border:none; cursor:pointer; color:var(--text-secondary);">Copy</button>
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

    const prevBtn = document.getElementById('detail-prev-btn');
    const nextBtn = document.getElementById('detail-next-btn');
    if (prevBtn) prevBtn.disabled = currentCaseIndex <= 0;
    if (nextBtn) nextBtn.disabled = currentCaseIndex >= currentCaseList.length - 1;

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

  function invertAlgorithm(algo) {
    if (!algo) return '';
    const clean = algo.replace(/[()[\]]/g, '').trim().split(/\s+/);
    return clean.reverse().map(move => {
      if (move.endsWith("2") || move.endsWith("2'")) return move.replace("'", "");
      if (move.endsWith("'")) return move.slice(0, -1);
      return move + "'";
    }).join(' ');
  }

  function generateZBLLScramble(caseData) {
    if (!caseData) return "L' U L U2' R' L' U L U R U R' U R y'";
    if (caseData.setup) return caseData.setup;
    const primary = caseData.algorithms?.[0] || '';
    const inv = invertAlgorithm(primary);
    const aufMoves = ['', 'U ', "U' ", 'U2 '];
    const pre = aufMoves[Math.floor(Math.random() * aufMoves.length)];
    const post = aufMoves[Math.floor(Math.random() * aufMoves.length)];
    return (pre + inv + (inv && post ? ' ' : '') + post).trim();
  }

  let timerState = 'idle';
  let timerHoldTimeout = null;
  let timerInterval = null;
  let timerStartTime = 0;
  let trainerSolves = [];
  let currentScramble = '';

  function initPracticeView() {
    setupTrainerControls();
    if (!practiceCurrentCase) {
      nextPracticeCase();
    }
    updateTrainerStatsDisplay();
  }

  function setupTrainerControls() {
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

    const newScrambleBtn = document.getElementById('trainer-new-scramble');
    if (newScrambleBtn) newScrambleBtn.onclick = () => nextPracticeCase();

    const nextCaseBtn = document.getElementById('practice-next-case');
    if (nextCaseBtn) nextCaseBtn.onclick = () => nextPracticeCase();

    const copyScrambleBtn = document.getElementById('trainer-copy-scramble');
    if (copyScrambleBtn) copyScrambleBtn.onclick = () => copyToClipboard(currentScramble);

    const showAlgoBtn = document.getElementById('practice-show-algo');
    if (showAlgoBtn) showAlgoBtn.onclick = () => revealPracticeSolution();

    const detailBtn = document.getElementById('trainer-detail-btn');
    if (detailBtn) {
      detailBtn.onclick = () => {
        if (practiceCurrentCase) showCaseDetail(practiceCurrentCase, 'zbll');
      };
    }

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

  function revealPracticeSolution() {
    if (!practiceCurrentCase) return;
    const solCard = document.getElementById('trainer-solution-card');
    if (!solCard) return;

    solCard.classList.remove('hidden');

    const badge = document.getElementById('trainer-case-badge');
    if (badge) badge.textContent = practiceCurrentCase._subset || practiceCurrentCase._category || 'ZBLL';

    const nameEl = document.getElementById('trainer-case-name');
    if (nameEl) nameEl.textContent = practiceCurrentCase.name || practiceCurrentCase.id;

    const cuesEl = document.getElementById('trainer-case-cues');
    if (cuesEl) {
      const desc = practiceCurrentCase.recognition?.description || practiceCurrentCase.recognition?.pattern || '';
      cuesEl.textContent = desc;
    }

    const primaryEl = document.getElementById('trainer-primary-algo');
    if (primaryEl) primaryEl.textContent = practiceCurrentCase.algorithms?.[0] || '';

    const altBox = document.getElementById('trainer-alt-algos-box');
    if (altBox) {
      const alts = (practiceCurrentCase.algorithms || []).slice(1);
      altBox.textContent = alts.length ? `Alts: ${alts.join(' | ')}` : '';
    }

    if (practiceCurrentCase.lastLayerState && window.CubeRenderer) {
      try {
        window.CubeRenderer.renderLarge('practice-cube-display', practiceCurrentCase.lastLayerState);
      } catch {}
    }
  }

  function nextPracticeCase() {
    let pool = practiceMode === 'random-zbls'
      ? getAllZBLSCases()
      : (practiceSubset && practiceSubset !== 'all'
        ? getFilteredZBLLCases(practiceSubset, 0, '')
        : getAllZBLLCases());

    if (!pool.length) pool = getAllZBLLCases();

    let picked = pool[Math.floor(Math.random() * pool.length)];
    if (pool.length > 1) {
      while (picked === practiceCurrentCase) {
        picked = pool[Math.floor(Math.random() * pool.length)];
      }
    }

    practiceCurrentCase = picked;
    currentScramble = generateZBLLScramble(picked);

    const scrambleEl = document.getElementById('trainer-scramble-display');
    if (scrambleEl) scrambleEl.textContent = currentScramble;

    resetTimerToIdle();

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

    if (timerBox) timerBox.className = 'trainer-timer-wrapper';
    if (timerDisplay) timerDisplay.textContent = '0.00';
    if (timerHint) timerHint.textContent = 'Giữ SPACE để sẵn sàng • Thả ra để bắt đầu tính giờ';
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
      if (timerHint) timerHint.textContent = 'Đang chuẩn bị... Giữ nguyên!';

      if (timerHoldTimeout) clearTimeout(timerHoldTimeout);
      timerHoldTimeout = setTimeout(() => {
        if (timerState === 'holding') {
          timerState = 'ready';
          if (timerBox) timerBox.className = 'trainer-timer-wrapper ready';
          if (timerHint) timerHint.textContent = 'Sẵn sàng! Thả SPACE để bắt đầu tính giờ';
        }
      }, 300);
    }
  }

  function onTimerKeyUp() {
    if (timerHoldTimeout) clearTimeout(timerHoldTimeout);
    if (timerState === 'ready') {
      startTimer();
    } else if (timerState === 'holding') {
      resetTimerToIdle();
    }
  }

  function startTimer() {
    timerState = 'running';
    timerStartTime = Date.now();

    const timerBox = document.getElementById('trainer-timer-box');
    const timerHint = document.getElementById('trainer-timer-hint');
    if (timerBox) timerBox.className = 'trainer-timer-wrapper running';
    if (timerHint) timerHint.textContent = 'Đang giải... Bấm SPACE để dừng';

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

    const finalSec = (Date.now() - timerStartTime) / 1000;
    const timerBox = document.getElementById('trainer-timer-box');
    const timerHint = document.getElementById('trainer-timer-hint');
    const display = document.getElementById('trainer-timer-display');

    if (timerBox) timerBox.className = 'trainer-timer-wrapper stopped';
    if (display) display.textContent = finalSec.toFixed(2);
    if (timerHint) timerHint.textContent = 'Bấm [N] để sang case tiếp hoặc giữ SPACE để solve lại';

    trainerSolves.push(finalSec);
    if (progress.bestTime === null || finalSec < progress.bestTime) {
      progress.bestTime = finalSec;
      saveProgress();
    }
    updateTrainerStatsDisplay();
  }

  function updateTrainerStatsDisplay() {
    const countEl = document.getElementById('trainer-stat-count');
    const bestEl = document.getElementById('trainer-stat-best');
    const ao5El = document.getElementById('trainer-stat-ao5');
    const streakEl = document.getElementById('trainer-stat-streak');

    if (countEl) countEl.textContent = String(trainerSolves.length);
    if (bestEl) bestEl.textContent = progress.bestTime !== null ? `${progress.bestTime.toFixed(2)}s` : '—';
    if (streakEl) streakEl.textContent = String(trainerSolves.length);

    if (ao5El) {
      if (trainerSolves.length >= 5) {
        const last5 = trainerSolves.slice(-5).sort((a, b) => a - b);
        const avg = (last5[1] + last5[2] + last5[3]) / 3;
        ao5El.textContent = `${avg.toFixed(2)}s`;
      } else {
        ao5El.textContent = '—';
      }
    }
  }

  function updateStatsSummary() {
    const allZBLL = getAllZBLLCases();
    const learnedCount = allZBLL.filter(c => isLearned(c.id)).length;

    const totalEl = document.getElementById('stat-total-learned');
    const streakEl = document.getElementById('stat-study-streak');
    const bestEl = document.getElementById('stat-best-time');
    const accEl = document.getElementById('stat-accuracy');

    if (totalEl) totalEl.textContent = String(learnedCount);
    if (streakEl) streakEl.textContent = String(progress.streak || 0);
    if (bestEl) bestEl.textContent = progress.bestTime !== null ? `${progress.bestTime.toFixed(2)}s` : '—';
    if (accEl) {
      const pct = allZBLL.length ? Math.round((learnedCount / allZBLL.length) * 100) : 0;
      accEl.textContent = `${pct}%`;
    }

    ['T', 'U', 'L', 'H', 'Pi', 'S', 'AS'].forEach(sub => {
      const subCases = allZBLL.filter(c => (c._subset || '').toLowerCase() === sub.toLowerCase());
      const subLearned = subCases.filter(c => isLearned(c.id)).length;
      const pct = subCases.length ? Math.round((subLearned / subCases.length) * 100) : 0;

      const textEl = document.querySelector(`.progress-percent[data-subset="${sub}"]`);
      const barEl = document.querySelector(`.progress-bar-fill[data-subset="${sub}"]`);
      if (textEl) textEl.textContent = `${pct}%`;
      if (barEl) barEl.style.width = `${pct}%`;
    });
  }

  function renderStats() {
    updateStatsSummary();
  }

  document.addEventListener('DOMContentLoaded', () => {
    loadProgress();

    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-tab');
        if (tab) switchTab(tab);
      });
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      let timer;
      searchInput.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
          searchQuery = searchInput.value.trim();
          if (currentTab === 'zbll') renderZBLLCards();
          else if (currentTab === 'zbls') renderZBLSCards();
        }, 200);
      });
    }

    document.getElementById('detail-close-btn')?.addEventListener('click', closeCaseDetail);
    document.getElementById('detail-overlay')?.addEventListener('click', closeCaseDetail);
    document.getElementById('detail-prev-btn')?.addEventListener('click', () => navigateDetail(-1));
    document.getElementById('detail-next-btn')?.addEventListener('click', () => navigateDetail(1));

    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.code === 'Space' && currentTab === 'practice') {
        e.preventDefault();
        if (!e.repeat) onTimerKeyDown();
      } else if (e.key.toLowerCase() === 's' && currentTab === 'practice') {
        revealPracticeSolution();
      } else if (e.key.toLowerCase() === 'n' && currentTab === 'practice') {
        nextPracticeCase();
      } else if (e.key === 'Escape') {
        closeCaseDetail();
      }
    });

    document.addEventListener('keyup', (e) => {
      if (e.code === 'Space' && currentTab === 'practice') {
        e.preventDefault();
        onTimerKeyUp();
      }
    });

    setupZBLLFilters();
    setupZBLSFilters();
    switchTab('zbll');
  });
})();
