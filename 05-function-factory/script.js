// Starter examples (function output expectations are provided in README)

// Start coding here...
// 1. Create a function makeMultiplier(factor)
const makeMultiplier = factor => {
  return number => number * factor;
};

// Example
const double = makeMultiplier(2);
const doubleResult = double(5); // 10

// 2. Create makeGreeter(greeting)
const makeGreeter = greeting => {
  return name => `${greeting}, ${name}!`;
};

// Example 
const sayHi = makeGreeter("Hi");
const greetResult = sayHi("Mia"); // "Hi, Mia!"

const Hi = makeGreeter("Hi");
const Result = sayHi("Pollene"); 

const greet3 = makeGreeter("Hi");
const result = sayHi("Good Morning"); 

// Display results on the page
const output = document.getElementById("output");
output.innerHTML = `
  Double 5: ${doubleResult}<br>
  ${greetResult}<br>
    ${result}
`;