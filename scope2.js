x = 3.14;       // This will not cause an error.
myFunction2();

function myFunction2() {
  "use strict";
  y = 3.14;   // This will cause an error
}