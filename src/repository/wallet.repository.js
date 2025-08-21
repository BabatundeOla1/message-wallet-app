const Wallet = require("../models/Wallet");

class WalletRepository {
  async createWallet(userId) {
    return await Wallet.create({ userId, balance: 0});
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
