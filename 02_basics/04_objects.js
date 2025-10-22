// const tinderUser = new Object() // singleton object
const tinderuser = {} // non-singleton

tinderuser.id = "123abc";
tinderuser.name = "sam";
tinderuser.isLoggenIn = false;
// console.log(tinderuser);

const regularUser = {
    email: "someuser@gmailcom",
    fullName: {
        userfullName: {
            fullName: "muditya",
            lastName: "lodhi"
        }
    }
}

// console.log(regularUser.fullName.userfullName);

const obj1 = { 1: "a", 2: "b" }
const obj2 = { 3: "c", 4: "d" }

// const obj3 = {obj1,obj2}
// const obj3 = Object.assign({}, obj1, obj2);
const obj3 = {...obj1,...obj2}
// console.log(obj3);

const users = [
    {
        id : 1,
        email : "m@gmail.com"
    },
    {
        id : 1,
        email : "m@gmail.com"
    },
    {
        id : 1,
        email : "m@gmail.com"
    },
]
 users[1];
//  console.log(tinderuser);

//  console.log(Object.keys(tinderuser));
//  console.log(Object.values(tinderuser));
//  console.log(Object.entries(tinderuser));

//  console.log(tinderuser.hasOwnProperty("isLoggedIn"));

 const course = {
    courseName : "JS in hindi",
    price : 999,
    courseInstructor : "hitesh"
 }
 
//  course.courseInstructor

const {courseInstructor : instructor} = course; // de-structuring
// console.log(courseInstructor);
console.log(instructor);

// JSON 

// {
//     "name" : "muditya",
//     "age" : 20
// }