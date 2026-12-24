const num1Input = document.getElementById('num1');
const num2Input = document.getElementById('num2');
const resultDisplay = document.getElementById('result');

function getValues() {
    return [parseFloat(num1Input.value), parseFloat(num2Input.value)];
}

function add() {
    const [a, b] = getValues();
    resultDisplay.textContent = `Result: ${a + b}`;
}

function subtract() {
    const [a, b] = getValues();
    resultDisplay.textContent = `Result: ${a - b}`;
}

function multiply() {
    const [a, b] = getValues();
    resultDisplay.textContent = `Result: ${a * b}`;
}

function divide() {
    const [a, b] = getValues();
    if (b === 0) {
        resultDisplay.textContent = "Error: Cannot divide by zero!";
    } else {
        resultDisplay.textContent = `Result: ${(a / b).toFixed(2)}`;
    }
}

document.getElementById('addBtn').addEventListener('click', add);
document.getElementById('subBtn').addEventListener('click', subtract);
document.getElementById('mulBtn').addEventListener('click', multiply);
document.getElementById('divBtn').addEventListener('click', divide);