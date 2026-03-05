let mongoose=require('mongoose')
let UserSchema=mongoose.Schema({
    userName: String,
    userEmail: String,
    userPassword: String
})
module.exports=mongoose.model("user",UserSchema)
