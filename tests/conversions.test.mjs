// Run with: node --test tests/conversions.test.mjs
// Loads the app's own code from index.html, with made-up figures, and checks how conversions reach the monthly expenses
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const page = readFileSync(process.env.BUDGET_PAGE || new URL('../index.html', import.meta.url), 'utf8');
const code = page.slice(page.indexOf('<script>') + 8, page.lastIndexOf('</script>')).trim().replace(/^\{/, '').replace(/\}$/, '').replace(/\nstart\(\);\s*$/, '\n');

function app() {
  const el = () => new Proxy(function () {}, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === 'content' ? '' : el(), apply: () => el(), set: () => true });
  const win = { document: el(), navigator: { userAgent: '', maxTouchPoints: 0 }, matchMedia: () => el(), addEventListener() {}, localStorage: el(), sessionStorage: el(), location: {}, console, setTimeout, clearTimeout };
  win.window = win; const c = vm.createContext(win); vm.runInContext(code, c);
  const run = s => vm.runInContext(s, c);
  run(`setKit(makeKit({ start: '2027-01', way: 'twice', pay: 3000, checking: 500, rent: 1000, rentD: 1, util: 100, utilD: 20, phone: 50, phoneD: 12, spend: 600, oneoffs: 0, limits: {}, held: 0, fund: 1000, put: 200, months: 3, apy: 0, owed: false,
    bills: [], yearly: [], cards: [], loan: { name: '', amt: 0, due: 0, last: '' }, zero: { name: '', bal: 0, min: 0, due: 0, ends: '' }, home: { cur: '₹', bal: 1000000, rate: 8, pay: 40000, fx: 80, extra: false }, family: 16000, fee: 3 }));
    S = clone(BASE); saved = clone(S);
    const T = {
      add: c => { const x = { note: '', fee: 0, hl: 0, ex: 0, fam: 0, ...c }; S.conv.push(x); sendLines(x); },
      edit: (id, o) => { const c = S.conv.find(x => x.id === id); if (o.d) { if (!convDate(c, o.d)) return false; delete o.d; } Object.assign(c, o); sendLines(c); return true; },
      drop: id => { S.conv = S.conv.filter(x => x.id !== id); },
      see: k => { S = clean(S); R = calc(S); B = book(S, R); const o = B[k], f = p => { const r = sendRow(S, o.m, p), x = o.rows.find(y => y.r === r); return x ? { req: x.req, paid: x.paid, rem: x.rem, on: x.on } : { req: 0, paid: 0, rem: 0, on: '' }; }; return JSON.stringify({ hl: f('hl'), ex: f('ex'), fam: f('fam'), need: o.need, paid: o.paid, balance: o.balance }); }
    };`);
  return { run, see: k => JSON.parse(run(`T.see('${k}')`)), add: c => run(`T.add(${JSON.stringify(c)})`), edit: (id, o) => run(`T.edit('${id}', ${JSON.stringify(o)})`), drop: id => run(`T.drop('${id}')`) };
}
const near = (a, b, m) => assert.ok(Math.abs(a - b) < .005, `${m || ''} ${a} is not ${b}`);
const JAN = { id: 'c1', d: '2027-01-10', m: '2027-01', hl: 40000, fam: 16000, fx: 100, fee: 5 };

