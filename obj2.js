const car = {type:"Fiat", model:"500", color:"white"};
console.log(car);
carStr = JSON.stringify(car);
console.log(carStr);
const car2 = JSON.parse(carStr);
console.log(car2);
car2.color="red";
console.log(car2);
console.log("===================================");
const person2 = {firstName:"John", lastName:"Doe", age:50, eyeColor:"blue"};
console.log(person2);

// Create an Object
const person = {};

// Add Properties
person.firstName = "John";
person.lastName = "Doe";
person.age = 50;
person.eyeColor = "blue";

console.log(person);

// Create an Object
const person3 = new Object({
  firstName: "John",
  lastName: "Doe",
  age: 50,
  eyeColor: "blue"
});
console.log(person3);
console.log(person3.lastName);
console.log(person3["lastName"]);
let x2="lastName";
console.log(person3[x2]);
console.log("===================================");

const person4 = {
  firstName: "John",
  lastName : "Doe",
  id       : 5566,
  fullName : function() {
    return this.firstName + " " + this.lastName;
  }
};
console.log(person4);
console.log(person4.fullName());
let x="fullName";
console.log(person4[x]());
person.nationality = "English";
console.log(person);


person.name = function () {
  return (this.firstName + " " + this.lastName).toUpperCase();
};
console.log(person.name());
console.log("============== delete=====================");

delete person.age;
console.log(person);

delete person["lastName"];
console.log(person);



console.log("===================================");
console.log("============constructor======================");

function Person(first, last, age, eye) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eye;
    this.nationality = "English";

}
const myFather = new Person("John", "Doe", 50, "blue");
const myMother = new Person("Sally", "Rally", 48, "green");
console.log('myFather:',myFather);
console.log('myMother:',myMother);

console.log("===================================");
console.log("============nested objects======================");

myObj = {
  name:"John",
  age:30,
  myCars: {
    car1:"Ford",
    car2:"BMW",
    car3:"Fiat"
  }
}
console.log(myObj);
console.log("===================================");

console.log(myObj.myCars);
console.log(myObj.myCars.car1);
console.log(myObj.myCars["car1"]);
//console.log(myObj[myCars][car1]);
console.log(myObj["myCars"]["car1"]);
console.log("===================================");

let y="myCars";
console.log(myObj[y]["car1"]);
let z="car1";
console.log(myObj[y][z]);
console.log("===================================");

// Create an Object
const person5 = {
  name: "John",
  age: 30,
  city: "New York"
};

// Build a Text
let text = "";
for (let x in person5) {
  text += person5[x] + " ";
};
console.log(text);
console.log("===================================");

// Create an Array
const myArray = Object.values(person5);
console.log(myArray);
// Stringify the Array
let text2 = myArray.toString();
console.log(text2);
console.log("===================================");

const fruits = {Bananas:300, Oranges:200, Apples:500};

let text3 = "";
for (let [fruit, value] of Object.entries(fruits)) {
  text3 += fruit + ": " + value + "<br>";
}
console.log(text3);
console.log("===================================");
// Stringify Object
let text4 = JSON.stringify(person5);
console.log(text4);
console.log("===================================");
