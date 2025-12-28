let text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let length = text.length;
console.log("Length of text:", length);

let text2 = "HELLO WORLD";
let char = text2.charAt(0);
console.log("Character at index 0 of text2:", char);


let char4 = text2.charCodeAt(0);
console.log("Character code at index 0 of text4:", char4);

let code = text2.codePointAt(0);
console.log("Code point at index 0 of text2:", code);

let index = text2.indexOf("WORLD");
console.log("Index of 'WORLD' in text2:", index);

let char5 = text2[0];
console.log("Character at index 0 of text2 using []:", char5);

text2[0] = "A";    // Gives no error, but does not work
console.log("text2 after trying to change first character:", text2);

const name2 = "W3Schools";
let letter = name2.at(2);
console.log("Character at index 2 of name using at():", letter);

let letter2 = name2[2];
console.log("Character at index 2 of name using []:", letter2);

