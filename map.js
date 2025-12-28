// Create an empty Map
const fruits = new Map();

// Set Map Values
fruits.set("apples", 500);
fruits.set("bananas", 300);
fruits.set("oranges", 200);
// Get Map Values
console.log(fruits.get("apples")); // Output: 500
console.log(fruits.get("bananas")); // Output: 300
console.log(fruits.get("oranges")); // Output: 200
// Get the size of the Map
console.log(fruits.size); // Output: 3
// Check if a key exists
console.log(fruits.has("apples")); // Output: true
console.log(fruits.has("grapes")); // Output: false
console.log("====================");

// Delete a key-value pair
fruits.delete("bananas");
console.log(fruits.has("bananas")); // Output: false
console.log(fruits.size); // Output: 2
fruits.clear();
console.log(fruits.size); // Output: 0
console.log("====================");


console.log(typeof fruits); // Output: object
console.log(fruits instanceof Map); // Output: true
console.log("====================");

// Create a Map
const fruits2 = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);
console.log(fruits2.get("apples")); // Output: 500
console.log(fruits2.get("bananas")); // Output: 300
console.log(fruits2.get("oranges"));; // Output: 200
console.log(fruits2.size); // Output: 3
console.log("====================");

// List all entries
let text = "";
fruits2.forEach (function(value, key) {
  text += key + ' = ' + value;
});
console.log(text); // Output: apples = 500bananas = 300oranges = 200
console.log("====================");
// List all entries
let text2 = "";
for (const x of fruits2.entries()) {
  text2 += x;
}
console.log(text2); // Output: apples,500bananas,300oranges,200
console.log("====================");
// List all keys
let text3 = "";
for (const x of fruits2.keys()) {
  text3 += x;
}
console.log(text3); // Output: applesbananasoranges
console.log("====================");
// List all values
let text4 = "";
for (const x of fruits2.values()) {
  text4 += x;
}
console.log(text4); // Output: 500300200
console.log("====================");
// Create Objects
const apples = {name: 'Apples'};
const bananas = {name: 'Bananas'};
const oranges = {name: 'Oranges'};

// Create a Map
const fruits3 = new Map();

// Add new Elements to the Map
fruits3.set(apples, 500);
fruits3.set(bananas, 300);
fruits3.set(oranges, 200);
console.log(fruits3);
// Get Map Values
console.log(fruits3.get(apples)); // Output: 500
console.log(fruits3.get(bananas)); // Output: 300
console.log(fruits3.get(oranges)); // Output: 200
console.log(fruits3.size); // Output: 3
console.log("====================");
