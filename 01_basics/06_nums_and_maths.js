// ********** Number **********

const score = 100;
// console.log(score);

// const balance = new Number(100);
// console.log(balance);
// console.log(balance.toString().length);
// console.log(balance.toFixed(2)); // decimal ke baad sirf 2 digit rakhega

const otherNumber = 123.8966;
// console.log(otherNumber.toPrecision(4)); // roundoff 

const hundreds = 12366000;
// console.log(hundreds.toLocaleString()); // indian system ke hisaab se karta H 'en-IN'

// ********** Maths **********

// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.round(5.68));
// console.log(Math.ceil(5.68));
// console.log(Math.floor(5.68));
// console.log(Math.min(5, 8, 6, 4));
// console.log(Math.max(5, 8, 9, 10));

console.log(Math.random());
console.log((Math.random() * 10) + 1);
console.log(Math.floor(Math.random() * 10) + 1);

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) + min);
