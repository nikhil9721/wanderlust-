const express=require("express");
const router= express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const User =require("../models/user.js");
const passport=require("passport");

const{saveRedirectUrl}=require("../middileware.js");
const userControler=require("../controllers/users.js");

router.route("/signup")
.get(userControler.renderSingUP)
.post(wrapAsync(userControler.signup)
);

router.route("/login")
.get(userControler.renderlogin)
.post( saveRedirectUrl,
            passport.authenticate("local",{ failureRedirect: '/login',failureFlash:true}),userControler.login);

//logout
router.get("/logout",userControler.logOut);
module.exports =router;