#!/usr/bin/env node
/**
 * Benchmark the classifier against the internal labeled corpus.
 * Run with: npm test
 */

const path = require('path');

// Stub a minimal `window` so the browser-style scripts attach to it
global.window = {};

require(path.join(__dirname, '..', 'public', 'js', 'samples.js'));
require(path.join(__dirname, '..', 'public', 'js', 'features.js'));
require(path.join(__dirname, '..', 'public', 'js', 'classifier.js'));

const { SAMPLES, FEATURES, CLASSIFIER } = global.window;

console.log('═'.repeat(64));
console.log('  PROVENANCE — Classifier Benchmark');
console.log('═'.repeat(64));
console.log(`  Features:  ${FEATURES.length}`);
console.log(`  Samples:   ${SAMPLES.length}`);
console.log('─'.repeat(64));

const result = CLASSIFIER.benchmark();
console.log(`  Overall:   ${result.correct}/${result.total} (${(result.accuracy * 100).toFixed(1)}%)`);
console.log('');
for (const [cls, c] of Object.entries(result.perClass)) {
  const pct = c.total ? (c.correct / c.total * 100).toFixed(1) : 'n/a';
  console.log(`  ${cls.padEnd(8)}   ${c.correct}/${c.total} (${pct}%)`);
}
console.log('─'.repeat(64));

// List any misclassifications
const misses = [];
for (const s of SAMPLES) {
  const r = CLASSIFIER.classify(s.text);
  if (r.verdict !== s.source) {
    misses.push({ id: s.id, expected: s.source, got: r.verdict, conf: r.confidence });
  }
}
if (misses.length === 0) {
  console.log('  ✓ No misclassifications.');
} else {
  console.log(`  ✗ ${misses.length} misclassification(s):`);
  for (const m of misses) {
    console.log(`    ${m.id}  expected=${m.expected}  got=${m.got}  conf=${(m.conf * 100).toFixed(1)}%`);
  }
}
console.log('═'.repeat(64));

// Exit non-zero if accuracy drops below 90%
process.exit(result.accuracy < 0.9 ? 1 : 0);
