const Domain = require('../models/Domain');
const { validationResult } = require('express-validator');

// @desc    Create domain
// @route   POST /api/domains
// @access  Private
exports.createDomain = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { domainName, status } = req.body;

    // Check if domain already exists
    const domainExists = await Domain.findOne({ domainName: domainName.toLowerCase() });

    if (domainExists) {
      return res.status(400).json({
        success: false,
        message: 'Domain already exists',
      });
    }

    // Create domain
    const domain = await Domain.create({
      domainName: domainName.toLowerCase(),
      userId: req.user._id,
      status: status || 'active',
    });

    res.status(201).json({
      success: true,
      message: 'Domain created successfully',
      domain,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get user's domains
// @route   GET /api/domains/my
// @access  Private
exports.getMyDomains = async (req, res) => {
  try {
    const domains = await Domain.find({ userId: req.user._id }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: domains.length,
      domains,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update domain
// @route   PUT /api/domains/:id
// @access  Private
exports.updateDomain = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    const { domainName, status } = req.body;
    const domainId = req.params.id;

    // Find domain
    let domain = await Domain.findById(domainId);

    if (!domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found',
      });
    }

    // Check if user owns this domain
    if (domain.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this domain',
      });
    }

    // Check if domain name is being changed and if it's already taken
    if (domainName && domainName.toLowerCase() !== domain.domainName) {
      const domainExists = await Domain.findOne({ domainName: domainName.toLowerCase() });
      if (domainExists) {
        return res.status(400).json({
          success: false,
          message: 'Domain name already exists',
        });
      }
    }

    // Update domain
    domain.domainName = domainName ? domainName.toLowerCase() : domain.domainName;
    domain.status = status || domain.status;

    await domain.save();

    res.status(200).json({
      success: true,
      message: 'Domain updated successfully',
      domain,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Delete domain
// @route   DELETE /api/domains/:id
// @access  Private
exports.deleteDomain = async (req, res) => {
  try {
    const domainId = req.params.id;

    // Find domain
    const domain = await Domain.findById(domainId);

    if (!domain) {
      return res.status(404).json({
        success: false,
        message: 'Domain not found',
      });
    }

    // Check if user owns this domain
    if (domain.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this domain',
      });
    }

    // Delete domain
    await Domain.findByIdAndDelete(domainId);

    res.status(200).json({
      success: true,
      message: 'Domain deleted successfully',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

