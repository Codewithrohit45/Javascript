const myNums=[1,2,3]

//  const myTotal=myNums.reduce(function(acc,currval)
// {
//     console.log(`acc:${acc} and currval:${currval}`);
    
//     return acc+currval
// },0)//hamne acc ki value 0 pass kiya hai

// arrow fn se
// const myTotal=myNums.reduce((acc,curr)=>acc+curr,0)
// console.log(myTotal);


const shoppingcart=[
    {
        itemName:"js course",
        price:2200
    },
    {
        itemName:"python course",
        price:2991
    },
    {
        itemName:"java course",
        price:2400
    },
    {
        itemName:"cpp course",
        price:2900
    },

]
// is functnility me jitne price hai sabko add karenge uske liye reduce kya use hota hai

const totalPrice=shoppingcart.reduce((acc,item)=>acc+item.price,0)

console.log(totalPrice);
