// Read the two numbers entered by the user.
function getNumbers() {
    const first = document.getElementById("number1").value;
    const second = document.getElementById("number2").value;

    if (first === "" || second === "") {
        showResult("Please enter both numbers.");
        return null;
    }

    return [Number(first), Number(second)];
}

// Display the result on the webpage.
function showResult(message) {
    document.getElementById("result").textContent = message;
}

// Perform addition.
function addition() {
    const numbers = getNumbers();
    if (numbers !== null) {
        showResult("Result: " + (numbers[0] + numbers[1]));
    }
}

// Perform subtraction.
function subtraction() {
    const numbers = getNumbers();
    if (numbers !== null) {
        showResult("Result: " + (numbers[0] - numbers[1]));
    }
}

// Perform multiplication.
function multiplication() {
    const numbers = getNumbers();
    if (numbers !== null) {
        showResult("Result: " + (numbers[0] * numbers[1]));
    }
}

// Perform division and prevent division by zero.
function division() {
    const numbers = getNumbers();
    if (numbers !== null) {
        if (numbers[1] === 0) {
            showResult("Cannot divide by zero.");
        } else {
            showResult("Result: " + (numbers[0] / numbers[1]));
        }
    }
}

// Handle button clicks using addEventListener().
document.getElementById("add").addEventListener("click", addition);
document.getElementById("subtract").addEventListener("click", subtraction);
document.getElementById("multiply").addEventListener("click", multiplication);
document.getElementById("divide").addEventListener("click", division);
