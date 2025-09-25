const express = require('express');
const { getUsers, getUser, createUser, updateUser, deleteUser } = require('../controllers/user.controller');
const auth = require('../middlewares/auth.middleware');
const role = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/', auth, role(['admin']), getUsers);
router.get('/:id', auth, getUser);
router.post('/', auth, role(['admin']), createUser);
router.put('/:id', auth, role(['admin']), updateUser);
router.delete('/:id', auth, role(['admin']), deleteUser);

module.exports = router;
