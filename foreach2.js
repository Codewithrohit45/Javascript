// const coding =["js","ruby","py","cpp"]

// // for each koyi bhi value return nhi karta hai

// const values=coding.forEach((item)=>
// {
//     console.log(item);
//     return item
    
// })
// console.log(values);

// const myNums=[1,2,3,4,5,6,7,8,9,10]

// // const newNums=myNums.filter((num)=>num>4)
// // or
// const newNums=myNums.filter((num)=>{
//     num>4 //jab hum scope use karte to output me empty print hota hai isliye hum return use karte hai

// })
// console.log(newNums);
// filter ke jagah pe foreach use karte to kya hota


const books=[

    {
        litle:'Book One',genre:'fiction',publish:1981,edition:2004
    },
    {
        litle:'Book Two',genre:'Non-fiction',publish:1992,edition:2002
    },
    {
        litle:'Book Three',genre:'history',publish:1980,edition:2001
    },
    {
        litle:'Book Four',genre:'fiction',publish:1986,edition:2005
    },
    {
        litle:'Book Five',genre:'science',publish:2001,edition:2004
    },
    {
        litle:'Book Six',genre:'history',publish:2000,edition:2002
    },
    {
        litle:'Book Seven',genre:'Non-fiction',publish:1989,edition:2006
    },
    {
        litle:'Book Eight',genre:'fiction',publish:1988,edition:2008
    },
    
    

];
// let userBooks=books.filter((bk)=>bk.genre==='history')

// console.log(userBooks);

// print jo book 2000 ke baad publish huyi hai
userBooks=books.filter((ck)=>{
    return ck.publish>=2000 && ck.genre==='history'
})
console.log(userBooks);