test('with no conversion, the month shows the plan and nothing is paid', () => {
  const x = app().see('2027-01'); near(x.hl.req, 500); near(x.fam.req, 203); near(x.paid, 0);
});
test('a new conversion is paid in its month, at its own rate and fee', () => {
  const a = app(), was = a.see('2027-01'); a.add(JAN); const x = a.see('2027-01');
  near(x.hl.paid, 400); near(x.hl.req, 400); near(x.fam.paid, 165); near(x.fam.req, 165); near(x.hl.rem, 0);
  near(x.paid, 565); near(x.need, was.need - 500 - 203 + 565); near(x.balance, was.balance - 565); assert.equal(x.hl.on, '2027-01-10');
});
test('part of the plan sent leaves the rest to pay', () => {
  const a = app(); a.add({ ...JAN, hl: 10000, fam: 0, fee: 2 }); const x = a.see('2027-01');
  near(x.hl.paid, 102); near(x.hl.req, 402); near(x.hl.rem, 300); near(x.fam.paid, 0);
});
test('two conversions in one month add up, each at its own rate', () => {
  const a = app(); a.add({ ...JAN, hl: 20000, fam: 0, fee: 0 }); a.add({ ...JAN, id: 'c2', d: '2027-01-20', hl: 20000, fam: 0, fx: 80, fee: 0 });
  const x = a.see('2027-01'); near(x.hl.paid, 450); near(x.hl.req, 450); assert.equal(x.hl.on, '2027-01-20');
});
test('editing the amount, the rate or the fee changes the month', () => {
  const a = app(); a.add(JAN); a.edit('c1', { fx: 80 }); near(a.see('2027-01').paid, 705); a.edit('c1', { hl: 48000, fee: 0 }); near(a.see('2027-01').paid, 800);
});
test('deleting a conversion puts the month back exactly', () => {
  const a = app(), was = a.see('2027-01'); a.add(JAN); a.drop('c1'); assert.deepEqual(a.see('2027-01'), was);
});
test('a conversion in another month lands there and nowhere else', () => {
  const a = app(), jan = a.see('2027-01'), mar = a.see('2027-03'); a.add({ ...JAN, d: '2027-03-04', m: '2027-03' });
  assert.deepEqual(a.see('2027-01'), jan); near(a.see('2027-03').paid, mar.paid + 565); near(a.see('2027-04').paid, 0);
});
test('changing the date moves it to that month', () => {
  const a = app(), jan = a.see('2027-01'); a.add(JAN); assert.equal(a.edit('c1', { d: '2027-02-02' }), true);
  assert.deepEqual(a.see('2027-01'), jan); near(a.see('2027-02').paid, 565);
});
test('a month you chose yourself stays when the date changes', () => {
  const a = app(); a.add({ ...JAN, d: '2027-02-02' }); a.edit('c1', { d: '2027-02-03' }); near(a.see('2027-01').paid, 565); near(a.see('2027-02').paid, 0);
});
test('a date outside the tracker is refused, and nothing moves', () => {
  const a = app(); a.add(JAN); assert.equal(a.edit('c1', { d: '2031-05-01' }), false); near(a.see('2027-01').paid, 565);
});
test('amounts typed by hand are replaced, not added, and come back after deleting', () => {
  const a = app(); a.run(`{ const r = sendRow(S, S.months[0], 'hl'); r.req = 480; r.paid = 480; }`); near(a.see('2027-01').hl.paid, 480);
  a.add({ ...JAN, fam: 0, fee: 0 }); near(a.see('2027-01').hl.paid, 400); near(a.see('2027-01').hl.req, 400); a.drop('c1'); near(a.see('2027-01').hl.paid, 480); near(a.see('2027-01').hl.req, 480);
});
test('a month that lost its line gets it back', () => {
  const a = app(); a.run(`S.months[0].rows = S.months[0].rows.filter(r => r.link !== 'emi')`); near(a.see('2027-01').hl.paid, 0); a.add({ ...JAN, fam: 0, fee: 0 }); near(a.see('2027-01').hl.paid, 400);
});
test('a month typed before the plan has the same line, without a link', () => {
  const a = app(); a.run(`{ const m = clone(S.months[0]); m.id = '2026-12'; m.rows = m.rows.map(r => { const o = { ...r, req: r.link === 'emi' ? 500 : r.link === 'family' ? 203 : 0, paid: 0 }; delete o.link; return o; }); m.inc = []; S.months.unshift(m); }`);
  near(a.see('2026-12').hl.req, 500); a.add({ ...JAN, d: '2026-12-24', m: '2026-12' }); const x = a.see('2026-12'); near(x.hl.paid, 400); near(x.hl.req, 400); near(x.fam.paid, 165); near(a.see('2027-01').paid, 0);
});
test('the plan and the forecast use the same dollars as Expenses', () => {
  const a = app(); a.add(JAN); a.see('2027-01'); const r = JSON.parse(a.run(`JSON.stringify(R.out[S.track].rows[0])`)); near(r.emi, 400); near(r.family + r.more, 165);
  assert.equal(a.run(`JSON.stringify(forecast(S, R, B).out.rows.slice(0, 24)) === JSON.stringify(R.out[S.track].rows.slice(0, 24))`), true);
});
test('a conversion survives a backup, and damaged ones are dropped', () => {
  const a = app(); a.add(JAN); a.run(`S.conv.push({ id: 'bad', d: 'x', m: '2027-01', hl: 5, fam: 0, fx: 0, fee: 0 }); S = clean(JSON.parse(JSON.stringify(S)));`); assert.equal(a.run('S.conv.length'), 1); near(a.see('2027-01').paid, 565);
});

