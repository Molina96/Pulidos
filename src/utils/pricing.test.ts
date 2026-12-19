import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateQuoteEstimate, validateLeadForm } from './pricing';

test('calculates Wallapop anchor rate of 4 EUR/m2 for terrazo abrillantado', () => {
  const result = calculateQuoteEstimate({
    surface: 'terrazo',
    condition: 'abrillantado',
    areaSqm: 50,
    municipality: 'rafelcofer',
    furnitureClear: true,
  });

  assert.equal(result.valid, true);
  assert.equal(result.ratePerSqm, 4);
  assert.equal(result.travelFee, 0);
  assert.equal(result.estimatedDays, 1);
  assert.ok(result.minTotal >= 180 && result.maxTotal <= 220);
});

test('applies volume discount for large surfaces >= 180 m2', () => {
  const small = calculateQuoteEstimate({
    surface: 'marmol',
    condition: 'diamantado',
    areaSqm: 50,
    municipality: 'gandia',
    furnitureClear: true,
  });

  const large = calculateQuoteEstimate({
    surface: 'marmol',
    condition: 'diamantado',
    areaSqm: 200,
    municipality: 'gandia',
    furnitureClear: true,
  });

  assert.equal(small.discountPercent, 0);
  assert.equal(large.discountPercent, 15);
  assert.ok(large.ratePerSqm < small.ratePerSqm);
  assert.ok(large.estimatedDays >= 4);
});

test('hydraulic mosaic restoration carries higher rate than basic terrazzo polishing', () => {
  const terrazoBasic = calculateQuoteEstimate({
    surface: 'terrazo',
    condition: 'abrillantado',
    areaSqm: 70,
    municipality: 'oliva',
    furnitureClear: true,
  });

  const hidraulicoFull = calculateQuoteEstimate({
    surface: 'hidraulico',
    condition: 'restauracion',
    areaSqm: 70,
    municipality: 'oliva',
    furnitureClear: true,
  });

  assert.ok(hidraulicoFull.ratePerSqm > terrazoBasic.ratePerSqm * 3);
  assert.equal(hidraulicoFull.steps.length, 4);
});

test('rejects invalid surface area bounds', () => {
  const tooSmall = calculateQuoteEstimate({
    surface: 'marmol',
    condition: 'abrillantado',
    areaSqm: 8,
    municipality: 'rafelcofer',
    furnitureClear: true,
  });

  assert.equal(tooSmall.valid, false);
  assert.ok(tooSmall.error && tooSmall.error.length > 0);
});

test('validates Spanish phone numbers and optional email in lead form', () => {
  const invalid = validateLeadForm({
    name: 'A',
    phone: '12345',
    email: 'correo-malo',
    municipality: 'gandia',
    surface: 'marmol',
    areaSqm: '5',
    notes: '',
  });

  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.areaSqm);

  const valid = validateLeadForm({
    name: 'Vicente Soler',
    phone: '612 345 678',
    email: 'vicente@ejemplo.es',
    municipality: 'rafelcofer',
    surface: 'terrazo',
    areaSqm: '85',
    notes: 'Piso vacío listo para pulir.',
  });

  assert.deepEqual(valid, {});
});
