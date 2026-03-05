let express = require("express");
let TaskSchema = require("./TaskSchema");
let routes = express.Router();
const UserSchema = require("./UserSchema");
const controller=require("./controller")


// Create a task OR CREATE
routes.post("/addTask", controller.createTask);


//Get Single task OR READ
routes.get("/getTask/:id", controller.oneTask);


//Edit data Or UPDATE
routes.put("/editTask/:id", controller.editTask);


//// Get all task OR READ
routes.get("/getTasks", controller.getAllTask);


// detelet a task
routes.delete("/deleteTask/:id",controller.todeteleTask );


// Signup page
routes.post("/signup",controller.createAccount)

// login page
routes.post("/login", controller.loginAccount)


module.exports = routes;
