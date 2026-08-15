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
    },

     password:{
        type : String,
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