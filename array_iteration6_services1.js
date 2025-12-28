var fs = require('fs');
var contents = require("./services1.json");
console.log('--------------------');
//console.log(contents);
console.log('--------------------');
for(i in contents.services){
    console.log(i);
    //console.log(contents.services[i]);
    console.log(contents.services[i].F);

};
console.log('--------------------');
