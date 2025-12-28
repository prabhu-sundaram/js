// Try playing around with modifying properties and adding ones to see what happens
const car: { type: string, model: string, year: number } = {
  type: "Toyota",
  model: "Corolla",
  year: 2009
};

console.log(car);
console.log("--------------------------------------");
const car2 = {
  type: "Toyota",
};

car2.type = "Ford"; // no error

//car2.type = 2; // Error: Type 'number' is not assignable to type 'string'.

console.log(car2);
console.log("--------------------------------------");
// const car3: { type: string, mileage: number } = { // Error: Property 'mileage' is missing in type '{ type: string; }' but required in type '{ type: string; mileage: number; }'.
//   type: "Toyota",
// };
// car3.mileage = 2000;

// no error on optional property, remove it and see what happens
const car4: { type: string, mileage?: number } = {
  type: "Toyota"
};

car4.mileage = 2000;

console.log(car4);
console.log("--------------------------------------");
const nameAgeMap: { [index: string]: number } = {};

nameAgeMap.Jack = 25; // no error

//nameAgeMap.Mark = "Fifty"; // Error: Type 'string' is not assignable to type 'number'.

console.log(nameAgeMap);
console.log("--------------------------------------");
enum CardinalDirections {
  North,
  East,
  South,
  West
};
            
let currentDirection = CardinalDirections.North;

// North is the first value so it logs '0'
console.log(currentDirection);
console.log(CardinalDirections[currentDirection]);

console.log(CardinalDirections.North); // logs '0'
console.log(CardinalDirections.East); // logs '1'
console.log(CardinalDirections.South); // logs '2'
console.log(CardinalDirections.West); // logs '3'

console.log(CardinalDirections[0]);    // "North"
console.log(CardinalDirections[1]);    // "East"
console.log(CardinalDirections[2]);    // "South"
console.log(CardinalDirections[3]);    // "West"
// throws error when commented in as 'North' is not a valid enum
// currentDirection = 'North'; 
// Error: "North" is not assignable to type 'CardinalDirections'.
console.log("--------------------------------------");

enum CardinalDirections2 {
  North = 1,
  East,
  South,
  West
};

// logs 1 since we initialized the first value to something other than '0'
console.log(CardinalDirections2.North);

// logs 4 as it continued on from the initial '1' value
console.log(CardinalDirections2.West);
console.log("--------------------------------------");
enum StatusCodes {
  NotFound = 404,
  Success = 200,
  Accepted = 202,
  BadRequest = 400
};

// logs 404
console.log(StatusCodes.NotFound);

// logs 200
console.log(StatusCodes.Success);
console.log("--------------------------------------");
enum CardinalDirections3 {
  North = 'North',
  East = "East",
  South = "South",
  West = "West"
};

// logs "North"
console.log(CardinalDirections3.North);

// logs "West"
console.log(CardinalDirections3.West);
console.log("--------------------------------------");
// Try creating a new Car using the alias provided
type CarYear = number;
type CarType = string;
type CarModel = string;
type Car = {
  year: CarYear,
  type: CarType,
  model: CarModel
};

const carYear: CarYear = 2001
const carType: CarType = "Toyota"
const carModel: CarModel = "Corolla"
const car5: Car = {
  year: carYear,
  type: carType,
  model: carModel
};

console.log(car5);
console.log("--------------------------------------");
type Animal = { name: string };
type Bear = Animal & { honey: boolean };
const bear: Bear = { name: "Winnie", honey: true };
console.log(bear);
console.log("--------------------------------------");

type Status = "success" | "error";
let response: Status = "success";
// response = "loading"; // Error: Type '"loading"' is not assignable to type 'Status'.

console.log(response);  
console.log("--------------------------------------");
// Try creating a new interface using it below
interface Rectangle {
  height: number,
  width: number
};

const rectangle: Rectangle = {
  height: 20,
  width: 10
};

console.log(rectangle);
console.log("--------------------------------------");
interface Animal2 { name: string; } 
interface Animal2 { age: number; } 
const dog: Animal2 = { name: "Fido", age: 5 };
console.log(dog);
console.log("--------------------------------------");
// Try creating a new interface and extending it like below

interface ColoredRectangle extends Rectangle {
  color: string
}

const coloredRectangle: ColoredRectangle = {
  height: 20,
  width: 10,
  color: "red"
};

console.log(coloredRectangle);
console.log("--------------------------------------");

function printStatusCode(code: string | number) {
  console.log(`My status code is ${code}.`)
}

printStatusCode(404);
printStatusCode('404');
// printStatusCode(true); // Error: Argument of type 'boolean' is not assignable to parameter of type 'string | number'.
console.log("--------------------------------------");
// function printStatusCode2(code: string | number) {
//   console.log(`My status code is ${code.toUpperCase()}.`) // error: Property 'toUpperCase' does not exist on type 'string | number'. Property 'toUpperCase' does not exist on type 'number'
// }
function printStatusCode2(code: string | number) {
  if (typeof code === "string") {
    console.log(`My status code is ${code.toUpperCase()}.`)
  } else {
    console.log(`My status code is ${code}.`)
  } 
}

printStatusCode2(404);
printStatusCode2('404');
console.log("--------------------------------------");

// the `: number` here specifies that this function returns a number
function getTime(): number {
  return new Date().getTime();
}

console.log(getTime());
console.log("--------------------------------------");
function printHello(): void {
  console.log('Hello!');
}

printHello();
console.log("--------------------------------------");
function multiply(a: number, b: number) {
  return a * b;
}

console.log(multiply(2,5));
// console.log(multiply(2,'5')); // Error: Argument of type 'string' is not assignable to parameter of type 'number'.
console.log("--------------------------------------");
// the `?` operator here marks parameter `c` as optional
function add(a: number, b: number, c?: number) {
  return a + b + (c || 0);
}
console.log(add(2,3,4));
console.log(add(2,3));
console.log("--------------------------------------");
function pow(value: number, exponent: number = 10) {
  return value ** exponent;
}
console.log(pow(2,2));
console.log(pow(2));
console.log("--------------------------------------");
function divide({ dividend, divisor }: { dividend: number, divisor: number }) {
  return dividend / divisor;
}
console.log(divide({ dividend: 10, divisor: 2 }));
// console.log(divide({ dividend: 10, divisor: '2' })); // Error: Type 'string' is not assignable to type 'number'.
console.log("--------------------------------------");
function add2(a: number, b: number, ...rest: number[]) {
  return a + b + rest.reduce((p, c) => p + c, 0);
}

console.log(add2(10,10,10,10,10));
console.log(add2(10,10));
console.log("--------------------------------------");
type Negate = (value: number) => number;

// in this function, the parameter `value` automatically gets assigned the type `number` from the type `Negate`
const negateFunction: Negate = (value) => value * -1;

console.log(negateFunction(10));
console.log("--------------------------------------");
let x: unknown = 'hello';
console.log((x as string));
console.log((x as string).length);

let x2: unknown = 4;
console.log((x2 as string).length); // prints undefined since numbers don't have a length

//console.log((4 as string).length); // Error: Conversion of type 'number' to type 'string' may be a mistake because neither type sufficiently overlaps with the other. If this was intentional, convert the expression to 'unknown' first.

console.log("--------------------------------------");
let x3: unknown = 'hello';

console.log((<string>x3).length);
console.log((<string>x3).toUpperCase());
console.log("--------------------------------------");

let x4 = 'hello';

//console.log(((x4 as unknown) as number).length); // x4 is not actually a number so this will return undefined
console.log("--------------------------------------");

