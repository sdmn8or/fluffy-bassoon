const express = require('express');
const router = express.Router();
const nodemailer = require("nodemailer");
const otpGenerator = require('otp-generator')
const User = require('../models/userSchema')
const permission = require('../permissions')
var jwt = require('jsonwebtoken');


router.post('/registration',async(req,res)=>{

  let {role='student',username,password,email} = req.body

  let per ;

  permission.map(item=>{

    if(item.role == role){

      per = (item.permission)

    }
    
  })



  let user = await new User({
    username:username,
    email:email,
    role:role,
    permission: per
  }).save()


  res.json({
    data:user
  })



})

router.post('/login',async(req,res)=>{
  let{email}= req.body
  let existingUser = await User.findOne({email:email}) 
  let token = jwt.sign({
    _id: existingUser._id,
    email: existingUser.email,
    username: existingUser.username,
    role: existingUser.role,
    permission: existingUser.permission
  }, process.env.JWT_SECRET_ACCESS,{
    expiresIn : '1h'
  })


  res.json({
    accessToken : token
  })

})

function abc (req,res,next){
  let token = req.headers.authorization

 jwt.verify(token.split(' ')[1], process.env.JWT_SECRET_ACCESS, function(err, decoded) {
  if(decoded.role=="student"){
    res.send("you don't have access perm")
  }else{
    next()
  }
});

}

router.get('/privatdata',abc,(req,res)=>{
  res.send('ujd')
})


module.exports=router