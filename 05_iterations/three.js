// for of loop

// ["", "", ""]
// [{}, {} {}]

const numbers = [1, 2, 3, 4, 5]
for (const value of numbers) {
    // console.log(value);
}

const greetings = "Hello World!";
for (const greet of greetings) {
    // console.log(`each char of ${greet}`);
}

// Map
// unique key value rkhta hai

const map = new Map();
map.set('IN', "India")
map.set('LA', "Los Angeles")
map.set('UP', "Uttar Pradesh")

// console.log(map);

// for (const key of map) {
//     console.log(key);
//     // it will print array
// }

for (const [key, value] of map) { // destructuring of array
    console.log(key, " : ", value);
}

const myObj = {
    game1 : "pubg",
    game2 : "templerun"
}
// for (const [key,value] of myObj) {
//     console.log(key, " : ", value);
    
// }  // work nahin krega