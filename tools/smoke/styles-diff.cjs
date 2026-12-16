// Compare two <label>-styles.json files from smoke.mjs.
// Usage: node tools/smoke/styles-diff.cjs <a-styles.json> <b-styles.json> [maxLines]
// Exit code 1 when any element present in both differs in a colour property.
const [a, b] = [require(require('path').resolve(process.argv[2])), require(require('path').resolve(process.argv[3]))];
const max = Number(process.argv[4] || 40);
let changed = 0, same = 0, onlyA = 0, onlyB = 0; const lines = [];
for (const shot of new Set([...Object.keys(a), ...Object.keys(b)])) {
  const A = a[shot] || {}, B = b[shot] || {};
  for (const k of new Set([...Object.keys(A), ...Object.keys(B)])) {
    if (!(k in A)) { onlyB++; continue; }
    if (!(k in B)) { onlyA++; continue; }
    if (A[k] === B[k]) { same++; continue; }
    changed++;
    if (lines.length < max) { const x = A[k].split(' | '), y = B[k].split(' | '); lines.push(`${shot} ${k}\n` + x.map((v, i) => v === y[i] ? null : `    [${i}] ${v}\n     -> ${y[i]}`).filter(Boolean).join('\n')); }
  }
}
console.log(lines.join('\n'));
console.log(`screens=${Object.keys(a).length}/${Object.keys(b).length} same=${same} changed=${changed} onlyInA=${onlyA} onlyInB=${onlyB}`);
process.exit(changed ? 1 : 0);
