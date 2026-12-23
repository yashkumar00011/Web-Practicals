 function getNumbers() {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    return [a, b];
 }

 function add() {
    let [a, b] = getNumbers();
    let result = a + b;
    document.getElementById("result").value = result;
 }

 function subtract() {
    let [a, b] = getNumbers();
    let result = a - b;
    document.getElementById("result").value = result;
 }

 function multiply() {
    let [a, b] = getNumbers();
    let result = a * b;
    document.getElementById("result").value = result;
 }

 function divide() {
    let [a, b] = getNumbers();
    if (b === 0) {
        document.getElementById("result").value = "Error: Division by zero";
        return;
    }else {
        let result = a / b;
        document.getElementById("result").value = result;
    }
 }

document.getElementById("add").addEventListener("click", add);
document.getElementById("sub").addEventListener("click", subtract);
document.getElementById("mul").addEventListener("click", multiply);
document.getElementById("div").addEventListener("click", divide);
