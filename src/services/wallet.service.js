const Wallet = require("../models/wallet.model");

async function getUserWallet(userId) {
  const wallet = await Wallet.findOne({ userId });

  if (!wallet) {
    throw new Error("Wallet not found");
  }

  const balance = parseFloat(wallet.balance.toString());

  return {
    id: wallet._id,
    accountNumber: wallet.accountNumber,
    balance,
  };
}

module.exports = { getUserWallet };
