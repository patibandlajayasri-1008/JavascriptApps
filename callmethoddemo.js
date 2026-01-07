// call method
const movieInfo = {
    movieDetails:function(rating,review)
    {
        return this.heroName+" "+this.villanName+" "+review;
    }
}
const devara = {
    heroName:"NTR",
    villanName:"Ram"
}
//console.log(movieInfo.movieDetails.call(devara,4,5,"Good movie"))
// by using apply method
//console.log(movieInfo.movieDetails.apply(devara,[4.5,"Good movie"]));
//bind method
const movieResult = movieInfo.movieDetails.bind(devara,4.5,"Good movie");
console.log(movieResult());