// Try playing around with modifying properties and adding ones to see what happens
var car = {
    type: "Toyota",
    model: "Corolla",
    year: 2009
};
console.log(car);
console.log("--------------------------------------");
var car2 = {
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
var car4 = {
    type: "Toyota"
};
car4.mileage = 2000;
console.log(car4);
console.log("--------------------------------------");
var nameAgeMap = {};
nameAgeMap.Jack = 25; // no error
//nameAgeMap.Mark = "Fifty"; // Error: Type 'string' is not assignable to type 'number'.
console.log(nameAgeMap);
console.log("--------------------------------------");
var CardinalDirections;
(function (CardinalDirections) {
    CardinalDirections[CardinalDirections["North"] = 0] = "North";
    CardinalDirections[CardinalDirections["East"] = 1] = "East";
    CardinalDirections[CardinalDirections["South"] = 2] = "South";
    CardinalDirections[CardinalDirections["West"] = 3] = "West";
})(CardinalDirections || (CardinalDirections = {}));
;
var currentDirection = CardinalDirections.North;
// North is the first value so it logs '0'
console.log(currentDirection);
console.log(CardinalDirections[currentDirection]);
console.log(CardinalDirections.North); // logs '0'
console.log(CardinalDirections.East); // logs '1'
console.log(CardinalDirections.South); // logs '2'
console.log(CardinalDirections.West); // logs '3'
console.log(CardinalDirections[0]); // "North"
console.log(CardinalDirections[1]); // "East"
console.log(CardinalDirections[2]); // "South"
console.log(CardinalDirections[3]); // "West"
// throws error when commented in as 'North' is not a valid enum
// currentDirection = 'North'; 
// Error: "North" is not assignable to type 'CardinalDirections'.
console.log("--------------------------------------");
