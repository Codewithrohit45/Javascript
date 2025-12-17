// for
for (let index = 0; index <10; index++) {
    const element = index;
    
    if (element==5) {
        console.log("5 is a best number");
        
    }
    console.log(element);
    
}
// console.log(element);

// two loop
// for (let i = 0; i < 10; i++) {
//     console.log(`outerloop value :${i}`);
//     for (let j = 0; j <=10; j++) {
//         // console.log(`inner loop value ${j} and inner loop ${i}`);
//         console.log(i+'*'+j+'=' + i*j);
        
        
//     } 


    
    
// }

// array se loop print

// let myArray=["flash","batman","superman"]

// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
    
//     console.log(element);
    
// }


// break and continue

// for (let index = 1; index <=20; index++) {
//     if(index==5)
//     {
//         console.log(`delected 5`);
//         break
        
//     }
//     console.log(`value of i is ${index}`);
    
// }

for (let index = 1; index <=20; index++) {
    if(index==5)
    {
        console.log(`delected 5`);
        continue //continue ek baar maph kar deta hai
        
    }
    console.log(`value of i is ${index}`);
}
