// ===== КАЛЬКУЛЯТОР =====
const btnCalc = document.getElementById('btn');
const resultCalc = document.getElementById('result');

btnCalc.addEventListener('click', () => {
    const a = Number(document.getElementById('num1').value);
    const b = Number(document.getElementById('num2').value);
    const operation = document.getElementById('op').value.trim();

    if (isNaN(a) || isNaN(b)) {
        resultCalc.textContent = 'Error';
        return;
    }

    switch (operation) {
        case '+':
            resultCalc.textContent = `Результат: ${a + b}`;
            break;
        case '-':
            resultCalc.textContent = `Результат: ${a - b}`;
            break;
        case '*':
            resultCalc.textContent = `Результат: ${a * b}`;
            break;
        case '**':
            resultCalc.textContent = `Результат: ${a ** b}`;
            break;
        case '/':
            resultCalc.textContent = b !== 0 ? `Результат: ${a / b}` : 'Error';
            break;
        default:
            resultCalc.textContent = 'Error';
    }
});


// ===== БІЛЬШЕ ЧИСЛО =====
const btnCompare = document.getElementById('btn1');
const resultCompare = document.getElementById('result1');

btnCompare.addEventListener('click', () => {
    const x = Number(document.getElementById('input1').value);
    const y = Number(document.getElementById('input2').value);

    if (isNaN(x) || isNaN(y)) {
        resultCompare.textContent = 'Error';
        return;
    }

    if (x > y) resultCompare.textContent = `${x} більше`;
    else if (y > x) resultCompare.textContent = `${y} більше`;
    else resultCompare.textContent = 'Числа рівні';
});


// ===== ДИСКРИМІНАНТ =====
function submit() {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);
    const c = Number(document.getElementById("c").value);
    const result2 = document.getElementById("result2");

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        result2.textContent = "Error";
        return;
    }

    const D = b * b - 4 * a * c;

    if (D > 0) {
        const x1 = (-b + Math.sqrt(D)) / (2 * a);
        const x2 = (-b - Math.sqrt(D)) / (2 * a);
        result2.textContent = `D = ${D}, x1 = ${x1.toFixed(2)}, x2 = ${x2.toFixed(2)}`;
    } else if (D === 0) {
        const x = -b / (2 * a);
        result2.textContent = `D = ${D}, x = ${x.toFixed(2)}`;
    } else {
        result2.textContent = `D = ${D}, коренів немає`;
    }
}


// ===== ВГАДАЙ ЧИСЛО =====
let secretNumber = Math.floor(Math.random() * 100) + 1;

const inputGuess = document.getElementById("input3");
const btnGuess = document.getElementById("guessBtn");
const resultGuess = document.getElementById("result3");

btnGuess.addEventListener("click", () => {
    const userNumber = Number(inputGuess.value);

    if (!inputGuess.value || isNaN(userNumber)) {
        resultGuess.textContent = "Введіть число!";
        return;
    }

    if (userNumber < 1 || userNumber > 100) {
        resultGuess.textContent = "Число від 1 до 100!";
        return;
    }

    if (userNumber === secretNumber) {
        resultGuess.textContent = "🎉 Ви вгадали! Загадую нове число 😉";
        
      
        secretNumber = Math.floor(Math.random() * 100) + 1;

        
        inputGuess.value = "";
    } else if (userNumber > secretNumber) {
        resultGuess.textContent = "Менше 👇";
    } else {
        resultGuess.textContent = "Більше ☝️";
    }
});

// ===== КАМІНЬ, НОЖНИЦІ, ПАПІР =====
let attempts = 0;

const inputRPS = document.getElementById("input4");
const buttonRPS = document.getElementById("guessBtn4");
const resultRPS = document.getElementById("result4");

buttonRPS.addEventListener("click", function () {

    const userNumber = Number(inputRPS.value);

    if (inputRPS.value === "" || isNaN(userNumber)) {
        resultRPS.textContent = "Введіть число!";
        return;
    }

    if (userNumber < 0 || userNumber > 2) {
        resultRPS.textContent = "Введіть 0, 1 або 2!";
        return;
    }

    let botNumber = Math.floor(Math.random() * 3);

    attempts++;

    if (userNumber === botNumber) {
        resultRPS.textContent = `Нічия! | Спроб: ${attempts}`;
    } 
    else if (userNumber === 0 && botNumber === 1) {
        resultRPS.textContent = `Виграв! (Камінь б'є ножниці) | Спроб: ${attempts}`;
    } 
    else if (userNumber === 1 && botNumber === 2) {
        resultRPS.textContent = `Виграв! (Ножниці б'ють папір) | Спроб: ${attempts}`;
    } 
    else if (userNumber === 2 && botNumber === 0) {
        resultRPS.textContent = `Виграв! (Папір б'є камінь) | Спроб: ${attempts}`;
    } 
    else {
        resultRPS.textContent = `Програв! | Спроб: ${attempts}`;
    }

    inputRPS.value = "";
});

// ===== ЗМІНА КОЛЬОРУ ФОНУ =====
const colorBtn = document.getElementById("colorBtn");
const resultColor = document.getElementById("result5");

colorBtn.addEventListener("click", function () {

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const randomColor = `rgb(${r}, ${g}, ${b})`;

    document.body.style.backgroundColor = randomColor;

    resultColor.textContent = `Новий колір: ${randomColor}`;
});
