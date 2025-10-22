// Immediately Invoked Function Expresiions (IIFE)

// we use IIFE to remove pollution from global scope

(function chai() {
    // named IIFE
    console.log("db connected.");
})();

// first () function rhega
// sec () function execution hoga

// (() => {
//     console.log("db connected two.");

// })();

((name) => {
    console.log(`db connected two. ${name}`);
})('mudit');

