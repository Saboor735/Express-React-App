const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String
  },
  capacity: {
    type: Number
  }
}, { timestamps: true });

module.exports = mongoose.model('Hospital', hospitalSchema);
