/* ============================================================
   APP — UI WIRING
   ============================================================ */
(function () {
  const input = document.getElementById('input');
  const stats = document.getElementById('stats');
  const output = document.getElementById('output');
  const benchMeta = document.getElementById('benchMeta');
  const footMeta = document.getElementById('footMeta');

  // ---------- Logos ----------
  const LOGO = {
    gemini: `<svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vlogo-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4796E3"/>
          <stop offset="40%" stop-color="#9168C0"/>
          <stop offset="70%" stop-color="#BB6ACA"/>
          <stop offset="100%" stop-color="#F19F5C"/>
        </linearGradient>
      </defs>
      <path d="M12 0 C12 6 18 12 24 12 C18 12 12 18 12 24 C12 18 6 12 0 12 C6 12 12 6 12 0 Z" fill="url(#vlogo-g)"/>
    </svg>`,
    chatgpt: `<svg width="26" height="26" viewBox="0 0 41 41" xmlns="http://www.w3.org/2000/svg">
      <path fill="#10A37F" d="M37.532 16.87a9.963 9.963 0 0 0-.856-8.184 10.078 10.078 0 0 0-10.855-4.835A9.964 9.964 0 0 0 18.306.5a10.079 10.079 0 0 0-9.612 6.977 9.967 9.967 0 0 0-6.665 4.832 10.08 10.08 0 0 0 1.24 11.815 9.965 9.965 0 0 0 .856 8.185 10.079 10.079 0 0 0 10.855 4.835 9.965 9.965 0 0 0 7.516 3.35 10.078 10.078 0 0 0 9.617-6.981 9.967 9.967 0 0 0 6.665-4.833 10.079 10.079 0 0 0-1.245-11.81zM22.498 37.886a7.474 7.474 0 0 1-4.799-1.735c.061-.033.168-.091.237-.134l7.964-4.6a1.294 1.294 0 0 0 .655-1.134v-11.23l3.366 1.945a.12.12 0 0 1 .066.092v9.299a7.508 7.508 0 0 1-7.49 7.496zM6.392 31.006a7.471 7.471 0 0 1-.894-5.023c.06.036.162.099.237.141l7.964 4.6a1.297 1.297 0 0 0 1.308 0l9.724-5.614v3.888a.12.12 0 0 1-.048.103l-8.051 4.649a7.504 7.504 0 0 1-10.24-2.744zM4.297 13.62A7.469 7.469 0 0 1 8.2 10.333c0 .068-.004.19-.004.274v9.201a1.294 1.294 0 0 0 .654 1.132l9.723 5.614-3.366 1.946a.12.12 0 0 1-.114.01L7.04 23.856a7.504 7.504 0 0 1-2.743-10.237zm27.658 6.437-9.724-5.615 3.367-1.945a.121.121 0 0 1 .113-.01l8.052 4.648a7.498 7.498 0 0 1-1.158 13.523v-9.476a1.293 1.293 0 0 0-.65-1.125zm3.35-5.043c-.059-.037-.162-.099-.236-.141l-7.965-4.6a1.298 1.298 0 0 0-1.308 0l-9.723 5.614v-3.888a.12.12 0 0 1 .048-.103l8.05-4.645a7.497 7.497 0 0 1 11.135 7.763zm-21.063 6.929-3.367-1.945a.12.12 0 0 1-.065-.092v-9.299a7.497 7.497 0 0 1 12.293-5.756 6.94 6.94 0 0 0-.236.134l-7.965 4.6a1.294 1.294 0 0 0-.654 1.132l-.005 11.226zm1.829-3.943 4.33-2.501 4.332 2.5v5l-4.331 2.5-4.331-2.5z"/>
    </svg>`,
    other: `<svg width="28" height="28" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3.5" fill="#c8956f"/>
      <circle cx="12" cy="12" r="8" fill="none" stroke="#c8956f" stroke-width="1.2" stroke-dasharray="2 3" opacity="0.8"/>
    </svg>`,
  };

  const LABEL = {
    gemini: { name: 'Gemini', org: 'GOOGLE DEEPMIND' },
    chatgpt: { name: 'ChatGPT', org: 'OPENAI' },
    other: { name: 'Other', org: 'HUMAN · OTHER LLM · UNCLASSIFIED' },
  };

  // ---------- Stats below input ----------
  function updateStats() {
    const t = input.value;
    const words = t.trim() ? t.trim().split(/\s+/).length : 0;
    stats.textContent = `${words} words · ${t.length} chars`;
  }
  input.addEventListener('input', updateStats);

  document.getElementById('clear').addEventListener('click', () => {
    input.value = '';
    updateStats();
    renderEmpty();
  });

  document.getElementById('analyze').addEventListener('click', runAnalysis);

  // Allow Cmd/Ctrl+Enter shortcut
  input.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') runAnalysis();
  });

  function runAnalysis() {
    const result = window.CLASSIFIER.classify(input.value);
    if (!result) {
      output.innerHTML = `<div class="verdict-empty" style="color: var(--accent-warn)">
        Need more text<div class="hint">PROVIDE AT LEAST 20 CHARACTERS</div></div>`;
      return;
    }
    renderResult(result);
  }

  function renderEmpty() {
    output.innerHTML = `
      <div class="verdict-empty">
        Awaiting<br>analysis…
        <div class="hint">PASTE TEXT · CLICK ANALYZE</div>
      </div>`;
  }

  // Map confidence to a qualitative strength
  function strengthLabel(conf) {
    if (conf >= 0.85) return 'HIGH CONFIDENCE';
    if (conf >= 0.65) return 'MODERATE CONFIDENCE';
    if (conf >= 0.5) return 'LOW CONFIDENCE';
    return 'VERY LOW CONFIDENCE';
  }

  function renderResult(r) {
    const { verdict, confidence, probabilities, triggered } = r;
    const pct = (confidence * 100).toFixed(1);

    // Probability distribution (sorted: winner first)
    const probsSorted = [
      { key: 'gemini', value: probabilities.gemini },
      { key: 'chatgpt', value: probabilities.chatgpt },
      { key: 'other', value: probabilities.other },
    ].sort((a, b) => b.value - a.value);

    const probHtml = probsSorted.map((p) => `
      <div class="prob-row${p.key === verdict ? '' : ' dim'}">
        <div class="prob-name">${LABEL[p.key].name}</div>
        <div class="prob-bar">
          <div class="prob-fill ${p.key}" style="width: ${(p.value * 100).toFixed(1)}%"></div>
        </div>
        <div class="prob-pct">${(p.value * 100).toFixed(1)}%</div>
      </div>
    `).join('');

    // Group triggered features by class
    const byClass = { gemini: [], chatgpt: [], other: [] };
    for (const f of triggered) byClass[f.side].push(f);

    let evidenceHtml = '';
    const order = [verdict, ...['gemini', 'chatgpt', 'other'].filter((c) => c !== verdict)];
    let totalSignals = 0;
    for (const cls of order) {
      const items = byClass[cls];
      if (!items.length) continue;
      totalSignals += items.length;
      const groupName = LABEL[cls].name.toUpperCase() + ' SIGNALS';
      const featList = items
        .map((f) => `
          <div class="feature">
            <div>
              <div class="feature-name">${f.label}</div>
            </div>
            <div class="feature-score score-${cls}">+${f.score.toFixed(2)}</div>
          </div>`)
        .join('');
      evidenceHtml += `
        <div class="feature-group">
          <div class="feature-group-head ${cls}">${groupName} · ${items.length}</div>
          ${featList}
        </div>`;
    }

    // For 'other', mention if we used baseline boost
    if (verdict === 'other' && r.rawScores.otherBaseline > 0.1 && byClass.other.length === 0) {
      evidenceHtml = `
        <div class="feature-group">
          <div class="feature-group-head other">OTHER SIGNALS · INFERRED</div>
          <div class="feature">
            <div>
              <div class="feature-name">Absence of LLM markers</div>
            </div>
            <div class="feature-score score-other">+${r.rawScores.otherBaseline.toFixed(2)}</div>
          </div>
        </div>` + evidenceHtml;
    }

    if (totalSignals === 0 && r.rawScores.otherBaseline === 0) {
      evidenceHtml = `<div style="color: var(--text-3); font-size: 12px; font-family: 'JetBrains Mono', monospace; padding: 12px 0;">
        No strong signals detected — verdict is low-confidence.</div>`;
    }

    const headEm = verdict === 'other' ? '' : 'em';

    // Build full diagnostic — every feature, fired or not, grouped by class
    const allByClass = { gemini: [], chatgpt: [], other: [] };
    for (const f of window.FEATURES) {
      const fired = triggered.find((t) => t.id === f.id);
      allByClass[f.side].push({ ...f, score: fired ? fired.score : 0, fired: !!fired });
    }
    const diagGroups = ['gemini', 'chatgpt', 'other'].map((cls) => {
      const items = allByClass[cls];
      const fired = items.filter((i) => i.fired).length;
      const rows = items.map((f) => `
        <div class="diag-row${f.fired ? ' fired' : ''}">
          <span class="diag-mark">${f.fired ? '✓' : '·'}</span>
          <span class="diag-name">${f.label}</span>
          <span class="diag-score">${f.fired ? '+' + f.score.toFixed(2) : '—'}</span>
        </div>`).join('');
      return `
        <div class="diag-group">
          <div class="diag-group-head ${cls}">${LABEL[cls].name.toUpperCase()} · ${fired}/${items.length} fired · raw ${r.rawScores[cls].toFixed(2)}</div>
          ${rows}
        </div>`;
    }).join('');

    const debugPayload = JSON.stringify({
      verdict,
      probabilities: r.probabilities,
      rawScores: r.rawScores,
      triggered: triggered.map((t) => ({ id: t.id, side: t.side, score: t.score })),
      textLength: input.value.length,
      wordCount: input.value.trim().split(/\s+/).length,
    }, null, 2);

    output.innerHTML = `
      <div class="verdict">
        <div class="verdict-head">
          <div class="verdict-logo">${LOGO[verdict]}</div>
          <div>
            <div class="verdict-name">${headEm ? `<em>${LABEL[verdict].name}</em>` : LABEL[verdict].name}</div>
            <div class="verdict-org">${LABEL[verdict].org}</div>
          </div>
        </div>

        <div class="confidence-block">
          <div class="conf-row">
            <div>
              <div class="conf-label">CONFIDENCE</div>
              <div class="conf-strength">${strengthLabel(confidence)}</div>
            </div>
            <div class="conf-val">${pct}<span style="font-size: 18px; color: var(--text-3);">%</span></div>
          </div>

          <div class="prob-dist">
            ${probHtml}
          </div>
        </div>

        <div class="features">
          <div class="panel-label" style="margin-bottom: 6px;">
            <span class="num">EVIDENCE</span> ${triggered.length} signal${triggered.length === 1 ? '' : 's'} fired
          </div>
          ${evidenceHtml}
        </div>

        <details class="diagnostic">
          <summary>
            <span class="diag-summary-label">FULL DIAGNOSTIC</span>
            <span class="diag-summary-hint">all 30 features · raw scores · baseline</span>
          </summary>
          <div class="diag-body">
            <div class="diag-rawscores">
              <div><span>Gemini features</span><span>+${r.rawScores.gemini.toFixed(2)}</span></div>
              <div><span>ChatGPT features</span><span>+${r.rawScores.chatgpt.toFixed(2)}</span></div>
              <div><span>Other features</span><span>+${(r.rawScores.other - r.rawScores.otherBaseline).toFixed(2)}</span></div>
              <div><span>Other baseline boost</span><span>+${r.rawScores.otherBaseline.toFixed(2)}</span></div>
            </div>
            ${diagGroups}
            <button class="btn btn-ghost diag-copy" data-payload='${debugPayload.replace(/'/g, "&#39;")}'>
              Copy debug payload
            </button>
          </div>
        </details>
      </div>`;

    // Wire up the copy-debug button
    const copyBtn = output.querySelector('.diag-copy');
    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(debugPayload);
          copyBtn.textContent = '✓ Copied to clipboard';
          setTimeout(() => { copyBtn.textContent = 'Copy debug payload'; }, 2000);
        } catch {
          copyBtn.textContent = 'Copy failed — select manually';
        }
      });
    }
  }

  // ---------- Run benchmark on load ----------
  function runBenchmark() {
    if (!window.CLASSIFIER || !window.SAMPLES) return;
    const b = window.CLASSIFIER.benchmark();
    if (!b) return;
    const acc = (b.accuracy * 100).toFixed(1);
    benchMeta.innerHTML = `BENCHMARK · <span class="ok">${acc}% ACCURACY</span> ON ${b.total} INTERNAL SAMPLES`;
    footMeta.textContent = `3-CLASS HEURISTIC · ${window.FEATURES.length} FEATURES · ${b.total}-SAMPLE BENCHMARK · ${acc}% ACC`;
  }

  // Initialize
  updateStats();
  runBenchmark();
})();
