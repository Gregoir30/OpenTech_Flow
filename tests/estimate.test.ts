import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeEstimate } from '../src/scripts/estimate.ts';

test('site web seul, délai standard', () => {
  assert.deepEqual(computeEstimate(150000, 7, [], 1), { price: 150000, days: 7, daysMax: 10 });
});

test('options additionnées au prix et au délai', () => {
  const r = computeEstimate(150000, 7, [{ price: 50000, days: 3 }, { price: 40000, days: 2 }], 1);
  assert.equal(r.price, 240000);
  assert.equal(r.days, 12);
});

test('express : +25 % sur le prix, délai réduit de 25 %', () => {
  const r = computeEstimate(250000, 14, [{ price: 50000, days: 3 }], 1.25);
  assert.equal(r.price, 375000);
  assert.equal(r.days, 13); // round(17 x 0,75)
});

test('express : délai minimal de 3 jours', () => {
  assert.equal(computeEstimate(120000, 4, [], 1.25).days, 3);
});
