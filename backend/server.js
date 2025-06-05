const http = require('http');

const dummyJSON = require('../backend/data.json')

const PORT = 4000;

http.createServer((req,res)=>{
    console.log('Server running on '+ PORT);
    res.write(JSON.stringify(dummyJSON))
    res.end();
}).listen(PORT);

