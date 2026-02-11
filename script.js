// Execution Context
var x = 7;
function cube(num) {
  let result = num ** 3; 
  return result;
}

var cubedValue = cube(x);
console.log("Cubed Value:", cubedValue);

// Hoisting
console.log(bar); 
hoistMe();        

var bar = 20;

function hoistMe() {
  console.log("Hoisted function called!");
}

// Scope & Lexical Environment
function parent() {
  let parentVar = "I am parent";
  
  function child() {
    console.log("Accessing from child:", parentVar);
  }
  child();
}
parent();

// Closures
function createAdder(x) {
  return function(y) {
    console.log(x + y);
  };
}

const add5 = createAdder(5);
add5(10); 
add5(20); 


// Functions & Callbacks
function processUser(name, callback) {
  console.log("Processing user:", name);
  callback(name);
}

processUser("Alice", (username) => {
  console.log("Welcome,", username);
});


// setTimeout & Event Loop
console.log("First");

setTimeout(() => {
  console.log("Middle");
}, 0);

console.log("Last");


// Block Scope & Shadowing
var a = 10;
{
  let a = 99;
  console.log("Inside block:", a); 
}
console.log("Outside block:", a); 


// var/let/const
let name = "John";
const BIRTH_YEAR = 1990;
var city = "New York";

console.log(name, BIRTH_YEAR, city);


// Higher Order Functions
const numbers = [5, 10, 15, 20];

const tripled = numbers.map(n => n * 3);
const greaterThan10 = numbers.filter(n => n > 10);
const product = numbers.reduce((acc, curr) => acc * curr, 1);

console.log(tripled, greaterThan10, product);


// setTimeout
setTimeout(() => {
  console.log("This prints after 2 seconds");
}, 2000);
