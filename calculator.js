// button variables for each distinct button type
const numberButtons = document.querySelectorAll(".number");
const operatorButtons = document.querySelectorAll(".operator");
const equalsButton = document.querySelector("#equals");
const decimalButton = document.querySelector("#decimal");
const signButton = document.querySelector("#sign");
const allClearButton = document.querySelector("#clear");
const screen = document.querySelector("#textarea");
const expression = document.querySelector("#expression");
const backspaceButton = document.querySelector("#backspace");


let number1="";
let number2="";
let operator = "";
let isEquals = false;
let currExpression = "";

const isOperatorPresent = (operator) => {return operator !== ""};
const isOperator = (currentInput) => {return (currentInput === "+" || currentInput === "-" 
    || currentInput === "*" || currentInput === "/" || currentInput === "%")};


// Updating the numbers
function updateNumber(currentInput){
    if (isEquals && !isOperatorPresent(operator)){
        clearAll();
        isEquals = false;
    }
    if(!isOperator(currentInput) && isOperatorPresent(operator)){
        number2 += currentInput;
    }
    else{
        number1 += currentInput;
    }
    updateScreen();
}

function updateOperator(currentInput){
    if(currentInput === "-" && number1 === ""){
        number1 += currentInput;
    }
    else if(isOperatorPresent(operator) && number2 !== ""){
        number1 = operate(operator,number1,number2);
        operator = currentInput;
        number2 = "";   
    }
    else{
        operator = currentInput;
    }
    currExpression = number1 + " " + operator;
    updateExpression();
}

function updateScreen(){
    if(isOperatorPresent(operator)){
        screen.innerText = number2;
    }
    else{
        screen.innerText = number1;
    }
}

function updateExpression(){
    expression.innerText = currExpression;
}

function equals(){
    isEquals = true;
    number1 = operate(operator,number1,number2);
    operator ="";
    number2 = "";
    currExpression = "";
    updateExpression();
    updateScreen();
}

function handleEquals(){
    if(number1 !== "" && number2 === "" && !isOperatorPresent(operator)){
        updateScreen();
    }
        equals();

}

function clearAll(){
    number1 = "";
    number2 = "";
    operator = "";
    isEquals = false;
    currExpression = "";
    updateScreen();
    updateExpression();
}

function addDecimal(number){
    if(number.includes('.')){
        return number;
    }
    else if(number === ""){
        return "0.";
    }
    else{
        return number + '.';
    }
}

function handleDecimal(){
    if(isOperatorPresent(operator)){
        number2 = addDecimal(number2);
        updateScreen();
    }
    else{
        number1 = addDecimal(number1);
        updateScreen();
    }
}

function toggleSign(number){
    if(number[0] === '-'){
        return number.slice(1);
    }
    else{
        return '-' + number;
    }
}

function handleToggleSign(){
    if(isOperatorPresent(operator)){
        number2 = toggleSign(number2);
        updateScreen();
    }
    else{
        number1 = toggleSign(number1);
        updateScreen();
    }
}

function backspace(number){
    if(number !== ""){
        return number.slice(0,number.length-1);
    }
    else{
        return "";
    }
}

function handleBackspace(){
    if(isOperatorPresent(operator)){
        number2 = backspace(number2);
        updateScreen();
    }
    else{
        number1 = backspace(number1);
        updateScreen();
    }
}


// The four basic functions
function add(a,b){
    return a + b;
}

function subtract(a,b){
    return a - b;
}

function multiply(a,b){
    return a * b;
}

function divide(a,b){
    if(b===0){
        console.log("error");
        return 0;
    }
    return a / b;
}

function modulus(a,b){
    return a % b;
}

// calling specific functions based on the operator provided
function operate(operator, a ,b){
    a = Number(a);
    b = Number(b);
    let result;
    switch (operator){
        case "+":
            result = add(a,b);
            break;
        case "-":
            result = subtract(a,b);
            break;
        case "*":
            result = multiply(a,b);
            break;
        case "/":
            result = divide(a,b);
            break;
        case "%":
            result = modulus(a,b);
            break;
        default:
            result = 0;
            break;
    }
    return result;
}


numberButtons.forEach((number) =>{
    number.addEventListener("click", () => updateNumber(number.value));
})

operatorButtons.forEach((operatorButton) =>{
    operatorButton.addEventListener("click", () => updateOperator(operatorButton.value));
})

equalsButton.addEventListener("click", () => handleEquals());

allClearButton.addEventListener("click", () => clearAll());

decimalButton.addEventListener("click", () => handleDecimal());

signButton.addEventListener("click", () => handleToggleSign());

backspaceButton.addEventListener("click",() => handleBackspace());

document.addEventListener("keydown", (event) => {
    if((event.key >= 0) && (event.key <= 9)){
        updateNumber(event.key)
    }
    else if(event.key === "+" || event.key === "-"
         || event.key === "*" || event.key === "/" || event.key === "%"){
            updateOperator(event.key);
    }
    else if(event.key === "Enter" || event.key === "="){
        handleEquals();
    }
    else if(event.key === "Backspace"){
        handleBackspace();
    }
    else if(event.key === "Escape"){
        clearAll();
    }
    else if(event.key === "."){
        handleDecimal();
    }
});