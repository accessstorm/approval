const express = require('express');
const router = express.Router();
const ApprovalRequest = require('../models/ApprovalRequest');

// GET /api/requests - Get all requests
router.get('/', async (req, res) => {
  try {
    const requests = await ApprovalRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({ error: 'Failed to fetch requests' });
  }
});

// POST /api/requests - Create a new request
router.post('/', async (req, res) => {
  try {
    const { driveLink, infoText } = req.body;
    
    if (!driveLink || !infoText) {
      return res.status(400).json({ error: 'Drive link and information are required' });
    }

    const newRequest = new ApprovalRequest({
      driveLink,
      infoText
    });

    const savedRequest = await newRequest.save();
    
    // Emit socket event for new request
    const io = req.app.get('io');
    if (io) {
      io.to('host-room').emit('new_request_submitted', savedRequest);
    }
    
    res.status(201).json(savedRequest);
  } catch (error) {
    console.error('Error creating request:', error);
    res.status(500).json({ error: 'Failed to create request' });
  }
});

// PUT /api/requests/:id - Update request status
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status, rejectionReason } = req.body;

    if (!status || !['Pending', 'Approved', 'Rejected'].includes(status)) {
      return res.status(400).json({ error: 'Valid status is required' });
    }

    const updateData = { status };
    if (status === 'Rejected' && rejectionReason) {
      updateData.rejectionReason = rejectionReason;
    }

    const updatedRequest = await ApprovalRequest.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({ error: 'Request not found' });
    }

    // Emit socket event for status update
    const io = req.app.get('io');
    if (io) {
      io.to('client-room').emit('request_status_updated', updatedRequest);
    }

    res.json(updatedRequest);
  } catch (error) {
    console.error('Error updating request:', error);
    res.status(500).json({ error: 'Failed to update request' });
  }
});

module.exports = router;
