const User=require("../models/user");
//sign up form 
module.exports.renderSingUP=(req,res)=>{
res.render("user/signup.ejs");
};
//signup
module.exports.signup=async(req,res)=>{
try{let{username,email,password}= req.body;
const newUser= new User({email,username});
const registerUser= await User.register(newUser,password);
// console.log(registerUser);
    req.login(registerUser,(err)=>{
      if(err){
        return next(err);
       }
      req.flash("success","user register succesfully ");
res.redirect("/listings");
    });

   }catch(e){
     req.flash("error",e.message);
  res.redirect("/signup");
}
   };

//login form 
module.exports.renderlogin=(req,res)=>{
   res.render("user/login.ejs");
 };

module.exports.login=async(req,res)=>{
  req.flash("success","cwelcome to wonderlust ");
              let redirectUrl=res.locals.redirectUrl ||"/listings";
  res.redirect(redirectUrl);
};

module.exports.logOut=(req,res)=>{
  req.logout((err)=>{
    if(err){
      return next(err);
    }
    req.flash("success","you have logged out !");
    res.redirect("/listings");
  })
}