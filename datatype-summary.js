// there are two type data types 
//1 premitive
//2 reference
//premitive 7 type: string ,number,boolean ,null,undefined,symbol,bigint
// referance : array ,objects,functios


const score=100
const scoreValue=100.3
const isLogIn=false
const outsideTemp=null
let userEmial;

const id=Symbol('123')
const anotherId=Symbol('123')
console.log(id==anotherId);

const bigN=34544555555n

// referance example
const person=["saktiman","naagraj","doaga"]
let myObj={
    name:"rohit",
    age:21,
}

//function ex
const myFunction=function()
{
    console.log("Hello World");
}
// data type ka name pata karne ke liye typeof ka use jaise hi typeof ke baad variable ka naem de denge wo bata dega kaun sa data type hai
console.log(typeof scoreValue );
console.log(typeof myFunction);
