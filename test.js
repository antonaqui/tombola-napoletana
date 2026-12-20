// Run: node test.js — checks the logic scripts embedded in index.html and cartelle.html.
const assert = require('assert');
const logic = f => require('fs').readFileSync(__dirname + '/' + f, 'utf8').match(/<script id="logic">([\s\S]*?)<\/script>/)[1];
const T = new Function(logic('index.html') + '; return { SMORFIA, TRADUZIONI, vinciteTabellone, operazione, drawNumber, resetGame, drawn: () => drawn };')();
T.makeSeries = new Function(logic('cartelle.html') + '; return makeSeries;')();

assert.strictEqual(T.SMORFIA.length, 91);
assert(T.SMORFIA.slice(1).every(s => s), 'every number has a meaning');
assert.strictEqual(T.SMORFIA[4], "'O puorco");
for (const l of ['en', 'fr', 'es', 'de']) assert(T.TRADUZIONI[l].length === 91 && T.TRADUZIONI[l].slice(1).every(s => s), 'translation ' + l);

const V = T.vinciteTabellone;
assert.deepStrictEqual(V([1, 2], 0), [[1, 2, 3, 4, 5]], 'ambo on a row');
assert.deepStrictEqual(V([5, 6], 0), [], 'two halves of the board are different cards');
assert.deepStrictEqual(V([1, 11], 0), [], 'different rows');
assert.deepStrictEqual(V([16, 17, 18], 1), [[16, 17, 18, 19, 20]], 'terno');
assert.deepStrictEqual(V([16, 17, 18], 2), [], 'no quaterna yet');
const blocco = [6, 7, 8, 9, 10, 16, 17, 18, 19, 20, 26, 27, 28, 29, 30];
assert.deepStrictEqual(V(blocco, 4), [blocco], 'tombola on block 2');
assert.deepStrictEqual(V(blocco.slice(1), 4), [], 'no tombola with 14');
assert.deepStrictEqual(V([81, 82, 83, 84, 85], 3), [[81, 82, 83, 84, 85]], 'cinquina last row');

// tombola matematica: ogni operazione deve dare esattamente n, con divisioni esatte
const calcola = e => Function('return ' + e.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/(\d+)²/g, '($1**2)'))();
for (let liv = 0; liv < 3; liv++) for (let n = 1; n <= 90; n++) for (let k = 0; k < 30; k++) {
  const e = T.operazione(n, liv);
  assert.strictEqual(calcola(e), n, `${e} != ${n}`);
  assert(!/-\d|\b0\b/.test(e.replace(/ − /g, '')), `no negatives or zero: ${e}`);
}

const seen = new Set();
for (let i = 0; i < 90; i++) seen.add(T.drawNumber());
assert(seen.size === 90 && [...seen].every(n => n >= 1 && n <= 90));
assert.strictEqual(T.drawNumber(), null);
T.resetGame();
assert.strictEqual(T.drawn().length, 0);

for (let t = 0; t < 200; t++) {
  const s = T.makeSeries();
  const all = s.flat(2).filter(n => n);
  assert(s.length === 6 && all.length === 90 && new Set(all).size === 90);
  s.forEach(c => {
    assert.strictEqual(c.length, 3);
    c.forEach(r => { assert.strictEqual(r.length, 9); assert.strictEqual(r.filter(n => n).length, 5); });
    for (let k = 0; k < 9; k++) {
      const col = c.map(r => r[k]).filter(n => n);
      assert(col.length >= 1 && col.every(n => Math.floor((n - 1) / 10) === k), 'column decade');
      assert(col.every((n, i) => !i || n > col[i - 1]), 'column ascending');
    }
  });
}
console.log('SELFTEST OK');
