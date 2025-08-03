const product = require('express').Router();
const testController = require('../controller/testController');

product.post('/register', testcontroller.createUser)
product.post('/login', testcontroller.loginUsers)
product.get('/viewprofile',testcontroller.viewprofile)
product.get('/changepassword',testcontroller.changepassword)
product.get('/profilechange',testcontroller.profilechange)


module.exports = product;
