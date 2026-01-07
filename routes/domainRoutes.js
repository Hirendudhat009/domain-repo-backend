const express = require('express');
const router = express.Router();
const {
  createDomain,
  getMyDomains,
  updateDomain,
  deleteDomain,
} = require('../controllers/domainController');
const { protect } = require('../middleware/authMiddleware');
const { domainValidation } = require('../middleware/validators');

router.use(protect);

router.post('/', domainValidation, createDomain);
router.get('/my', getMyDomains);
router.put('/:id', domainValidation, updateDomain);
router.delete('/:id', deleteDomain);

module.exports = router;

