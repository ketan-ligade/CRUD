// models/Customer.js
const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Customer name required'],
    trim: true
  },
  phoneNumber: {
    type: String,
    required: [true, 'Phone number required'],
    trim: true,
    unique: false // set true if you want uniqueness
  },
  address: {
    type: String,
    required: false,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Customer', customerSchema);
