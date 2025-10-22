// singleton
// Object.create // constructor method ke through

// object literals

const mySym = Symbol("key1");

const jsUser = {
    name : "muditya",
    "full name" : "muditya lodhi",
    [mySym] : "mykey1", // symbol representation
    age : 20,
    location : "Lucknow",
    email : "mudityaraja@gmail.com",
    isLoggedIn : true,
    lastLoginDays : ["Monday","Friday"]
}

// console.log(jsUser.email);
// console.log(jsUser["email"]);
// console.log(jsUser["full name"]);
// console.log(jsUser[mySym]); // to print the symbol

jsUser.email = "muditya@google.com";
// Object.freeze(jsUser); // freez karne pe koi changes nahin kar paoge
jsUser.email = "mudiyta@chatgpt.com";
// console.log(jsUser);

jsUser.greeting = function(){
    console.log("Hello JS User");
}

jsUser.greetingTwo = function(){
    console.log(`Hello JS User, ${this.name}`);
}

// console.log(jsUser.greeting);
console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());
