const express = require('express');
const router = express.Router();

const { createUser, getUsers } = require('../controllers/user.controller');

/**
 * @swagger
 * /api/users:
 *   post:
 *     summary: Create user
 */
router.post('/users', createUser);

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 */
router.get('/users', getUsers);

module.exports = router;
