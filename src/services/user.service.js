const AppError = require("../utils/AppError");
const userRepository = require('../repository/user.repository');
const User = require('../models/user.model');
const WalletService = require("../services/wallet.service")
const jwt = require('../utils/jwt');
const bcrypt = require("bcryptjs");

async function registerUser(data){

  const { phoneNumber, userName, password } = data;

  try{
    const userExistByPhoneNumber = await userRepository.existByPhoneNumber(data.phoneNumber);
    if(userExistByPhoneNumber){
      throw new AppError ('User already exist')
    }

    const userExistByUserName = await userRepository.existByUserName(data.userName);
    if(userExistByUserName){
      throw new AppError("Username Already choose, Kindly select a new Username");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      userName: data.userName,
      phoneNumber: data.phoneNumber,
      password: hashedPassword,
      image: data.image || ''
    });

    const newUserWallet = await WalletService.createNewUserWallet(newUser._id);

    newUser.wallet = newUserWallet._id;
    await newUser.save();

    const jwtToken = jwt.generateToken(newUser);

    return ({
      jwtToken,
      user: await User.findById(newUser._id).populate('wallet').select('-password')
    })
  }
  catch(err){
    console.log("Error in Registring User: " , err.message);
    throw err;
  }
}


async function loginUser(data){

  const { phoneNumber, password } = data;

  try{
    const user = await userRepository.findUserByPhoneNumber(data.phoneNumber);
    if(!user){
      throw new AppError(`User with ${data.phoneNumber} not found`)
    }

    const isPasswordCorrect = await bcrypt.compare(data.password, user.password);
    if(!isPasswordCorrect){
      throw new AppError('Invalid Phonenumber or password')
    }

    const jwtToken = jwt.generateToken(user);

    return({
      jwtToken,
      user: user.toObject({versionKey: false, transform: (_, ret) => {delete ret.password; return ret;} })
    });
  }
  catch(err){
    console.log("Error in Login User: " , err.message);
    throw err;
  }
}
module.exports = {registerUser, loginUser};