//  if 
// const isUserloggedIn=true
// const temperature=41
// if(temperature<50)
// {
// console.log("less than 50");

// }
// else
// {
// console.log("not");

// }
// <,>,<=,>=,==,!=,===,!==

// const score=200
// if(score>100)
// {
//     const power="fly"
//     console.log(`user power:${power}`);
    
// }
// console.log(`user power:${power}`);//var completly globle hota hai ye scope ke bahar bhi execute karta hai

// shorthand notation

// const balance=1000
// // if(balance>500) console.log("text")

// if(balance<500){
//     console.log("less than");
// }
//     else if(balance<750)
//     {
//         console.log("less than 750");
        
//     }
//     else if(balance<900)
//     {
//         console.log("less than 900");
        
//     }
//     else{
//         console.log("less than 1200");
        
//     }
    
const isUserloggedIn=true 
const debitCard=true
const loggedInFromGoogle=false
const  loggedInFromEmail=true
if(isUserloggedIn&&debitCard&&2==2)
{
    console.log("Allow to buy course");
    
}
if(loggedInFromGoogle||loggedInFromEmail)
{
console.log("userloggedIn");

}

