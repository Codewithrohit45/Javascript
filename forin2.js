const myObject ={
    js:'javascript',
    cpp:'C++',
    rb:'Ruby',
    js:'javascript'
}
for (const key in myObject) {
   console.log(myObject[key]);
   console.log(`${key} shortcut is for ${myObject[key]}`);
   
   
}

const array=["js","cpp","c","py"]

for (const key in array) {
  console.log(key);
  console.log(array[key]);
  
  
}

// for of loop me value aata hai aur for in loop me key aaata hai