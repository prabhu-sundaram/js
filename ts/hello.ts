function greet(name: string): string {
  return `Hello, ${name}!`;
}

const message: string = greet("World");
console.log(message);
console.log("--------------------------------------");

// Boolean type examples
let isActive: boolean = true;
let hasPermission = false; // TypeScript infers 'boolean' type

// Output the values
console.log(isActive);
console.log(hasPermission);
console.log("--------------------------------------");

// Number type examples
let decimal: number = 6;
let hex: number = 0xf00d;      // Hexadecimal
let binary: number = 0b1010;   // Binary
let octal: number = 0o744;     // Octal
let float: number = 3.14;      // Floating point

// Output the values
console.log(decimal);
console.log(hex);
console.log(binary);
console.log(octal);
console.log(float);
console.log("--------------------------------------");

// String type examples
let color: string = "blue";
let fullName: string = 'John Doe';
let age: number = 30;
let sentence: string = `Hello, my name is ${fullName} and I'll be ${age + 1} next year.`;

// Output the values
console.log(color);
console.log(fullName);
console.log(age);
console.log(sentence);
console.log("--------------------------------------");
// BigInt type examples (ES2020+)
const bigNumber: bigint = 9007199254740991n;
const hugeNumber = BigInt(9007199254740991); // Alternative syntax

// Output the values
console.log(bigNumber);
console.log(hugeNumber);
console.log("--------------------------------------");

// Explicit type annotations
// String
let greeting: string = "Hello, TypeScript!";

// Number
let userCount: number = 42;

// Boolean
let isLoading: boolean = true;

// Array of numbers
let scores: number[] = [100, 95, 98];

// Output the values
console.log(greeting);
console.log(userCount);
console.log(isLoading);
console.log(scores);
console.log("--------------------------------------");

// Function with explicit parameter and return types
// function greet(name: string): string {
// return `Hello, ${name}!`;
// }

// TypeScript will ensure you pass the correct argument type
//greet("Alice"); // OK
console.log(greet("Alice"));
//greet(42);     // Error: Argument of type '42' is not assignable to parameter of type 'string'
//console.log(greet(42));
console.log("--------------------------------------");

// TypeScript infers 'string'
let username = "alice";

// TypeScript infers 'number'
let score = 100;

// TypeScript infers 'boolean[]'
let flags = [true, false, true];

// TypeScript infers return type as 'number'
function add(a: number, b: number) {
return a + b;
}
console.log(username);
console.log(score);
console.log(flags);
console.log(add(5, 10));
console.log("--------------------------------------");
// TypeScript infers the shape of the object
const user = {
name: "Alice",
age: 30,
isAdmin: true
};

// TypeScript knows these properties exist
console.log(user.name);  // OK
//console.log(user.email); // Error: Property 'email' does not exist
console.log("--------------------------------------");
let username2: string = "alice";
//username2 = 42; // Error: Type 'number' is not assignable to type 'string'
console.log(username2);
console.log("--------------------------------------");
let score2 = 100;  // TypeScript infers 'number'
//score2 = "high";  // Error: Type 'string' is not assignable to type 'number'
console.log(score2);
console.log("--------------------------------------");
function add2(a: number, b: number): number {
return a + b;
}

//console.log(add("5", 3)); // Error: Argument of type 'string' is not assignable to parameter of type 'number'
console.log(add2(5, 3));
console.log("--------------------------------------");
let u = true;
//u = "string"; // Error: Type 'string' is not assignable to type 'boolean'.
//Math.round(u); // Error: Argument of type 'boolean' is not assignable to parameter of type 'number'.

let v: any = true;
v = "string"; // no error as it can be "any" type
Math.round(v); // no error as it can be "any" type
console.log(v);
console.log("--------------------------------------");
let w: unknown = 1;
w = "string"; // no error
w = {
  runANonExistentMethod: () => {
    console.log("I think therefore I am");
  }
} as { runANonExistentMethod: () => void}
// How can we avoid the error for the code commented out below when we don't know the type?
//w.runANonExistentMethod(); // Error: Object is of type 'unknown'.
if(typeof w === 'object' && w !== null) {
  (w as { runANonExistentMethod: Function }).runANonExistentMethod();
}
// Although we have to cast multiple times we can do a check in the if to secure our type and have a safer casting
console.log("--------------------------------------");
function processValue(value: unknown) {
  if (typeof value === 'string') {
    // value is now treated as string
    console.log(value.toUpperCase());
  } 
  else if (Array.isArray(value)) {
    // value is now treated as any[]
    console.log(value.length);
  }
 else if (typeof value === 'number') {
    // value is now treated as number
    console.log(value.toFixed(2));
  }
  }
processValue("hello");
processValue([1, 2, 3]);
processValue(42);
console.log("--------------------------------------");
let y: undefined = undefined;
console.log(typeof y);

let z: null = null;
console.log(typeof z);
console.log("--------------------------------------");
const names: string[] = [];
names.push("Dylan"); // no error
//names.push(3); // Error: Argument of type 'number' is not assignable to parameter of type 'string'.
console.log(names);
console.log("--------------------------------------");
const names2: readonly string[] = ["Dylan"];
//names2.push("Jack"); // Error: Property 'push' does not exist on type 'readonly string[]'.
// try removing the readonly modifier and see if it works?
console.log(names2);
console.log("--------------------------------------");
const numbers = [1, 2, 3]; // inferred to type number[]
numbers.push(4); // no error
// comment line below out to see the successful assignment
//numbers.push("2"); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.
//let head: number = numbers[0]; // no error
//console.log(head);
console.log("--------------------------------------");
// define our tuple
let ourTuple: [number, boolean, string];

// initialize correctly
ourTuple = [5, false, 'Coding God was here'];

console.log(ourTuple);
console.log("--------------------------------------");
// define our tuple
let ourTuple2: [number, boolean, string];

// initialize incorrectly throws an error
//ourTuple2 = [false, 'Coding God was mistaken', 5];

//console.log(ourTuple2);
console.log("--------------------------------------");
// define our tuple
let ourTuple3: [number, boolean, string];

// initialize correctly
ourTuple3 = [5, false, 'Coding God was here'];

// We have no type safety in our tuple for indexes 3+
ourTuple3.push('Something new and wrong');

console.log(ourTuple3);
console.log("--------------------------------------");
// define our tuple
let ourTuple4: [number, boolean, string];

// initialize correctly
ourTuple4 = [5, false, 'Coding God was here'];

// We have no type safety in our tuple for indexes 3+
ourTuple4.push('Something new and wrong');

console.log(ourTuple4);

// instead use our readonly tuple
const ourReadonlyTuple: readonly [number, boolean, string] = [5, true, 'The Real Coding God'];

// throws error as it is readonly.
//ourReadonlyTuple.push('Coding God took a day off');
console.log(ourReadonlyTuple);
console.log("--------------------------------------");
