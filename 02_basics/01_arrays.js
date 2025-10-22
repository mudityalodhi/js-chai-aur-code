// Arrays

const myArr = [0, 1, 2, 3, 4, 5];
// console.log(myArr[0]);

// const myHeroes = ["spiderman","ironman","thor","Hulk"];
// console.log(myHeroes[2]);

// myArr.push(6); // add an element to last
// myArr.push(7);
// myArr.pop(); // remove an element to last

myArr.unshift(9); // add an element to the start
myArr.shift(); // remove an element to the start

// console.log(myArr.includes(9));
// console.log(myArr.indexOf(4));

const newArr = myArr.join();
// console.log(myArr);
// console.log(newArr);

// slice() and splice()
console.log("A ",myArr);

const myN1 = myArr.slice(1,3);
console.log(myN1);
console.log("B ",myArr);

const myN2 = myArr.splice(1,3); // splice manipulates original array but slice didn't
console.log("C ",myArr);
console.log(myN2);