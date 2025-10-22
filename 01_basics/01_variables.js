const accountID = 14512;
let accountEmail = "muditya@gmail.com";
var accPassword = "123456";
cityName = "Lucknow";

// accountID = 5641; // can't be change
console.log(accountID);

accountEmail = "abc@gmail.com";
accPassword = "121212";
cityName = "Delhi";
let accountState;

/* 
prefer not to use var 
due to issue in block scope and function scope
*/
console.table([accountEmail, accPassword, cityName, accountState]);