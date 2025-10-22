//for-in loop

const my_Obj = {
    js : "JavaScript",
    cpp : "C++",
    rb : "ruby",
    java : "java"
}

for (const key in my_Obj) {
    // console.log(`${key} : ${my_Obj[key]}`);
}

const programming = ["js","py","java","c++","rb"];
for (const key in programming) {
    console.log(programming[key]);
    
}