let courses = ["HTML", "CSS", "JavaScript", "React"];
let otherCourses = ["Node.js", "Expess.js"];

// Concatenate both arrays
let concateArray = courses.concat(otherCourses);

console.log("Concatenated Array: ", concateArray);

// Declare three arrays
let arr1 = [11, 12, 13];
let arr2 = [14, 15, 16];
let arr3 = [17, 18, 19];

let newArr = arr1.concat(arr2, arr3);
console.log(newArr);


 const all_new_courses =[...courses,...otherCourses]
console.log(all_new_courses);

const another_array=[1,2,3,[4,5,6],7,[8,9,[7,6]]]
const real_another_array=another_array.flat(Infinity)
console.log(real_another_array);


Array.isArray("rohit")
console.log(Array.from("rohit"));
console.log(Array.from({name:"rohit"}))  //interesting

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3));
