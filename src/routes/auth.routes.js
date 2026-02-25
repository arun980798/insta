//isme sare auh relatd api hogi

const express = require("express"); 
const authcontroller = require("../controllers/auth.controller")
const authrouter = express.Router(); 
const identifyuser = require("../middlewares/auth.middleware");


authrouter.post("/rigister", authcontroller.rigistercontroller); 

authrouter.post("/login", authcontroller.logincontroller);


authrouter.get("/get-me", identifyuser, authcontroller.getMeController)


module.exports = authrouter;
