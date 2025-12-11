// Selecciona la pantalla de la calculadora
const calculatorScreen = document.querySelector('.calculator-screen');
// Selecciona todos los botones dentro del contenedor .calculator-keys
const keys = document.querySelector('.calculator-keys');
// 2. Variables de Estado de la Calculadora
let prevValue = '0';      // Almacena el primer valor (o resultado anterior)
let nextValue = null;     // Almacena el segundo valor
let currentOperator = null; // Almacena el operador seleccionado (+, -, *, /)
let waitingForNextValue = false; // Bandera para saber si ya se ingresó el primer valor y se espera el segundo
// 3. Manejador Principal de Clicks (Event Listener)
keys.addEventListener('click', (event) => {
    if (!event.target.matches('button')) {
        return;
    }
    const key = event.target;
    const value = key.value;
    // Determinar qué tipo de botón presiono el usuario
    if (key.classList.contains('operator')) {
        handleOperator(value);
        updateDisplay();
        return;
    }
    if (key.classList.contains('decimal')) {
        inputDecimal(value);
        updateDisplay();
        return;
    }
    if (key.classList.contains('all-clear')) {
        resetCalculator();
        updateDisplay();
        return;
    }
    // Entrada y mostrar
    inputDigit(value);
    updateDisplay();
});
/**  4. Funciones de Lógica de la Calculadora

 * Actualiza la pantalla de la calculadora con el valor actual.
 */
function updateDisplay() {
    calculatorScreen.value = waitingForNextValue && nextValue !== null ? nextValue : prevValue;
}
/**
 * Maneja la entrada de dígitos numéricos.
 * @param {string} digit 
 */
function inputDigit(digit) {
    // Si estamos esperando el segundo valor (después de un operador)
    if (waitingForNextValue === true) {
        // nextValue es el que se está ingresando
        nextValue = nextValue === null ? digit : nextValue + digit;
        return;
    }
    if (prevValue === '0') {
        prevValue = digit;
    } else {
        prevValue += digit;
    }
}
/**
 * @param {string} dot - Agrega el punto decimal ('.').
 */
function inputDecimal(dot) {
    // Si ya presionamos un operador y esperamos el segundo valor
    if (waitingForNextValue === true) {
        if (nextValue === null) {
            nextValue = '0.'; // Empieza con 0. si es el primer dígito después del operador
        } else if (!nextValue.includes(dot)) {
            nextValue += dot;
        }
        return;
    }
    // Si no incluye un punto, se agrega
    if (!prevValue.includes(dot)) {
        prevValue += dot;
    }
}
/**
 * Maneja la lógica al presionar un operador (+, -, *, /, =).
 * @param {string} nextOperator - El operador seleccionado.
 */
function handleOperator(nextOperator) {
    // Convertir el valor actual de la pantalla a número
    const inputValue = parseFloat(waitingForNextValue && nextValue !== null ? nextValue : prevValue);
    // Si no hay un operador anterior, guardar el valor de la pantalla como prevValue
    if (currentOperator === null) {
        prevValue = String(inputValue); // Asegurarse de que prevValue es el primer operando
    } else if (nextOperator !== '=') {
        // Si hay un operador anterior y no es el botón de igual
        const result = calculate(prevValue, currentOperator, inputValue);
        prevValue = String(result); // El resultado se convierte en el nuevo primer operando
        nextValue = null; // Reseteamos nextValue
    } else if (nextOperator === '=') {
        // Lógica del boton IGUAL
        // Si no hay un segundo valor usamos Null
        const secondOperand = nextValue === null ? inputValue : parseFloat(nextValue); 
        const result = calculate(prevValue, currentOperator, secondOperand);
        prevValue = String(result); // El resultado final se guarda como prevValue
        nextValue = null; // Reseteo
        currentOperator = null; // Reseteamos el operador para empezar una nueva operación
        // Finaliza la función
        waitingForNextValue = false;
        return;
    }
    // Guardar el nuevo operador
    currentOperator = nextOperator;
    waitingForNextValue = true;
}
/**
 * Realiza el cálculo de dos números y un operador.
 * @param {string} firstOperand - primer número.
 * @param {string} operator -  operador.
 * @param {number} secondOperand -  segundo número.
 * @returns {number}  resultado.
 */
function calculate(firstOperand, operator, secondOperand) {
    const first = parseFloat(firstOperand);
    const second = secondOperand; 
    switch (operator) {
        case '+':
            return first + second;
        case '-':
            return first - second;
        case '*':
            return first * second;
        case '/':
            // Manejo de la división por cero
            if (second === 0) {
                return 'Error'; 
            }
            return first / second;
        default:
            return second;
    }
}
/**
 * Resetea todas las variables al estado inicial.
 */
function resetCalculator() {
    prevValue = '0';
    nextValue = null;
    currentOperator = null;
    waitingForNextValue = false;
}
// Inicializar la pantalla al cargar la página
updateDisplay();