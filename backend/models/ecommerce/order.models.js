const mongoose = require('mongoose');

// Order Item Schema (nested inside Order)
const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product', // Reference from Product model
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  }
});

// Main Order Schema
const orderSchema = new mongoose.Schema({
  orderPrice: {
    type: Number,
    required: true
  },
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Reference from User model
    required: true
  },
  orderItems: [orderItemSchema], // Array of order items
  address: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'delivered', 'cancelled'], // allowed values
    default: 'pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
