//loops in js
//for loop

for(let i=0;i<=10;i++){
    console.log("i value is:",+i);
}
//while loop
let j=1;
while(j<=10){
    console.log("j value is:",+j);
    j++;
}
//do while
let n=1;
do{
    console.log("n value is:",n);
    n++;
} while(n<=10);
//new loops in advanced js(es6)
//for of and for in
//these loops are used to work with iterables(strings,arrays,objects)
let pnames=["vivo","poco","realme","samsung"];
for(let names of pnames){
    console.log(names);
}
let einfo={
    eid:1008,
    ename:"jayaa",
    esal:70000
}
for (let info in einfo){
    console.log(einfo[info]);
}
//if we need to access array we use for-of
//if we need to access array we use for-in

