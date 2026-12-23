const test = require('node:test');
const assert = require('node:assert/strict');
const { calcularPromedio, estaAprobado } = require('../src/promedio.js');

test('aplica los pesos del silabo', () => {
  const notas = { TA1: 15, TA2: 14, TA3: 16, TA4: 13, TA5: 17, PROY: 18 };
  assert.equal(calcularPromedio(notas), 16.5);
});

test('aprueba con 12 y desaprueba con 11.99', () => {
  assert.equal(estaAprobado(12), true);
  assert.equal(estaAprobado(11.99), false);
});

test('rechaza una nota mayor que 20', () => {
  const notas = { TA1: 25, TA2: 14, TA3: 16, TA4: 13, TA5: 17, PROY: 18 };
  assert.throws(() => calcularPromedio(notas), RangeError);
});
