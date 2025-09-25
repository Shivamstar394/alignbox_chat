const express = require('express');
const { getClients, getClient, createClient, updateClient, deleteClient } = require('../controllers/client.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', auth, getClients);
router.get('/:id', auth, getClient);
router.post('/', auth, createClient);
router.put('/:id', auth, updateClient);
router.delete('/:id', auth, deleteClient);

module.exports = router;
