const express = require("express");
const postrouter = express.Router();
const postcontroller = require("../controllers/post.controllers");
const multer = require("multer");
const uplode = multer({ storage: multer.memoryStorage() });
const identifyuser = require("../middlewares/auth.middleware");

postrouter.post("/",uplode.single("imgurl"),identifyuser,postcontroller.createpostcontroller,);

postrouter.get("/", identifyuser, postcontroller.getpostcontroller);

postrouter.get("/details/:postid",identifyuser,postcontroller.getpostdetailscontroller,);

postrouter.post("/like/:postid",identifyuser,postcontroller.likepostcontroller,);

module.exports = postrouter;
