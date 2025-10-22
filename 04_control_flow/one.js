//if 

const isUserloggedIn = true;
const temperature = 41;

if (temperature < 50) {
    // console.log("temperature less than 50");
} else {
    // console.log("temperature not less than 50");
}

// comparison operator
// ==, < , > , <=, >=, ===, !=, !===

const score = 200;

if (score > 100) {
    const power = "fly";
    // console.log(`user power's : ${power}`);
}

// console.log(`user power's : ${power}`);

const balance = 1000;
// if(balance > 500) console.log("yes"); // implicit

// if (balance < 600) {
//     console.log("less than 600");
// }
// else if (balance < 900) {
//     console.log("less than 900");

// } else {
//     console.log("less than 1200");
// }

const userLoggedIn = true;
const debitCard = true;
if(userLoggedIn && debitCard)
{
    console.log("Allow to buy course");
    
}

const loggedInFromGoogle = false;
const loggedInFromEmail = true;

if(loggedInFromGoogle || loggedInFromEmail)
{
    console.log("user logged in successfully.");
    
}