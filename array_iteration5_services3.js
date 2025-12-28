var fs = require('fs');
var contents = require("./services3.json");
console.log('--------------------');
//console.log(contents);
console.log('--------------------');
for(i in contents.services){
    console.log(i);
    console.log(contents.services[i]);
    //console.log(contents.services[i]["Service code"]);
    //console.log(contents.services[i].["Service code"]);

};
console.log('--------------------');
