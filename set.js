// Create a Set
const letters = new Set(["a","b","c"]);
console.log(letters); // Set(3) { 'a', 'b', 'c' }

// Add values to the Set
letters.add("d");
letters.add("e");
console.log(letters); // Set(5) { 'a', 'b', 'c', 'd', 'e' }

letters.add("a");
letters.add("b");
letters.add("c");
letters.add("c");
letters.add("c");
letters.add("c");
letters.add("c");
letters.add("c");
console.log(letters); // Set(5) { 'a', 'b', 'c', 'd', 'e' }

// Check if a value is in the Set
console.log(letters.has("a")); // true
console.log(letters.has("z")); // false
console.log("=========================");

// Create a Set
const letters2 = new Set();

// Create Variables
const a = "a";
const b = "b";
const c = "c";

// Add Variables to the Set
letters2.add(a);
letters2.add(b);
letters2.add(c);

console.log(letters2); // Set(3) { 'a', 'b', 'c' }

// Get the Size of the Set
console.log(letters2.size); // 3

console.log("=========================");

// Create a Set
const letters3 = new Set(["a","b","c"]);

// List all Elements
let text = "";
for (const x of letters3) {
  text += x;
}
console.log(text); // abc

console.log("=========================");
console.log(typeof(letters3));  // object
console.log(letters3 instanceof Set); // true
console.log("=========================");

// Create a Set
const letters4 = new Set(["a","b","c"]);

// Get all Values
const myIterator = letters4.values();
console.log(myIterator); // [Set Iterator] { 'a', 'b', 'c' }

// List all Values
let text4 = "";
for (const entry of myIterator) {
  text4 += entry;
}
console.log(text4); // abc
console.log("=========================");
// Create a Set
const letters5 = new Set(["a","b","c"]);

// Create an Iterator
const myIterator5 = letters5.keys();
console.log(myIterator5); // [Set Iterator] { 'a', 'b', 'c' }

// List all Elements
let text5 = "";
for (const x of myIterator5) {
  text5 += x;
}
console.log(text5); // abc
console.log("=========================");
// Create a Set
const letters6 = new Set(["a","b","c"]);

// List all Elements
let text6 = "";
for (const x of letters6.keys()) {
  text6 += x;
}
console.log(text6); // abc

console.log("=========================");
// Create a Set
const letters7 = new Set(["a","b","c"]);

// Get all Entries
const myIterator7 = letters7.entries();
console.log(myIterator7); // [Set Entries] { [ 'a', 'a' ], [ 'b', 'b' ], [ 'c', 'c' ] }

// List all Entries
let text7 = "";
for (const entry of myIterator7) {
  text7 += entry;
}
console.log(text7); // a,a b,b c,c

console.log("=========================");
// Create a Set
const letters8 = new Set(["a","b","c"]);

// List all Entries
let text8 = "";
for (const entry of letters8.entries()) {
  text8 += entry;
}
console.log(text8); // a,a b,b c,c

console.log("=========================");
