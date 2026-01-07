const express = require('express');
const router = express.Router();
const {
  createUser,
  getAllUsers,
  updateUser,
  deleteUser,
  assignDomain,
  getAllDomains,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/authMiddleware');
const {
  userValidation,
  userUpdateValidation,
  domainValidation,
} = require('../middleware/validators');

// All admin routes require authentication and admin role
router.use(protect);
router.use(authorize('admin'));

// User management routes
router.post('/users', userValidation, createUser);
router.get('/users', getAllUsers);
router.put('/users/:id', userUpdateValidation, updateUser);
router.delete('/users/:id', deleteUser);

// Domain assignment routes
router.post('/assign-domain', domainValidation, assignDomain);
router.get('/domains', getAllDomains);

module.exports = router;

