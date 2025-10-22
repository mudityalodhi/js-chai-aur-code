const name = "muditya";
const repoCount = 50;

// console.log(name + repoCount);

console.log(`Hello my name is ${name} and my repocount is ${repoCount}`); // sting interpolation

const gameName = new String('muditya-ml-com');
// console.log(gameName[0]);
// console.log(gameName.__proto__);

// console.log(gameName.length);
// console.log(gameName.toUpperCase());
// console.log(gameName.charAt(2));
// console.log(gameName.indexOf('b'));

const newString = gameName.substring(0,4);
console.log(newString);

const anotherString = gameName.slice(-8,4);
console.log(anotherString);

const newString1 = "    muditya   ";
console.log(newString1);
console.log(newString1.trim());

const url = "https://muditya.com/muditya%20lodhi";
console.log(url.replace('%20','-'));

console.log(url.includes('muditya'));

console.log(gameName.split('-'));

