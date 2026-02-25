const fs = require('fs');

fs.readFile('./readme.txt', 'utf8', (err, data) => {
    console.log(data);  
})
console.log("data");
