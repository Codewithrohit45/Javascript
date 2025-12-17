const name="rohit"
const repoCount=50
console.log(name+ repoCount+ "value");
console.log(`hello my name is ${name} and my reop count is ${repoCount}`);


const gameName=new String('rohir-rg')
console.log(gameName[0]);
console.log(gameName.length);
console.log(gameName.__proto__);
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('o'));
console.log(gameName.length);


const newString=gameName.substring(0,4)
console.log(newString);

const anotherString=gameName.slice(-8,4)
console.log(anotherString);

const newStringOne="   rohit   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url="https:/rohit.com/rohit%20gupta"
console.log(url.replace('%20','-'))
console.log(url.includes('rohit'))
console.log(url.includes('rahul'))


console.log(gameName.split('-'));