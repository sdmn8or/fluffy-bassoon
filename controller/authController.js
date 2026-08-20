const User = require('../models/userSchema')
const emptyFieldValidation = require('../utils/emptyFieldValidation')
const bcrypt = require('bcrypt')

let pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
let passpattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/


let registrationController = async (req,res) => {
    let{email,password,username} = req.body

    // empty field validation
    if(!email || !password || !username){
        return res.status(400).json({
            success: false,
            message: "faka"
        })
    }

    // email validation
    if(!pattern.test(email)){
        return res.status(400).json({
            success: false,
            message: 'email is wrong'
        })
    }
    
    // existing useremail
    let existingUser = await User.findOne({email:email})
    if(existingUser){
        return res.status(400).json({
            success: false,
            message: 'email already exist'
        })
    }
    
    

    // pass validation
    if(!passpattern.test(password)){
        return res.status(400).json({
            success: false,
            message: 'pass must contain lowercase,uppercase,special charecter, number nad minimub 8 characters'
        })
    }


    // username validation
    if(username.length < 4 || username.length > 20){
        return res.status(400).json({
            success: false,
            message: 'username > 4 & < 20 '
        })
    }
    
    const hash = bcrypt.hashSync(password, 10);

    let user = new User({
        email:email,
        password:hash,
        username:username
    })

    user.save()

    return res.status(201).json({
        success:true,
        message:'registration successful'
    })
}


let loginController = async(req,res)=>{
    let{email,password}= req.body

    let existingUser = await User.findOne({email:email})
    if(!existingUser){
        return res.status(400).json({
            success: false,
            message: 'email not exist'
        })
    }

    let pass = bcrypt.compareSync(password, existingUser.password);

    console.log("pass" ,pass)
}


module.exports = {registrationController,loginController}