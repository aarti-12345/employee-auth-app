const path = require('path');
const express = require('express');
const ejs = require('ejs');
const app = express();
const mongoose = require('mongoose');
var Employee = require('./models/employee');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URL).then(() => {
    console.log('connected to mongoDb');
})
    .catch((error) => {
        console.log('connected to mongodb');
    })
    .catch((error) => {
        console.error('error connecting to mongodb:,error');
    });

var bodyParser = require('body-parser');


app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
console.log(__dirname);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


//route for signup
app.get('/signup', (req, res) => {
    res.render('signup');
});
// route for lpage
app.post('/lpage', (req, res) => {
    Employee.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        salary: req.body.salary
    });
    console.log("created")
    res.end();
});


//route for login
app.get('/login',(req,res)=>{
    res.render('login');
});

//route for vpage
app.post('/vpage',(req,res)=>{
    Employee.find({email:req.body.email,password:req.body.password}).then((data)=>{
        (data.length>0&& data[0].password===req.body.password)?res.render("valid"):res.render("invalid");
    });
});


app.listen(8080, () => {
    console.log('run at 8080');
});
