const express = require("express").Router();
const { createUser, getAllUsers, updateUsers, deleteUsers, getUserById, loginUser } = require("../controller/testController");
const authGuard = require("../middleware/authguard");
const isAdmin = require("../middleware/isAdmin");
const fileUpload = require("../middleware/multer");
 
 
express.post("/createuser", fileUpload("image")/*body bhitra ni tei naam*/,createUser);
express.get("/getallusers",authGuard, isAdmin, getAllUsers);
express.put("/updateUsers", updateUsers); ///updateUsers/:id --
express.delete("/deleteUsers", deleteUsers);
express.get("/getuserbyid/:id", getUserById);
express.post("/loginuser", loginUser);
 
module.exports = express;