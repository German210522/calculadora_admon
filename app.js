const resultEl  = document.getElementById('result');
const exprEl    = document.getElementById('expr');
const historyEl = document.getElementById('history');
const opBadge   = document.getElementById('opBadge');
const btnCalc   = document.querySelector('.btn-calc');

let operacion = 'suma'; // operación activa

// ── Cambiar operación ──
function setOp(op) {
  operacion = op;

  // Actualizar botones selector
  document.getElementById('btnSuma').classList.toggle('active', op === 'suma');
  document.getElementById('btnResta').classList.toggle('active', op === 'resta');

  // Actualizar badge central
  opBadge.querySelector('span').textContent = op === 'suma' ? '+' : '−';
  opBadge.classList.toggle('resta', op === 'resta');

  // Actualizar color del botón calcular
  btnCalc.classList.toggle('resta-mode', op === 'resta');

  limpiar(false);
}

// ── Calcular ──
function calcular() {
  const a = parseFloat(document.getElementById('numA').value);
  const b = parseFloat(document.getElementById('numB').value);

  if (isNaN(a) || isNaN(b)) {
    exprEl.textContent = 'ingresa dos números';
    resultEl.textContent = '—';
    return;
  }

  let res, simbolo;

  if (operacion === 'suma') {
    res = a + b;
    simbolo = '+';
  } else {
    res = a - b;
    simbolo = '−';
  }

  exprEl.textContent = `${a}  ${simbolo}  ${b}`;
  resultEl.textContent = res;
  historyEl.textContent = `última operación: ${a} ${simbolo} ${b} = ${res}`;

  resultEl.classList.add('flash');
  setTimeout(() => resultEl.classList.remove('flash'), 350);
}

// ── Limpiar ──
function limpiar(clearHistory = true) {
  document.getElementById('numA').value = '';
  document.getElementById('numB').value = '';
  resultEl.textContent = '0';
  exprEl.textContent = '\u00a0';
  if (clearHistory) historyEl.textContent = '';
}

// ── Teclado ──
document.addEventListener('keydown', e => {
  if (e.key === 'Enter')  calcular();
  if (e.key === 'Escape') limpiar();
});