const mongoose=require("mongoose")
const connectDB=()=>{
    try {
        mongoose.connect("mongodb://localhost:27017/one")
        console.log("database connected successfully");
        
    } catch (error) {
        console.log("Error in connecting to database");
        
    }
}
module.exports=connectDB;