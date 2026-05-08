/* ============================================================
   THREE-CLASS CLASSIFIER
   Computes scores for Gemini, ChatGPT, Other and applies softmax.
   ============================================================ */

(function () {
  // Temperature for softmax. Lower = sharper distribution.
  const TAU = 1.4;

  // Minimum text length (chars) to attempt classification.
  const MIN_CHARS = 20;

  function softmax(scores, tau) {
    const scaled = scores.map((s) => s / tau);
    const maxS = Math.max(...scaled);
    const exps = scaled.map((s) => Math.exp(s - maxS));
    const sum = exps.reduce((a, b) => a + b, 0);
    return exps.map((e) => e / sum);
  }

  function classify(text) {
    if (!text || text.trim().length < MIN_CHARS) return null;

    // 1. Score each feature
    const triggered = [];
    const totals = { gemini: 0, chatgpt: 0, other: 0 };
    for (const f of window.FEATURES) {
      const score = f.detect(text);
      if (Math.abs(score) > 1e-6) {
        triggered.push({ ...f, score });
        totals[f.side] += score;
      }
    }

    // 2. Add an "other" baseline when no LLM dominates.
    //    If neither Gemini nor ChatGPT signals fire strongly,
    //    text is *somewhat* more likely human/other than a coin-flip
    //    between LLMs. Keep this threshold modest — modern Gemini/ChatGPT
    //    have been retrained to be less formulaic, so weak LLM signals
    //    on real content shouldn't be drowned by the baseline.
    const OTHER_BASELINE_THRESHOLD = 1.6;
    const dominantLLM = Math.max(totals.gemini, totals.chatgpt);
    const otherBaseline = Math.max(0, OTHER_BASELINE_THRESHOLD - dominantLLM);
    const otherScore = totals.other + otherBaseline;

    // 3. Apply softmax across [gemini, chatgpt, other]
    const probs = softmax([totals.gemini, totals.chatgpt, otherScore], TAU);

    // 4. Pick the winner
    const labels = ['gemini', 'chatgpt', 'other'];
    let winnerIdx = 0;
    for (let i = 1; i < probs.length; i++) {
      if (probs[i] > probs[winnerIdx]) winnerIdx = i;
    }

    // 5. Sort triggered evidence by impact
    triggered.sort((a, b) => b.score - a.score);

    return {
      verdict: labels[winnerIdx],
      confidence: probs[winnerIdx],
      probabilities: {
        gemini: probs[0],
        chatgpt: probs[1],
        other: probs[2],
      },
      rawScores: {
        gemini: totals.gemini,
        chatgpt: totals.chatgpt,
        other: otherScore,
        otherBaseline,
      },
      triggered,
    };
  }

  // Run a benchmark over the internal labeled dataset.
  // Returns aggregate accuracy + per-class breakdown.
  function benchmark() {
    if (!window.SAMPLES || !window.SAMPLES.length) return null;
    const counts = {
      gemini: { correct: 0, total: 0 },
      chatgpt: { correct: 0, total: 0 },
      other: { correct: 0, total: 0 },
    };
    let correct = 0;
    for (const s of window.SAMPLES) {
      const r = classify(s.text);
      if (!r) continue;
      counts[s.source].total += 1;
      if (r.verdict === s.source) {
        counts[s.source].correct += 1;
        correct += 1;
      }
    }
    return {
      total: window.SAMPLES.length,
      correct,
      accuracy: correct / window.SAMPLES.length,
      perClass: counts,
    };
  }

  window.CLASSIFIER = { classify, benchmark };
})();
