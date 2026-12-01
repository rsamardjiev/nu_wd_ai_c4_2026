// // Workshop 3 — Practice

// // PRACTICE 1 — Your first functions (7 min). Write each function, then call it in the console.
// // a) square(n) returns n * n                     square(4) → 16
// function square(n) {
//   return n * n;
// }

// console.log(square(4));
// console.log(square(2));

// // b) isEven(n) returns true or false             isEven(7) → false

// function isEven(n) {
//   return n % 2 === 0;
// }

// console.log(isEven(1));
// console.log(isEven(2));
// console.log(isEven(3));

// // c) greet(name) returns "Hello, Ana!"          greet("Ana") → "Hello, Ana!"

// function greet(name) {
//   return "Hello " + name;
// }

// console.log(greet("Riste"));
// console.log(greet("Dimitar"));
// console.log(greet("David"));

// // PRACTICE 2 — Repeated code → one function (5 min)
// // This code repeats the same calculation three times. Write addVat(price) that returns price * 1.18,
// // then use it three times. Show the three results in #prices.

// function addVat(price) {
//   return (price * 1.18).toFixed(2);
// }

// const phone = addVat(300);
// const headphones = addVat(50);
// const charger = addVat(20);

// console.log(phone, headphones, charger);

// // PRACTICE 3 — Template literals (5 min). Rewrite each line with backticks and ${ }.
// const city = "Ohrid";
// const temp = 15;
// const days = 3;
// console.log("Today in " + city + " it is " + temp + "°C.");
// console.log(`Today in ${city} it is ${temp}°C.`);

// console.log("The forecast is for " + days + " days.");
// console.log(`The forecast is for ${days} days.`);
// console.log(`Twice the temperature is ${temp * 2}°C.`);

// function buildWeatherUrl(lat, lon) {
//   return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m`;
// }
// console.log(buildWeatherUrl(41.99, 21.43));

// // hoisting
// myFunction1(); // myFunction1

// function myFunction1() {
//   console.log("myFunction1");
// }

// myFunction1(); // myFunction1

// // myFucntion2(); // error
// const myFucntion2 = function () {
//   console.log("myFunction2");
// };

// myFucntion2();

// // myFunction3() // error
// const myFunction3 = () => {
//   console.log("myFunction3");
// };

// myFunction3();

let myGlobalVar = 1000;

function myFuntion() {
  let myLocalVar = 100;

  if (true) {
    let mySubLocalVar = 10;
    console.log(mySubLocalVar); // 10
  }
  console.log(myLocalVar); // 100
}

console.log(myGlobalVar); // 1000
// console.log(myLocalVar); // Error

// let myVar = 1000;
let myGlobalTem;
function myFuntion() {
  let myVar = 100;

  if (true) {
    let myVar = 10;
    console.log(myVar); // 10

    myGlobalTem = myVar
  }
  console.log(myVar); // 100
}

console.log(myVar); // 1000
