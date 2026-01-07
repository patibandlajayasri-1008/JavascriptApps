//arrays in js
let pnames = ["vivo","poco","realme","samsung"] //literal syntax
let prices = new Array (20000, 30000, 50000, 40000); //object syntax
//to get values
console.log(pnames[3]);
for(let names of pnames){
    console.log(names);
}
//for each method
let productNeedss = pnames.forEach((val)=>{
    console.log(val);
});//known as callback values
//to add values in array
//push method,unshift,splice methods use to add arrays
//push method
pnames.push("oppo");
console.log(pnames);
//unshift
pnames.unshift("redmi");
console.log(pnames);
//splice
pnames.splice(4);
console.log(pnames);

console.log(pnames.slice(2, 4)); //removes inbetween elements
console.log(pnames.slice(-4, -2));

// to sort
prices.reverse();
console.log(prices);

//to update
pnames[2] = "JAYA";
console.log(pnames);

//to concat
let pnames2 = ["windows", "macbook"];
console.log(pnames.concat(pnames2));

//new technique-spread operator
let brands = [...pnames, ...pnames2]; //does concatenation
console.log(brands);
//array advanced methods(es6 arrays)
//reduce methods
let sum = prices.reduce((tot,val)=>{
    return tot+val;
});
console.log(sum);
//map method
let offerPrice = prices.map((val) => {
    return val - 4000;
});
console.log(offerPrice);
//i need to explore more


