// This file is to handle the business logic for the user related operations. 
// It will call the repository layer to perform the actual database operations and return the result to the controller.

const userRepo = require('../repository/user.repo');

function makeHttpError(statusCode, message) {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
}

async function createUser(userCreateRequest) {
    const existingUser = await userRepo.findByEmail(userCreateRequest.email);
    if (existingUser) {
        throw makeHttpError(400, 'Email already exists');
    } else {
        const newUser = await userRepo.create({
            email: userCreateRequest.email,
            name: userCreateRequest.name,
            age: userCreateRequest.age
        });
        return newUser;
    }
};

async function updateUser(userUpdateRequest) {};

async function getUserById(id) {
    const user = await userRepo.findById(id);
    if (!user) throw makeHttpError(404, 'User not found');
    return user; 
}

module.exports = {
    createUser,
    getUserById
};