const mongoose = require ('mongoose')
const {Schema} = mongoose

const UserSchema = new Schema ({
    email:{
        type : String,
        required:true,
        unique : true
    },

    username:{
        type : String,
        unique : true
    },

     password:{
        type : String,
        required : true
    },

    role:{
        type:String,
        enum:["student","teacher","management"],
        default: "student"
    },

    permission:{
        type: [String],
    }
})

module.exports= mongoose.model('User',UserSchema)