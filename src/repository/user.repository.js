const { use } = require("react");
const User = require("../models/user.model");

class UserRepository {

  async findUserById(userId){
    return await User.findById({userId}).populate("wallet");
  }
  
  async findUserByPhoneNumber(phoneNumber) {
    return await User.findOne({phoneNumber}).populate("wallet")
  }

  async existByPhoneNumber(phoneNumber) {
    return await User.exists({ phoneNumber });
  }

  async findUserByUserName(userName) {
    return await User.findOne({ userName }).populate("wallet");
  }

  async existByUserName(userName) {
    return await User.exists({ userName });
  }

}

module.exports = new UserRepository();
