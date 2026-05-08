/* ============================================================
   FEATURE DETECTORS
   Each feature inspects the text and returns a non-negative score.
   Features are partitioned by class: gemini, chatgpt, other.
   ============================================================ */

(function () {
  const tokens = (t) => t.trim().split(/\s+/).filter(Boolean);
  const sentences = (t) => t.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);

  window.FEATURES = [
    // ===========================================================
    // GEMINI-LEANING (10 features)
    // ===========================================================
    {
      id: 'g_bullets',
      name: 'Bullet density',
      label: 'Heavy bullet-point use',
      side: 'gemini',
      detect: (t) => {
        const lines = t.split('\n');
        const bullets = lines.filter((l) => /^\s*[\*\-•]\s/.test(l)).length;
        const ratio = lines.length ? bullets / lines.length : 0;
        return ratio > 0.15 ? Math.min(ratio * 4, 2.4) : 0;
      },
    },
    {
      id: 'g_bold_labels',
      name: 'Bold labels',
      label: '**Bold:** labels at start of points',
      side: 'gemini',
      detect: (t) => {
        const matches = (t.match(/\*\*[^*\n]{2,40}:?\*\*/g) || []).length;
        return matches >= 2 ? Math.min(matches * 0.45, 2.2) : 0;
      },
    },
    {
      id: 'g_breakdown',
      name: 'Breakdown phrasing',
      label: '"Here\'s a breakdown" / "Key takeaway"',
      side: 'gemini',
      detect: (t) =>
        /\b(here'?s? (a |the )?breakdown|here are the keys?|key takeaways?|the bottom line)\b/i.test(
          t
        )
          ? 1.6
          : 0,
    },
    {
      id: 'g_in_essence',
      name: 'In essence',
      label: '"In essence" / "In short" summary',
      side: 'gemini',
      detect: (t) => (/\bin essence\b/i.test(t) ? 1.0 : 0),
    },
    {
      id: 'g_eager_opener',
      name: 'Eager opener',
      label: '"Absolutely!" / "Sure!" / "Great question!"',
      side: 'gemini',
      detect: (t) =>
        /^\s*(absolutely!|great question!|sure!|of course! here)/i.test(t) ? 1.5 : 0,
    },
    {
      id: 'g_emoji',
      name: 'Decorative emoji',
      label: 'Emoji decoration (✨ 🔑 ⏰ 🐶)',
      side: 'gemini',
      detect: (t) => {
        const m = t.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}✨✅🔑⭐⏰🐶💰]/gu);
        return m && m.length > 0 ? Math.min(m.length * 0.7, 1.6) : 0;
      },
    },
    {
      id: 'g_callouts',
      name: 'Callout phrases',
      label: '"Pro tip:" / "Fun fact:" / "Bottom line:"',
      side: 'gemini',
      detect: (t) => {
        const m = (t.match(/\b(pro tip|fun fact|the bottom line|key takeaway|the finishing move|quick tip)\s*:/gi) || []).length;
        return m > 0 ? Math.min(m * 0.95, 1.8) : 0;
      },
    },
    {
      id: 'g_headers',
      name: 'Section headers',
      label: 'Bold or markdown section headers',
      side: 'gemini',
      detect: (t) => {
        const md = (t.match(/^#{2,4}\s+\S/gm) || []).length;
        const boldHead = (t.match(/^\*\*[^*\n]{3,40}:?\*\*\s*$/gm) || []).length;
        const total = md + boldHead;
        return total >= 2 ? Math.min(total * 0.5, 1.8) : 0;
      },
    },
    {
      id: 'g_short_punchy',
      name: 'Short punchy lines',
      label: 'Short, declarative bullet content',
      side: 'gemini',
      detect: (t) => {
        const lines = t.split('\n').filter((l) => /^\s*[\*\-•]\s/.test(l));
        if (lines.length < 3) return 0;
        const avgWords =
          lines.reduce((a, l) => a + tokens(l).length, 0) / lines.length;
        return avgWords < 12 ? Math.min((12 - avgWords) * 0.18, 1.2) : 0;
      },
    },
    {
      id: 'g_numbered_steps',
      name: 'Numbered steps',
      label: 'Numbered steps with bold leads',
      side: 'gemini',
      detect: (t) => {
        const m = (t.match(/^\s*\d+\.\s+\*\*/gm) || []).length;
        return m >= 2 ? Math.min(m * 0.6, 1.5) : 0;
      },
    },

    // ===========================================================
    // CHATGPT-LEANING (10 features)
    // ===========================================================
    {
      id: 'c_em_dash',
      name: 'Em-dash frequency',
      label: 'Frequent em-dashes (—)',
      side: 'chatgpt',
      detect: (t) => {
        const dashes = (t.match(/—/g) || []).length;
        const sents = Math.max(1, sentences(t).length);
        const ratio = dashes / sents;
        return ratio > 0.2 ? Math.min(ratio * 3.5, 2.2) : 0;
      },
    },
    {
      id: 'c_important_to_note',
      name: 'Important to note',
      label: '"It\'s important/worth to note"',
      side: 'chatgpt',
      detect: (t) => {
        const m = (t.match(/\b(it'?s (important|worth) (to note|noting|mentioning|highlighting)|it should be noted|it'?s worth (pointing out|emphasizing))\b/gi) || []).length;
        return m > 0 ? Math.min(m * 1.5, 2.6) : 0;
      },
    },
    {
      id: 'c_ornate_vocab',
      name: 'Ornate vocabulary',
      label: 'Words: delve, tapestry, pivotal, robust, navigate…',
      side: 'chatgpt',
      detect: (t) => {
        const words = [
          'delve', 'tapestry', 'pivotal', 'robust', 'navigate', 'leverage',
          'realm', 'landscape', 'elucidate', 'harness', 'forge', 'enigmatic',
          'intricate', 'profound', 'dividends', 'fabric of', 'in many ways',
          'underscore', 'underscores', 'fascinating', 'extraordinary', 'remarkable',
          'remarkably', 'meaningful', 'meaningfully', 'foundational', 'bedrock'
        ];
        let count = 0;
        const lower = t.toLowerCase();
        for (const w of words) {
          const re = new RegExp('\\b' + w.replace(/\s+/g, '\\s+') + '\\b', 'gi');
          const matches = lower.match(re);
          if (matches) count += matches.length;
        }
        return count >= 1 ? Math.min(count * 0.45, 2.6) : 0;
      },
    },
    {
      id: 'c_while_construction',
      name: 'While X, Y construction',
      label: 'Sentences starting with "While…"',
      side: 'chatgpt',
      detect: (t) => {
        const m = (t.match(/(^|\.\s+|—\s*)while\s+[a-z]/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.65, 1.8) : 0;
      },
    },
    {
      id: 'c_polite_closer',
      name: 'Polite closer',
      label: '"I hope this helps!" / "I hope this clarifies"',
      side: 'chatgpt',
      detect: (t) =>
        /\b(i hope (this|that) (helps|clarif|gives|illustr|offer|prov|frame)|hope (that|this) (helps|makes sense))/i.test(t) ? 1.8 : 0,
    },
    {
      id: 'c_certainly_opener',
      name: 'Certainly opener',
      label: '"Certainly!" opener',
      side: 'chatgpt',
      detect: (t) => (/^\s*certainly[!,.]/i.test(t) ? 1.6 : 0),
    },
    {
      id: 'c_long_sentences',
      name: 'Long flowing sentences',
      label: 'Long, flowing sentences (avg >24 words)',
      side: 'chatgpt',
      detect: (t) => {
        const ss = sentences(t);
        if (ss.length < 2) return 0;
        const avg = ss.reduce((a, s) => a + tokens(s).length, 0) / ss.length;
        return avg > 24 ? Math.min((avg - 24) * 0.13, 1.6) : 0;
      },
    },
    {
      id: 'c_of_course',
      name: 'Of course / happy to',
      label: '"Of course!" / "I\'d be happy to"',
      side: 'chatgpt',
      detect: (t) =>
        /^\s*of course[!,.]/i.test(t) || /\bi'?d be (happy|glad) to\b/i.test(t)
          ? 1.4
          : 0,
    },
    {
      id: 'c_let_me_know',
      name: '"Let me know" closer',
      label: '"Let me know if…" follow-up',
      side: 'chatgpt',
      detect: (t) =>
        /\blet me know if (you|there|i can|you'?d|you'?re)/i.test(t) ? 1.3 : 0,
    },
    {
      id: 'c_three_part_dash',
      name: 'Triadic em-dash phrases',
      label: 'Em-dash followed by three-part list',
      side: 'chatgpt',
      detect: (t) => {
        const m = (t.match(/—\s*[a-z][^—.]{4,80},[^—.]{4,80},\s*and\s+[^—.]{4,80}/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.9, 1.6) : 0;
      },
    },

    // ===========================================================
    // OTHER-LEANING (10 features) — human writing, casual, news, technical
    // ===========================================================
    {
      id: 'o_first_person_narrative',
      name: 'Personal narrative',
      label: 'First-person past-tense ("I went/saw/had")',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\b(i|we)\s+(went|saw|was|were|did|had|got|met|made|told|bought|tried|ran|ate|gave|took|knew|felt|thought|said|asked|moved|started|finished|forgot|remembered)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.6, 2.2) : 0;
      },
    },
    {
      id: 'o_personal_relations',
      name: 'Personal relations',
      label: '"my friend / cat / mom / boss…"',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\bmy\s+(cat|dog|friend|brother|sister|mom|mum|dad|husband|wife|boss|kid|son|daughter|partner|girlfriend|boyfriend|neighbor|neighbour|landlord|coworker|coffee|car|apartment|house)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.7, 1.8) : 0;
      },
    },
    {
      id: 'o_internet_slang',
      name: 'Internet slang',
      label: 'Slang (lol, tbh, ngl, idk, lmao…)',
      side: 'other',
      detect: (t) => {
        const slang = ['lol', 'lmao', 'lmfao', 'tbh', 'ngl', 'idk', 'smh', 'fr', 'omg', 'wtf', 'imo', 'imho', 'tldr', 'tbf', 'ftw', 'rofl', 'ig', 'nvm'];
        let count = 0;
        const lower = ' ' + t.toLowerCase() + ' ';
        for (const s of slang) {
          const re = new RegExp('[\\s.,!?]' + s + '[\\s.,!?]', 'g');
          const m = lower.match(re);
          if (m) count += m.length;
        }
        return count >= 1 ? Math.min(count * 0.9, 2.4) : 0;
      },
    },
    {
      id: 'o_casual_contractions',
      name: 'Casual contractions',
      label: 'gonna / wanna / gotta / kinda',
      side: 'other',
      detect: (t) => {
        const m = (t.match(/\b(gonna|wanna|gotta|kinda|sorta|dunno|ya|yea|nah|aint)\b/gi) || []).length;
        return m >= 1 ? Math.min(m * 0.7, 1.8) : 0;
      },
    },
    {
      id: 'o_lowercase_i',
      name: 'Lowercase "i"',
      label: 'Lowercase "i" used as pronoun',
      side: 'other',
      detect: (t) => {
        // Only match standalone lowercase 'i' as pronoun, not as part of a word
        const m = (t.match(/(^|[\s,])(i)([\s']|'m\b|'ve\b|'ll\b|'d\b)/g) || []).length;
        // Filter out cases where it's the start of a sentence (uppercase expected)
        return m >= 2 ? Math.min(m * 0.4, 1.8) : 0;
      },
    },
    {
      id: 'o_casual_punct',
      name: 'Casual punctuation',
      label: 'Repeated !!, ??, … or trailing dots',
      side: 'other',
      detect: (t) => {
        let score = 0;
        if (/[!?]{2,}/.test(t)) score += 0.6;
        if (/\.{3,}/.test(t)) score += 0.4;
        if (/\b\w+\.\.\s/.test(t)) score += 0.3;
        return Math.min(score, 1.4);
      },
    },
    {
      id: 'o_specific_personal',
      name: 'Specific personal details',
      label: 'Specific ages, dates, or named places',
      side: 'other',
      detect: (t) => {
        let score = 0;
        if (/\bin (19|20)\d{2}\b/.test(t)) score += 0.6;
        if (/\b(yesterday|last week|last night|this morning|tonight|tomorrow)\b/i.test(t)) score += 0.5;
        if (/\b(twenty-?\w+|thirty-?\w+|i'?m\s+\d+|he'?s\s+\d+|she'?s\s+\d+)\b/i.test(t)) score += 0.6;
        return Math.min(score, 1.6);
      },
    },
    {
      id: 'o_short_response',
      name: 'Concise response',
      label: 'Short overall length (LLMs trend wordy)',
      side: 'other',
      detect: (t) => {
        const w = tokens(t).length;
        if (w < 25) return 1.0;
        if (w < 45) return 0.5;
        return 0;
      },
    },
    {
      id: 'o_factual_density',
      name: 'Hard factual density',
      label: 'Specific numbers/percentages/statistics',
      side: 'other',
      detect: (t) => {
        const numbers = (t.match(/\b\d+(\.\d+)?%?\b/g) || []).length;
        const w = tokens(t).length;
        const ratio = w > 0 ? numbers / w : 0;
        // News and technical writing often has dense factual numbers
        return ratio > 0.04 ? Math.min(ratio * 14, 1.4) : 0;
      },
    },
    {
      id: 'o_formal_news',
      name: 'News/formal markers',
      label: 'Reportorial cues ("according to", "reported")',
      side: 'other',
      detect: (t) => {
        let s = 0;
        if (/\baccording to\b/i.test(t)) s += 0.5;
        if (/\b(reported|announced|confirmed|stated|told reporters)\b/i.test(t)) s += 0.6;
        if (/\b(officials|authorities|spokesperson|chair|chief executive)\b/i.test(t)) s += 0.4;
        if (/\b(Wednesday|Thursday|Friday|Monday|Tuesday|Saturday|Sunday)\b/.test(t)) s += 0.3;
        return Math.min(s, 1.8);
      },
    },
  ];
})();
