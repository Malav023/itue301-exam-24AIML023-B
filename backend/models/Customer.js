const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'name is required'], trim: true },
  email: {
    type: String, required: [true, 'email is required'], unique: true, lowercase: true, trim: true,
    match: [/^\S+@\S+\.\S+$/, 'email is invalid'],
  },
  password: { type: String, required: [true, 'password is required'], select: false },
  phone: String,
  role: { type: String, enum: ['customer', 'agent', 'admin'], default: 'customer' },
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
