//functions in js
function showMessage(){
    console.log("welcome to js functions");
}
showMessage();
//function with parameters
function addNumbers(a,b){
    console.log("Sum is:"+(a+b));
}
addNumbers(10,20);
//how to return value from function
function mulNumbers(a,b){
    return a*b;
}
let result =mulNumbers(5,6);
console.log(result);
//new function syntax for es6
//arrow function
const arrowDemo=()=>{
    console.log("this is arrow function");
};
arrowDemo();
//arrow function with parameter
const subNumbers=(a,b)=>{
    console.log("Sum is:"++(a+b));
}
//arrow function
const printNumbers=(a,b)=>{
    console.log(a);
    console.log(b);
}
printNumbers(10,20);
