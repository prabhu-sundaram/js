const d = new Date();
console.log('Default Date:', d);

const d1 = new Date(2020, 11, 24, 10, 33, 30, 0);
console.log('Specific Date:', d1);

const d2 = new Date("2022-03-25");
console.log('Date from String:', d2);

const d3 = new Date(2024, 10, 18);
console.log('Another Specific Date:', d3);
const d4 = new Date("2024-10-18T00:00:00");
console.log(d4);

console.log("===================================");
const d5 = new Date();
console.log(d5.toString());
console.log(d5.toUTCString());
console.log(d5.toDateString());
console.log(d5.toISOString());
console.log(d5.toJSON());
console.log("===================================");
const d6 = new Date("2015-03");
console.log(d6.toString());
const d7 = new Date("2015");
console.log(d7.toString());
console.log("===================================");
const d8 = new Date("2015-03-25T12:00:00+05:30");
console.log(d8.toString());
console.log("===================================");

let msec = Date.parse("March 21, 2012");
const d9 = new Date(msec);
console.log(d9.toString());
console.log("===================================");

const d10 = new Date("2021-03-25");
console.log(d10.getFullYear());
console.log(d10.getMonth());
console.log(d10.getDate());
console.log(d10.getDay());
console.log("===================================");

console.log(d10.getUTCFullYear());
console.log(d10.getUTCMonth());
console.log(d10.getUTCDate());
console.log(d10.getUTCDay());
console.log("===================================");

console.log(d10.getHours());
console.log(d10.getMinutes());
console.log(d10.getSeconds());
console.log(d10.getMilliseconds());
console.log(d10.getTime());
console.log("===================================");

console.log("Timezone Offset:", d10.getTimezoneOffset());
console.log("===================================");
console.log("Date now:",Date.now());
console.log("===================================");
const d11 = new Date("January 01, 2025");
d11.setFullYear(2026);
d11.setMonth(11);
d11.setDate(25);
d11.setHours(10);
d11.setMinutes(30);
d11.setSeconds(45);
d11.setMilliseconds(500);
console.log(d11.toString());
console.log("===================================");
d11.setUTCFullYear(2027);
d11.setUTCMonth(10);
d11.setUTCDate(15);
d11.setUTCHours(5);
d11.setUTCMinutes(15);
d11.setUTCSeconds(30);
d11.setUTCMilliseconds(250);
console.log(d11.toString());
console.log("===================================");
