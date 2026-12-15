const accountId = 1235
let accountEmail = "kamal@asn.com"
var accountPassword = "12345"
accountCity = "mp"
let accountstate;
// accountId = 2 // not allowed
accountEmail = "hc@hc.com"
accountPassword = "324"
accountCity = "bihar"

console.log(accountId);
/*
prefer not to use var 
bcs of issue in block scope and functional scope 
*/
console.table([accountId, accountEmail, accountPassword, accountCity,accountstate])
