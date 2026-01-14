// ==== FUNCTIONS (LAB) ====

function getType(value) {
  if (value === "") return "Undefined";
  if (value === "null") return "Null";
  if (value === "undefined") return "Undefined";
  if (value === "true" || value === "false") return "Boolean";
  if (!isNaN(value) && !isNaN(parseFloat(value))) return "Number";
  return "String";
}

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  return b !== 0 ? a / b : "Cannot divide by zero";
}

function isValueNaN(value) {
  return isNaN(value);
}

function isEven(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}

function concatStrings(str1, str2) {
  return str1 + " " + str2;
}

function toUpper(str) {
  return str.toUpperCase();
}

function charAtIndex(str, index) {
  return str.charAt(index);
}

function greet(name) {
  return "Hello, " + name;
}

function isNullOrUndefined(value) {
  return value === null || value === undefined;
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function checkNumber(num) {
  if (num > 0) return "Positive";
  if (num < 0) return "Negative";
  return "Zero";
}

function safeEval(expression) {
  try {
    return eval(expression);
  } catch {
    return "Invalid Expression";
  }
}

//  UI + Console 

// 1
function handleGetType() {
  const value = typeInput.value;
  const result = getType(value);

  typeResult.textContent = result;
  console.log(`getType(${value}) =>`, result);
}

// 2
function handleAdd() {
  const result = add(+num1.value, +num2.value);

  mathResult.textContent = result;
  console.log(`add(${num1.value}, ${num2.value}) =>`, result);
}

function handleSubtract() {
  const result = subtract(+num1.value, +num2.value);

  mathResult.textContent = result;
  console.log(`subtract(${num1.value}, ${num2.value}) =>`, result);
}

function handleMultiply() {
  const result = multiply(+num1.value, +num2.value);

  mathResult.textContent = result;
  console.log(`multiply(${num1.value}, ${num2.value}) =>`, result);
}

function handleDivide() {
  const result = divide(+num1.value, +num2.value);

  mathResult.textContent = result;
  console.log(`divide(${num1.value}, ${num2.value}) =>`, result);
}

// 3
function handleNaN() {
  const value = nanInput.value;
  const result = isValueNaN(value); 

  document.getElementById("nanResult").innerText = result; 
  console.log(`isValueNaN(${value}) => ${result}`);

}

// 4
function handleEven() {
  const num = +evenInput.value;           
  const result = isEven(num);   

  document.getElementById("evenResult").innerText = result;  
  console.log(`isEven(${num}) => ${result}`);
   
}


// 5
function handleConcat5() {
  const result = concatStrings(str1.value, str2.value);

  stringResult5.textContent = result;
  console.log(`concatStrings("${str1.value}", "${str2.value}") =>`, result);
}


//6
function handleUpper6() {
  const result = toUpper(str3.value);

  stringResult6.textContent = result;
  console.log(`toUpper("${str3.value}") =>`, result);
}

// 7
function handleCharAt() {
  const result = charAtIndex(charStr.value, charIndex.value);

  charResult.textContent = result;
  console.log(`charAtIndex("${charStr.value}", ${charIndex.value}) =>`, result);
}

// 8
function handleGreet() {
  const result = greet(nameInput.value);

  greetResult.textContent = result;
  console.log(`greet("${nameInput.value}") =>`, result);
}

// 9
function handleNull() {
  const result = isNullOrUndefined(nullInput.value);

  nullResult.textContent = result;
  console.log(`isNullOrUndefined(${nullInput.value}) =>`, result);
}

// 10
function handleRandom() {
  const result = randomBetween(+min.value, +max.value);

  randomResult.textContent = result;
  console.log(`randomBetween(${min.value}, ${max.value}) =>`, result);
}

// 11
function handleCheckNumber() {
  const result = checkNumber(+checkNum.value);

  checkResult.textContent = result;
  console.log(`checkNumber(${checkNum.value}) =>`, result);
}

// 12
function handleEval() {
  const result = safeEval(expression.value);

  evalResult.textContent = result;
  console.log(`safeEval("${expression.value}") =>`, result);
}