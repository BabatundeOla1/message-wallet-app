const Wallet = require("../models/wallet.model");
const userRepository = require("../repository/user.repository");
const walletRepository = require("../repository/wallet.repository");
const {AppError} = require("../utils/AppError")

class WalletService {

  async createNewUserWallet(userId){
    const existingUser = await userRepository.findUserById(userId);
    if(!existingUser){
      throw new AppError("User does not exist", 404);
    }

    const existingUserWallet = await walletRepository.findWalletByUserId(userId);
    if(existingUserWallet){
      throw new AppError("User already has a wallet");
    }

    const accountNumber = existingUser.phoneNumber.slice(1);


    const wallet = await walletRepository.createWallet(userId, accountNumber);
    await wallet.save();

    return wallet;
  }
}

module.exports = new WalletService();