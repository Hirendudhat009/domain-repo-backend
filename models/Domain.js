const mongoose = require('mongoose');

const domainSchema = new mongoose.Schema({
  domainName: {
    type: String,
    required: [true, 'Please provide a domain name'],
    trim: true,
    lowercase: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Please provide a user ID'],
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Domain', domainSchema);

