// function calculateCartPrice(...num1) //... is a rest operator
// {
//     return num1
// }
// console.log(calculateCartPrice(200,400,800,1200))
// function calculateCartPrice( val1,val2,...num1) //... is a rest operator
// {
//     return num1
// }
// console.log(calculateCartPrice(200,400,800,1200))


 const user={
    username:"rohit",
    price:100
 }
 function handleObject(anyobject)
 {
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
 }
//  handleObject(user)
handleObject({
    username:"rahul",
    price:123
})

const myNewArray=[200,400,600,700]

function returnSecondValue(getArray){
    return getArray[2]
}
console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200,400,600,700]));


let employee = {
    empname: "Rahul",
    department: "sales",
    details: function () {
        return this.empname +
            " works with Department " +
            this.department;
    }
};
console.log(employee.details());

// Creating the function
function Person(name, age) {
	this.name = name;
	this.age = age;
}

// Calling the function 
let person = new Person("Vikah", 22);

console.log(person.name);
console.log(person.age);
