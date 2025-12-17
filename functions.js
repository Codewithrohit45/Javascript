console.log("R");
console.log("O");
console.log("H");
console.log("I");
console.log("T");

// FUNCTOIN LIKHNE KQA TARIKA
function sayMyName()
{
    console.log("R");
    console.log("O");
    console.log("H");
    console.log("I");
    console.log("T"); 
}
//sayMyName()

// function addTwoNumbers(number1, number2)
// {
//     console.log(number1+number2);
    
// }
// addTwoNumbers(3,4)
// const result = addTwoNumbers(3,5)
// console.log("result:",result);


function addTwoNumbers(number1, number2)
{
    
//    let result= number1+number2
// return result
return number1+number2
}

const result = addTwoNumbers(3,5)
console.log("result:",result);



function loginUserMessage(userName)
{
    // if (userName==undefined) or niche dusre tarike se bhi likh sakte hai
if(!userName)
         {
        console.log("please enter useName");
        return 
    }
    return `${userName} just logged in`
}
// console.log(loginUserMessage("Rohit"))
console.log(loginUserMessage())