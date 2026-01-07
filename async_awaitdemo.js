//async await demo
const movieRating = (() => {
    return new Promise((resolve,reject) => {
        let rating = 4.5;
        if(rating>4) {
            resolve("Good Movie");
        }
        else{
            reject("Wate of your tymm");
        }
    });

});
//to call promise with async await
const movieresult = async() => {
    try{
        const result =await movieRating();
        console.log(result);

    }
    catch(error){
        console.log(error);
    }
}
movieresult();