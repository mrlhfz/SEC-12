// This file is to define the routes for the user related operations. 
// It will call the controller layer to handle the request and response for the user related operations.

const express = require('express');
const userController = require('../controller/user.controller');
const { createUserRequestSchema } = require('../validations/user-request.schema');
const router = express.Router();

// POST /api/users/
//      \
//       routes/index.js
router.post('/', validate(createUserRequestSchema), userController.createUser);
router.get('/:id', userController.getUserById);

module.exports = router;