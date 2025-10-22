const user = "m@google.com";

if (user) {
    console.log("got user email.");

} else {
    console.log("don't have email");

}

// falsy values
// false, 0, -0, bigInt 0n, null, "", undefined, NaN

// truthy values
// "0", 'false', " ", [], {}, function(){}

//emmpty array
// const myarr = [];
// if (myarr.length === 0) {
//     console.log("empty array.");
// }

// empty object
// const myObj = {};
// if (Object.keys(myObj).length === 0) {
//     console.log("empty object.");
// }

// Nullish Coalescing Operator (??) null undefined

let value1;
// value1 = 5 ?? 10;
// value1 = null ?? 10;
// value1 = null ?? 10 ?? 20;
// value1 = undefined ?? 15;

// console.log(value1);

// Ternary operator

// condition ? true : false

const price = 100;
price <= 80 ? console.log("less than 80") : console.log("more than 80");

