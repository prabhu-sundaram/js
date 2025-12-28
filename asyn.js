function myDisplayer(some) {
  console.log(some);
}
//--------------------------------

function myCalculator(num1, num2) {
  let sum = num1 + num2;
  return sum;
}

let result = myCalculator(5, 5);
myDisplayer(result);
//--------------------------------
function myCalculator2(num1, num2) {
  let sum = num1 + num2;
  myDisplayer(sum);
}

myCalculator2(5, 5);

//--------------------------------

function myCalculatorCB(num1, num2, myCallback) {
  let sum = num1 + num2;
  myCallback(sum);
}

myCalculatorCB(5, 5, myDisplayer);
//--------------------------------
setTimeout(myFunction, 3000);

function myFunction() {
  console.log("After calling timeout function");
}

//--------------------------------
setTimeout(function() { myFunction2("After calling timeout function--inline call"); }, 1000);

function myFunction2(value) {
  console.log(value);
}
//--------------------------------
setInterval(myFunction3, 1000);

function myFunction3() {
  let d = new Date();
console.log(
  d.getHours() + ":" +
  d.getMinutes() + ":" +
  d.getSeconds());
}
//--------------------------------
let myPromise = new Promise(function(myResolve, myReject) {
  setTimeout(function() { myResolve("After calling timeout function--promise"); }, 3000);
});

myPromise.then(function(value) {
  console.log(value);

});
//--------------------------------
// Create a Promise
const myPromise1 = new Promise((resolve, reject) => {
  setTimeout(resolve, 200, "King");
});

// Create another Promise
const myPromise2 = new Promise((resolve, reject) => {
  setTimeout(resolve, 100, "Queen");
});

// Settle All
Promise.allSettled([myPromise1, myPromise2]).then((results) =>
  results.forEach((x) => myDisplayer(x.status)),
);
//--------------------------------
async function myFunction4() {
  return "Hello";
}
myFunction4().then(
  function(value) {myDisplayer(value);}
);
//--------------------------------
async function myDisplay() {
  let myPromise = new Promise(function(resolve, reject) {
    resolve("After calling function--async/await");
  });
  console.log(await myPromise);
}

myDisplay();
//--------------------------------
async function myDisplay2() {
  let myPromise = new Promise(function(resolve, reject) {
    resolve("After calling function--async/await--no reject");
  });
  console.log(await myPromise);
}

myDisplay2();
//--------------------------------
async function myDisplay3() {
  let myPromise = new Promise(function(resolve) {
    setTimeout(function() {resolve("After calling timeout function--async/await--no reject");}, 3000);
  });
  console.log(await myPromise);
}

myDisplay3();
//--------------------------------