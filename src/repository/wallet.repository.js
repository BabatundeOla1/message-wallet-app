const Wallet = require("../models/wallet.model");

class WalletRepository {
   async createWallet(userId, accountNumber) {
    return await Wallet.create({
      user: userId,
      accountNumber,
      balance: 0
    });
  }

  // async findByUserId(userId) {
  //   return await Wallet.findOne({ userId });
  // }

  async findWalletByUserId(userId){
    return await Wallet.findOne({ userId });
  }

  async updateBalance(userId, amount) {
    return await Wallet.findOneAndUpdate(
      { userId },
      { $inc: { balance: amount } }, // increment balance
      { new: true }
    );
  }
}

module.exports = new WalletRepository();
