const user = {
    username: "muditya",
    price: 999,
    welcomeMessage: function () {
        console.log(`${this.username}, welcome to site!`);
        console.log(this);

    }
}

// user.welcomeMessage();
// user.username = "hinata"
// user.welcomeMessage();

// // console.log(this);

// function chai(){
//     let username = "muditya";
//     console.log(this.username);
// }
// object mein this work krta h
//function mein nahin
// chai();

// const chai = function () {
//     let username = "muditya";
//     console.log(this.username);
// }

// arrow function
const chai = () => {
    let username = "muditya";
    console.log(this.username);
}

// chai();

// const add_two = (n1, n2) => {
//     return n1 + n2;
// }

// const add_two = (n1, n2) => n1 + n2; //implicit return (ek line mein jab ho)
// const add_two = (n1, n2) => (n1 + n2);
const add_two = (n1, n2) => ({username : "muditya"});

// console.log(add_two(5, 6));

const addone = () => {}

