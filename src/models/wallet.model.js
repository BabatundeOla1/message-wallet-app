const mongoose = require('mongoose');

const walletSchema = new mongoose.Schema(
  {
    balance: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0.0, 
      min: [0, 'Balance cannot be negative']
    },
    accountNumber: {
      type: String,
      required: true,
      unique: true 
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true // One wallet per user
    },
    currency: {
      type: String,
      default: "NGN"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Wallet', walletSchema);
