const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { calculate } = require('../src/calculator');

test('calculates the four basic operations', () => {
  assert.equal(calculate(8, '+', 4), 12);
  assert.equal(calculate(8, '-', 4), 4);
  assert.equal(calculate(8, '*', 4), 32);
  assert.equal(calculate(8, '/', 4), 2);
});

test('calculates modulo remainder', () => {
  assert.equal(calculate(10, '%', 3), 1);
  assert.throws(() => calculate(10, '%', 0), /remainder.*zero/);
});

test('rejects invalid numbers, unsupported operators, and division by zero', () => {
  assert.throws(() => calculate(Number.NaN, '+', 1), TypeError);
  assert.throws(() => calculate(1, '^', 2), /Unsupported operator/);
  assert.throws(() => calculate(1, '/', 0), /divide by zero/);
});

test('CLI reads operands and prints the result', () => {
  const output = execFileSync(process.execPath, ['src/cli.js'], {
    encoding: 'utf8',
    input: '8\n+\n4\n',
  });

  assert.match(output, /Result: 12/);
});
