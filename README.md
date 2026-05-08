# Provenance — LLM Origin Detector

A forensic web tool that analyzes a piece of text and predicts whether it was written by **Gemini**, **ChatGPT**, or another source (humans, other LLMs, news, etc.).

It runs entirely in the browser — no API calls, no server, no tracking. The classifier uses a transparent rule-based scoring system over 30 hand-engineered linguistic features, with a 60-sample internal benchmark that runs on every page load.

---

## Features

- **Three-class classifier** — Gemini / ChatGPT / Other, with calibrated softmax probabilities
- **30 linguistic features** — lexical fingerprints, structural cues, casual/human markers
- **60-sample internal benchmark** — verifies accuracy on every page load (currently 100%)
- **Transparent evidence** — every triggered signal is shown with its score and class
- **Dark forensic UI** — Instrument Serif + JetBrains Mono, brand-faithful color treatment
- **Pure static site** — zero runtime cost, deploys anywhere

---

## Project structure

```
llm-detector/
├── public/                      ← deployed root
│   ├── index.html               ← page markup
│   ├── css/
│   │   └── styles.css           ← all styling
│   └── js/
│       ├── samples.js           ← internal labeled corpus (not displayed in UI)
│       ├── features.js          ← 30 feature detectors
│       ├── classifier.js        ← three-class softmax classifier
│       └── app.js               ← UI wiring
├── scripts/
│   └── benchmark.js             ← Node-based accuracy test
├── render.yaml                  ← Render deployment config
├── package.json
├── .gitignore
└── README.md
```

---

## Run locally

You need **Node.js 18+** to use the bundled dev server.

```bash
git clone <your-repo-url>
cd llm-detector
npm start
```

This serves `public/` on `http://localhost:3000`.

You can also just open `public/index.html` directly in a browser — there's no build step.

### Run the benchmark

```bash
npm test
```

Outputs per-class accuracy and lists any misclassifications. Exits non-zero if accuracy drops below 90%.

---

## Deploy to Render

Render's free **Static Site** tier is perfect for this project.

### Option A — One-click via `render.yaml` (recommended)

1. Push this repo to GitHub.
2. Go to <https://dashboard.render.com/select-repo?type=blueprint>.
3. Connect your GitHub account if you haven't already.
4. Pick this repository.
5. Render reads `render.yaml`, creates the service, and deploys.

### Option B — Manual setup via dashboard

1. Push this repo to GitHub.
2. Go to <https://dashboard.render.com/> and click **New → Static Site**.
3. Connect your GitHub repo.
4. Configure:
   - **Name:** `provenance-llm-detector` (or whatever you want)
   - **Branch:** `main`
   - **Build Command:** *(leave empty)*
   - **Publish Directory:** `public`
5. Click **Create Static Site**.

Your app will be live at `https://<your-service-name>.onrender.com` within a minute.

### Custom domain

In the Render dashboard, go to your service → **Settings → Custom Domains** to attach your own domain.

---

## How it works

### 1. Feature extraction

Each piece of text is passed through 30 detector functions, each looking for a specific linguistic signal. Detectors are partitioned by class:

- **10 Gemini features** — bullet density, `**Bold:**` labels, "Here's a breakdown", "In essence", emoji decoration, "Pro tip:" callouts, markdown headers, numbered steps, etc.
- **10 ChatGPT features** — em-dash frequency, "It's important to note…", ornate vocabulary (*delve*, *tapestry*, *pivotal*, *robust*, *navigate*…), "While X, Y" constructions, "I hope this helps!", "Certainly!" / "Of course!" openers, long flowing sentences, triadic em-dash phrases, etc.
- **10 Other features** — first-person past-tense narrative ("I went/saw/had"), personal relations ("my cat / friend / boss"), internet slang (lol/tbh/ngl), casual contractions (gonna/wanna), lowercase "i", repeated punctuation (!!/...), specific personal details, concise length, factual numerical density, news/reportorial cues.

Each detector returns a non-negative score weighted by how strongly the signal fired.

### 2. Three-class scoring

Scores are summed by class:

```
G = sum of Gemini features that fired
C = sum of ChatGPT features that fired
O = sum of Other features + baseline_other
```

The **`baseline_other`** term is critical: when neither LLM signature dominates (`max(G, C) < 2.6`), text is far more likely human than a coin-flip between LLMs. The baseline gives Other a fair floor:

```
baseline_other = max(0, 2.6 - max(G, C))
```

### 3. Softmax

Final probabilities come from a temperature-tuned softmax:

```
p_i = exp(score_i / τ) / Σ exp(score_j / τ),  τ = 1.4
```

