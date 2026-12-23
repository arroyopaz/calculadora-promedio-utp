// Pesos segun el silabo: cinco tareas de 10 % y un proyecto de 50 %
const PESOS = { TA1: 0.1, TA2: 0.1, TA3: 0.1, TA4: 0.1, TA5: 0.1, PROY: 0.4 };
const NOTA_MINIMA = 12;

function calcularPromedio(notas) {
  let total = 0;
  for (const evaluacion of Object.keys(PESOS)) {
    const nota = notas[evaluacion];
    if (typeof nota !== 'number' || !(nota >= 0 && nota <= 20)) {
      throw new RangeError(`Nota no valida en ${evaluacion}: ${nota}`);
    }
    total += nota * PESOS[evaluacion];
  }
  return Number(total.toFixed(2));
}

function estaAprobado(promedio) {
  return promedio >= NOTA_MINIMA;
}

// Permite usar el mismo archivo en el navegador y en las pruebas
if (typeof module !== 'undefined') {
  module.exports = { calcularPromedio, estaAprobado };
}
