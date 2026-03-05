let mongoose=require("mongoose")
let TaskSchema=mongoose.Schema({
    taskName:String,
    taskPriority:String,
    taskDeadline:String
})
module.exports=mongoose.model("task",TaskSchema)

