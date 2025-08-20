const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", 
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: [0.01, "Amount must be greater than zero"]
    },
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation", 
      required: false
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true } 
);

module.exports = mongoose.model("Transaction", transactionSchema);
