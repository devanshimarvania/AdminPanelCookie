const express = require('express');

const port = 9000;

const db = require('./config/db');

const cookieParser = require('cookie-parser');

const path = require('path');

const app = express();

app.set('view engine', 'ejs');

app.use(cookieParser());

app.use(express.urlencoded());

app.use(express.static('public'));

app.use('/', require('./routes/adminRoutes'));

app.listen(port,(err) => {
    if(err){
        console.log("Error to Start Server......");        
    }
    else{
        console.log(`Server running at http://localhost:${port}`);
    }
});