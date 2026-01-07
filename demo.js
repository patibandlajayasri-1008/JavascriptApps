
let marks=80;
let grade;
if(marks>90){
    grade = "A";
}else if(marks>80 &&marks<=90){
     grade ="B";
}
else if(marks<=80 && marks >=70){
    grade = "C";
}
else if(marks<=70 && marks>=60){
    grade = "D";
}
else if(marks<60){
    grade ="E";
}
else{
    grade = "F"
}
console.log("Marks:", marks);
console.log("Grade:",grade);
