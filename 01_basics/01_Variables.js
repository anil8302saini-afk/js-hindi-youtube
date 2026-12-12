const accountId = 1445
let accountEmail = "anil@google.com"
var accountPassword =  "12345"
accountCity = "Jaipur"
let accountState;
// accountId = 2 not allow in java

accountEmail = "anil8302@gamil.com"
accountPassword = "830655"
accountCity = "Delhi"
console.log(accountId);
/*
prefer not to use var
because of issue in block scope and funcational secope.

*/
console.table({accountId,accountPassword,accountCity,accountState})