//callback chaining
const stdDetails = () => {
    console.log("studentInfo");
    setTimeout(() => {
        let rollNos = [1,2,3,4];
        console.log(rollNos);
        setTimeout((rollno) => {
            let data = {
                sName:"Jayaaa",
                qualification:"btech"
            }
            console.log(`student name is ${data.sName} qualification is ${data.qualification}
                roll number is ${rollno}`);
        },2000,rollNos[1]);
    },2000);
}
stdDetails();
//if we implemented with multiple callback there may be a callback hell problem