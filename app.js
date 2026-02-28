const resultEl  = document.getElementById('result');
const exprEl    = document.getElementById('expr');
const historyEl = document.getElementById('history');

function sumar() {
  const a = parseFloat(document.getElementById('numA').value);
  const b = parseFloat(document.getElementById('numB').value);

  if (isNaN(a) || isNaN(b)) {
    exprEl.textContent = 'ingresa dos números';
    resultEl.textContent = '—';
    return;
  }

  const res = a + b;

  exprEl.textContent = `${a}  +  ${b}`;
  resultEl.textContent = res;
  historyEl.textContent = `última operación: ${a} + ${b} = ${res}`;

  resultEl.classList.add('flash');
  setTimeout(() => resultEl.classList.remove('flash'), 350);
}

function limpiar() {
  document.getElementById('numA').value = '';
  document.getElementById('numB').value = '';
  resultEl.textContent = '0';
  exprEl.textContent = '\u00a0';
  historyEl.textContent = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Enter')  sumar();
  if (e.key === 'Escape') limpiar();
});