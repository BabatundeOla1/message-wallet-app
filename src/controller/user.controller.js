const userService = require('../services/user.service');

const registerUserController = async (req, res, next) => {
  try {
    const newUser = await userService.registerUser(req.body);
    res.status(201).json(newUser);
  }
  catch(err){
    console.error("Error in registring user from controller: ", err.message);
    // res.status(400).json({error: err.message});
    next(err);
  }
}

const loginUserController = async (req, res) => {
  try {
    const loginUser = await userService.loginUser(req.body);
    return res.status(200).json(loginUser);
  } 
  catch (err) {
    console.error("Error in login: ", err.message);
    return res.status(401).json({ error: "Invalid phone number or password" });
  }
};


module.exports ={registerUserController, loginUserController}