let express=require("express")
const app=express()
let connectDB=require('./db')
connectDB()
let routes=require("./routes")
let cors=require("cors")
app.use(cors())


app.use(express.json())
app.use('/',routes)

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
    
})