/* The extra payment to the home loan, and the plan typed in Money to India */
const EXTRA = `S.v.extraFrom = 0`, row = (a, i = 0) => JSON.parse(a.run(`R = calc(S); JSON.stringify(R.out[S.track].rows[${i}])`));
test('with extra payments on, spare money is the extra, in dollars and rupees', () => {
  const a = app(); a.run(EXTRA); const x = a.see('2027-01'), r = row(a); near(x.ex.req, Math.round((r.extra + r.toLoan) * 100) / 100); assert.ok(x.ex.req > 0); near(r.exPlan, Math.round(x.ex.req * 80), 'rupees'); near(x.ex.paid, 0);
});
test('an extra amount typed for a month is what Expenses asks for, and what the loan gets', () => {
  const a = app(); a.run(EXTRA); a.see('2027-01'); const was = row(a); a.run(`S.months[0].ex = 24000`); const x = a.see('2027-01'); near(x.ex.req, 300); near(x.ex.paid, 0);
  const r = row(a); near(r.loan, was.loan + was.exRs - 24000, 'loan'); near(r.left, was.left + was.extra + was.toLoan - 300, 'left in checking');
});
test('a conversion can carry all three at once, and all three are paid', () => {
  const a = app(); a.run(EXTRA); a.see('2027-01'); const plan = row(a).exPlan; a.add({ ...JAN, ex: plan }); const x = a.see('2027-01');
  near(x.hl.paid, 400); near(x.fam.paid, 165); near(x.ex.paid, Math.round(plan) / 100); near(x.ex.req, x.ex.paid); near(x.ex.rem, 0); near(row(a).exRs, plan); assert.equal(x.ex.on, '2027-01-10');
});
test('part of the extra sent leaves the rest to pay', () => {
  const a = app(); a.run(EXTRA); a.run(`S.months[0].ex = 24000`); a.add({ ...JAN, hl: 0, fam: 0, ex: 10000, fee: 4 }); const x = a.see('2027-01'); near(x.ex.paid, 104); near(x.ex.req, 244); near(x.hl.paid, 0);
});
test('sending more than the plan counts in full', () => {
  const a = app(); a.add({ ...JAN, hl: 0, fam: 0, ex: 50000, fee: 0 }); const x = a.see('2027-01'); near(x.ex.paid, 500); near(x.ex.req, 500); near(row(a).exRs, 50000);
});
test('deleting an extra payment puts the plan back exactly', () => {
  const a = app(); a.run(EXTRA); const was = a.see('2027-01'); a.add({ ...JAN, ex: 9000 }); a.drop('c1'); assert.deepEqual(a.see('2027-01'), was);
});
test('Required follows the rupees planned for the month', () => {
  const a = app(); a.run(`Object.assign(S.months[0], { hl: 48000, fam: 24000, fee: 1 })`); const x = a.see('2027-01'); near(x.hl.req, 600); near(x.fam.req, 301); near(x.paid, 0);
});
test('a Required amount typed on the line earlier becomes the plan of its month', () => {
  const a = app(); a.run(`sendRow(S, S.months[0], 'fam').req = 253`); near(a.see('2027-01').fam.req, 253); assert.equal(a.run(`planned(S.months[0]).fam`), 20000);
});
test('last year\'s bills set the utilities of each month, and a missing one takes the average', () => {
  const a = app(); a.run(`FRESH = false; S.months[0].rows.push({ ...S.months[0].rows.find(r => r.link === 'util1'), id: 'power', link: 'util2' }); for (const [id, u] of [['2026-07', 90], ['2026-08', 120]]) { const m = clone(S.months[0]); m.id = id; m.rows = m.rows.filter(r => /^util/.test(r.link)).map(r => { const o = { ...r, req: r.link === 'util1' ? u : 20, paid: 0 }; delete o.link; return o; }); m.inc = []; S.months.push(m); }`);
  const s = JSON.parse(a.run('JSON.stringify(seasons(S))')); assert.deepEqual([s[6], s[7], s[0]], [[90, 20], [120, 20], [105, 20]]);
  assert.equal(a.run('S.v.utilities *= 2, JSON.stringify(seasons(S)[6])'), '[180,40]');
});
