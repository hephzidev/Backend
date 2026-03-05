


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

