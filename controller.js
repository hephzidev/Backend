let TaskSchema = require("./TaskSchema");
let UserSchema= require("./UserSchema")

//create task or add task
const createTask = async (req, res) => {
  let a = req.body.taskN;
  let b = req.body.taskP;
  let c = req.body.taskD;
  try {
    const newtask = new TaskSchema({
      taskName: a,
      taskPriority: b,
      taskDeadline: c,
    });
    await newtask.save();
    res.json({
      message: "Task saved successfully",
    });
  } catch (error) {
    res.json({
      message: "Error in saving task",
      errorr: error,
    });
  }
};


//Get Single task OR READ
const oneTask = async (req, res) => {
  try {
    let dt = await TaskSchema.findById(req.params.id);
    res.json({
      data: dt,
      message: "Detail fetched successfully",
    });
  } catch (error) {
    res.json({
      message: "Error in getting data",
      errorMessage: error,
    });
  }
};


// detelet a task
const todeteleTask= async (req, res) => {
  try {
    let deletedData = await TaskSchema.findByIdAndDelete(req.params.id);
    res.json({
      message: "Deleted Successfully",
      data: deletedData,
    });
  } catch (error) {
    res.json({
      message: "Error in deleting task",
      error: error,
    });
  }
}

//// Get all task OR READ
const getAllTask=async (req, res) => {
  try {
    let datas = await TaskSchema.find();
    res.json({
      data: datas,
      message: "Data got successfully",
    });
  } catch (error) {
    res.json({
      message: "Error in getting data",
      error: error,
    });
  }
}

//Edit data Or UPDATE
const editTask= async (req, res) => {
  try {
    let taskName = req.body.taskN;
    let taskPriority = req.body.taskP;
    let taskDeadline = req.body.taskD;
    let updatedData = await TaskSchema.findByIdAndUpdate(
      req.params.id,
      {
        taskName,
        taskPriority,
        taskDeadline,
      },
      { new: true },
    );

    res.json({
      message: "Task updated successfully",
      data: updatedData,
    });
  } catch (error) {
    res.json({
      message: "Error in updating data",
      error: error,
    });
  }
}

//signup account
const createAccount = async (req, res) => {
  let a = req.body.userN;
  let b = req.body.userE;
  let c = req.body.userP;
  try {
    const newUser = new UserSchema({
      userName: a,
      userEmail: b,
      userPassword: c,
    });
    await newUser.save();
    res.json({
      message: "Signup successfully",
    });
  } catch (error) {
    console.log(error);
    
    res.json({
      message: "Error in signup",
      Errorr: error,
    });
  }
};


//login account
const loginAccount = async (req, res) => {
  let a = req.body.userE;
  let b = req.body.userP;

  try {
    const user = await UserSchema.findOne({
      userEmail: a,
      userPassword: b,
    });

    if (!user) {
      res.json({
        message: "Invalid email or password",
      });
    } else if (user) {
      res.json({
        message: "Login successfully",
      });
    }
  } catch (error) {
    res.json({
      message: "Error in login",
      Error: error,
    });
  }
};

module.exports = {
  createTask,
  oneTask,
  todeteleTask,
  getAllTask,
  editTask,
  createAccount,
  loginAccount
};
