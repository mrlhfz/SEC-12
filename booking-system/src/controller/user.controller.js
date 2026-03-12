// This file is to handle the request and response for the user related operations. 
// It will call the service layer to perform the actual operations and return the response to the client.

const userService = require('../services/user.service');
const asyncHandler = require('../utils/asyncHandler');

const createUser = asyncHandler(async (req, res) => {
    const user = await userService.createUser(req.body);
    res.status(201).json({data: user});
});

const getUserById = asyncHandler(async (req, res) => {
    const user = await userService.getUserById(req.params.id);
    res.json({data: user});
});

module.exports = {
    createUser,
    getUserById
};