let currentInput = '';

function appendNumber(number) {
    currentInput += number;
    document.getElementById('result').value = currentInput;
}

function appendOperator(operator) {
    if (currentInput !== '' && !isOperator(currentInput.slice(-1))) {
        currentInput += operator;
        document.getElementById('result').value = currentInput;
    }
}

function clearDisplay() {
    currentInput = '';
    document.getElementById('result').value = '';
}

function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    document.getElementById('result').value = currentInput;
}

function calculateResult() {
    if (currentInput !== '' && !isOperator(currentInput.slice(-1))) {
        try {
            const result = eval(currentInput);
            document.getElementById('result').value = result;
            currentInput = result.toString();
        } catch (error) {
            document.getElementById('result').value = 'Error';
            currentInput = '';
        }
    }
}

function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}