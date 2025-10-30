const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    required: true
  },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'],
    required: true
  },
  contact: {
    type: String,
    required: true
  },
  address: {
    type: String
  },
  treatedByDoctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  hospitalAdmitted: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital'
  }
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
