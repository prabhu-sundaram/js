const cars = ["Saab", "Volvo", "BMW"];
console.log("cars:",cars);
cars[0] = "Opel";
console.log("cars after modification:",cars);

console.log("Length of cars array:", cars.length);
cars.sort();
console.log("Sorted cars array:", cars);

console.log("=========================");

const cars2 = [];
cars2[0]= "Saab";
cars2[1]= "Volvo";
cars2[2]= "BMW";
console.log("cars2:",cars2);

const cars3 = new Array("Saab", "Volvo", "BMW");
console.log("cars3:",cars3);

console.log("cars3[0]:",cars3[0]);
console.log("cars3:",cars3[cars3.length - 1]);


console.log("=========================");

const fruits = ["Banana", "Orange", "Apple", "Mango"];
console.log(fruits.toString());
console.log(typeof fruits);

const person = ["John", "Doe", 46];
console.log(person.toString());
console.log(typeof person);

console.log("=========================");


