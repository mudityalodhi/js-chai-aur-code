// for loop

for (let i = 1; i <= 10; i++) {
    const element = i;
    // console.log(element);

}

for (let i = 1; i <= 10; i++) {
    // console.log(`Outer loop value : ${i}`);
    // console.log(`Table Of ${i}`);
    for (let j = 1; j <= 10; j++) {
        // console.log(`Inner loop value : ${j} and Outer loop " ${i}`);
        // console.log(`${i} * ${j} = ${i*j}`);
    }
}

const myHeroes = ["Thor", "Hulk", "IronMan"];
for (let i = 0; i < myHeroes.length; i++) {
    const element = myHeroes[i];
    // console.log(element);   
}


// break and continue

// for (let i = 1; i <= 20; i++) {
//     if(i == 5)
//     {
//         console.log(`detected 5`);
//         break;
//     }
//     console.log(`Value of i is ${i}`);
// }

for (let i = 1; i <= 20; i++) {
    if(i == 5)
    {
        console.log(`detected 5`);
        continue;
    }
    console.log(`Value of i is ${i}`);
}