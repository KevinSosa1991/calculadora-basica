let operandoActual = "0";
let operandoPrevio = null;
let operacion = null;

const pantallaOperacion = document.getElementById("operacion-actual");
const pantallaResultado = document.getElementById("resultado");

function render() {
  pantallaResultado.textContent = operandoActual;
  pantallaOperacion.textContent = operandoPrevio !== null && operacion
    ? `${operandoPrevio} ${operacion}`
    : "";
}

function ingresarNumero(num) {
  if (operandoActual === "0") {
    operandoActual = num;
  } else {
    operandoActual += num;
  }
  render();
}

function elegirOperacion(op) {
  if (operacion !== null && operandoPrevio !== null) {
    calcular();
  }
  operacion = op;
  operandoPrevio = operandoActual;
  operandoActual = "0";
  render();
}

function calcular() {
  const a = parseInt(operandoPrevio);
  const b = parseInt(operandoActual);
  let r = 0;

  switch (operacion) {
    case "+": r = a + b; break;
    case "-": r = a - b; break;
    case "*": r = a * b; break;
    case "/":
      if (b === 0) {
        operandoActual = "Error";
        render();
        return;
      }
      r = Math.floor(a / b); // División entera
      break;
  }

  operandoActual = String(r);
  operacion = null;
  operandoPrevio = null;
  render();
}

function limpiar() {
  operandoActual = "0";
  operandoPrevio = null;
  operacion = null;
  render();
}

document.querySelectorAll("[data-num]").forEach(btn => {
  btn.addEventListener("click", () => ingresarNumero(btn.dataset.num));
});

document.querySelectorAll("[data-op]").forEach(btn => {
  btn.addEventListener("click", () => elegirOperacion(btn.dataset.op));
});

document.getElementById("igual").addEventListener("click", calcular);
document.getElementById("limpiar").addEventListener("click", limpiar);

// Inicializa pantalla
render();