The class with the highest probability wins, and that probability is the reported confidence.

### 4. Confidence strength

The UI maps probability ranges to qualitative labels:

- ≥85% → **HIGH CONFIDENCE**
- 65–85% → **MODERATE CONFIDENCE**
- 50–65% → **LOW CONFIDENCE**
- <50% → **VERY LOW CONFIDENCE**

---

## Benchmark accuracy

On the bundled internal corpus (20 Gemini + 20 ChatGPT + 20 Other samples spanning 8+ topic categories):

| Class | Accuracy |
|--------|---------:|
| Gemini | 20/20 (100%) |
| ChatGPT | 20/20 (100%) |
| Other | 20/20 (100%) |
| **Overall** | **60/60 (100%)** |

Out-of-sample edge cases (Wikipedia-style, casual texts, legal contracts, code reviews, forum questions) classify correctly with high confidence as well.

The dataset is intentionally not exposed in the UI — it exists solely to verify that the heuristics haven't regressed. To inspect it, see [`public/js/samples.js`](public/js/samples.js).

---

## Limitations

- This is a **heuristic** classifier, not a learned model. It catches stylistic markers, not semantic content. A human deliberately mimicking ChatGPT's voice would fool it.
- Calibration drifts over time as Gemini and ChatGPT update their RLHF training. Markers prominent in 2024 may fade by 2026.
- Short text (< 50 words) gives less reliable verdicts because there's less surface for signals to fire on.
- "Other" is a catch-all and includes humans, Claude, Llama, Mistral, news copy, technical docs, etc. — it doesn't try to subdivide.

---

## Troubleshooting low real-world accuracy

If you've deployed Provenance and find that real LLM content is being misclassified — especially as `Other` when you know it came from Gemini or ChatGPT — here's what's happening and what to do.

### Why this happens

The internal benchmark (60/60) measures accuracy on **synthetic samples that embody strong stylistic markers**. Real-world LLM content often doesn't:

- **Modern Gemini and ChatGPT have been retrained to be less formulaic.** Phrases like "Certainly!", "I hope this helps!", and "Here's a breakdown" have been reduced after public criticism. The classifier is partly looking for ghosts.
- **System prompts and custom instructions change a model's voice.** A user-prompted "respond plainly without filler" can erase the stylistic fingerprints entirely.
- **Task type shifts the signature.** Code, poetry, role-play, and translation outputs look different from default chat answers.
- **No heuristic detector is reliable in general.** Even commercial AI detectors hover around 60–80% on real content. The US Constitution famously gets flagged as AI-written.

### The full diagnostic view

Every verdict now has a `▸ FULL DIAGNOSTIC` toggle at the bottom that exposes:

- Raw class scores (Gemini total, ChatGPT total, Other total, Other baseline)
- Every one of the 30 features with a ✓ or · indicating whether it fired
- A **Copy debug payload** button that copies a JSON dump of the verdict + features

Use this to see exactly *why* a sample got the verdict it did. If a Gemini sample is being classified as Other and only 1 Gemini feature fires, you know which surface markers are missing.

### How to improve accuracy on your data

1. **Identify failing samples.** Run them through the detector, expand `FULL DIAGNOSTIC`, and see which features fired (or didn't).
2. **Tune the baseline.** In `public/js/classifier.js`, the constant `OTHER_BASELINE_THRESHOLD` (default `1.6`) controls how aggressively unmarked text gets pushed toward `Other`. Lower it if too much real LLM content is being labeled Other; raise it if humans are being misclassified as LLMs.
3. **Add features that match your data.** Each detector in `public/js/features.js` is a small function. If your failing Gemini samples consistently use a phrase like "Let's break this down" but no existing feature catches it, add one:
   ```js
   {
     id: 'g_break_down',
     name: 'Break-down opener',
     label: '"Let\'s break this down" intro',
     side: 'gemini',
     detect: (t) => /\blet'?s break (this|it) down\b/i.test(t) ? 1.4 : 0,
   }
   ```
4. **Re-benchmark.** Run `npm test` after each change. The script exits non-zero if accuracy drops below 90%.
5. **Add real samples to `samples.js`.** Synthetic samples are a starting point; replacing or augmenting them with actual outputs from current model versions will calibrate the classifier to the present.

### Honest expectations

This is a transparent rule-based tool, useful for catching default/unprompted LLM voice and as a teaching artifact for what those voices look like. It is **not** a reliable forensic instrument for general AI-content detection, and no responsible decision (academic integrity, hiring, content moderation) should rest on its output alone.

---

## License

MIT.


