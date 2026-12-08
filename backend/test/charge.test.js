const test = require('node:test');
const assert = require('node:assert');
const charge = require('../utils/charge');

test('charge rule', () => {
  assert.strictEqual(charge(2, 'express'), 135);
  assert.strictEqual(charge(2, 'standard'), 90);
  assert.strictEqual(charge(0.1, 'standard'), 52);
});
