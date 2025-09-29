const mongoose = require('mongoose');

const approvalRequestSchema = new mongoose.Schema({
  driveLink: {
    type: String,
    required: true,
    trim: true
  },
  infoText: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  rejectionReason: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ApprovalRequest', approvalRequestSchema);
