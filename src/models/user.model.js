const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
      required: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    phoneNumber: {
      type: String,
      required: true,
      unique: true,
      match: [/^\d{10,15}$/, 'Please enter a valid phone number']
    },
    image: {
      type: String, 
      default: ''
    },
    wallet: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Wallet' 
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user'
    }
  },
  { timestamps: true } // Adds createdAt & updatedAt
);

module.exports = mongoose.model('User', userSchema);
