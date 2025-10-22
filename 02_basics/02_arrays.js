const marvel_Heroes = ["Thor","IronMan","Hulk"];
const dc_Heroes = ["Superman","Flash","Batman"];

// marvel_Heroes.push(dc_Heroes);

// console.log(marvel_Heroes);
// console.log(marvel_Heroes[3][1]);

// const allHeroes =  marvel_Heroes.concat(dc_Heroes); // concat returns new array
// console.log(allHeroes);

const all_newHeroes = [...marvel_Heroes,...dc_Heroes];
// console.log(all_newHeroes);

const anotherArr = [1,2,3,[4,5],6,[7,8,[4,5,[5]]]];
const new_anotherArr = anotherArr.flat(Infinity);
console.log(new_anotherArr);

console.log(Array.isArray("Muditya")); // give true/false
console.log(Array.from("Muditya")); // creates an array
console.log(Array.from({name : "muditya"})); // interesting

let score1 = 100;
let score2 = 200;
let score3 = 300;

console.log(Array.of(score1,score2,score3));
