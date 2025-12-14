let display;
let current = "";
let operator = "";
let first = null;

// Ждём, пока HTML загрузится
document.addEventListener("DOMContentLoaded", () => {
  display = document.getElementById("display");
  display.textContent = "0";
});

function append(value) {
  current += value;
  display.textContent = current;
}

function clearAll() {
  current = "";
  operator = "";
  first = null;
  display.textContent = "0";
}

function toggleSign() {
  if (!current) return;
  current = (parseFloat(current) * -1).toString();
  display.textContent = current;
}

function percent() {
  if (!current) return;
  current = (parseFloat(current) / 100).toString();
  display.textContent = current;
}

function setOperator(op) {
  if (!current) return;
  first = parseFloat(current);
  operator = op;
  current = "";
}

function calculate() {
  if (first === null || !operator || !current) return;

  const second = parseFloat(current);
  let result = 0;

  if (operator === "+") result = first + second;
  if (operator === "-") result = first - second;
  if (operator === "*") result = first * second;
  if (operator === "/") result = second === 0 ? "Error" : first / second;

  display.textContent = result;
  current = result.toString();
  operator = "";
  first = null;
}
