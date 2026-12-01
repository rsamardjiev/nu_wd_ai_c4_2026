// Workshop 3 — Practice

// PRACTICE 1 — Your first functions (7 min). Write each function, then call it in the console.
// a) square(n) returns n * n                     square(4) → 16
// b) isEven(n) returns true or false             isEven(7) → false
// c) greet(name) returns "Hello, Ana!"          greet("Ana") → "Hello, Ana!"


// PRACTICE 2 — Repeated code → one function (5 min)
// This code repeats the same calculation three times. Write addVat(price) that returns price * 1.18,
// then use it three times. Show the three results in #prices.
const phone = 300 * 1.18;
const headphones = 50 * 1.18;
const charger = 20 * 1.18;
console.log(phone, headphones, charger);


// PRACTICE 3 — Template literals (5 min). Rewrite each line with backticks and ${ }.
const city = "Ohrid";
const temp = 15;
const days = 3;
console.log("Today in " + city + " it is " + temp + "°C.");
console.log("The forecast is for " + days + " days.");
console.log("Twice the temperature is " + temp * 2 + "°C.");
