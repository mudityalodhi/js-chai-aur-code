const coding = ["js", "py", "java", "c++", "rb"];

coding.forEach(function (item) {
    // console.log(item);
})

coding.forEach((value) => {
    // console.log(value);
})

function printMe(item) {
    // console.log(item);
}
// coding.forEach( printMe);

coding.forEach( (item, index, arr) => {
    // console.log(item, index, arr);
})

const myCoding = [
    {
        languageName : "java",
        languageNameExtension : "java"
    },
    {
        languageName : "python",
        languageNameExtension : "py"
    },
    {
        languageName : "javascript",
        languageNameExtension : "js"
    },
];

myCoding.forEach( (item) => {
    console.log(item.languageName);
})

//8:23