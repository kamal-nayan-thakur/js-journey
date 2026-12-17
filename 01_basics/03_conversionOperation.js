let score ="33"
const {score} = req.body 
console.log(typeof score );
console.log(typeof(score));
let valueInNumber = Number(score)
console.log(typeof valueInNumber );
console.log( valueInNumber );

//  "33"=>33
// "33abc"=> NaN(not a number )
// true => 1; false => 0
// ""=> false ; "ajsj"=> true 

let isLoggedIn =1
let BooleanIsloggedIn = Boolean(isLoggedIn)
console.log(BooleanIsloggedIn);
