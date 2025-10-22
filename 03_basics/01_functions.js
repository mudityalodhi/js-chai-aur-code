
function saymyName() {
    console.log("M");
    console.log("U");
    console.log("D");
    console.log("I");
    console.log("T");
    console.log("Y");
    console.log("A");
}

// saymyName();

// function addTwoNumber(num1, num2) {
//     console.log(num1 + num2);
// }
function addTwoNumber(num1, num2) {
    return num1 + num2;
}

const result = addTwoNumber(5, 5);
// console.log(result);
// console.log(typeof result);

function loginUserMessage(username = "sam") {
    if (!username) {
        console.log("Please enter a username!");
        return;
    }
    return `${username} :: just logged in...`;
}

// console.log(loginUserMessage("muditya_raja"));
// console.log(loginUserMessage("Muditya"));

function calculateCartPrice(...num1){ // ...num1 -> rest 
    return num1;
}

// in rest, we can give any num of parameter
// console.log(calculateCartPrice(200,220,622,199));

const user = {
    username : "muditya",
    price : 1999
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);
}

// handleObject(user);
handleObject({
    username : "sam",
    price : 200
})

const myNewArray = [200,400,850,600];

function returnSecondValue(getArray){
    return getArray[1];
}

console.log(returnSecondValue(myNewArray));
