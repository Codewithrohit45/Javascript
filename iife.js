// immediately invoked Function Expressions(IIFE)

(function chai(){
    console.log(`DB CONNECTED`);
    
})
();
((name)=>{
    console.log(`DB CONNECTED TWO ${name}`);
}) ('rohit')
// globle scope ke pollusion se problem hota usi ke liye iife ka use hita hai