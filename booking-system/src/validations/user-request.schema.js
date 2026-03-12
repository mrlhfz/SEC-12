// This file defines the validation schema for user creation requests using Zod.
// Blueprint for validating the request body when creating a new user. 

const { z } = require('zod');

const createUserRequestSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.email('Invalid email address'),
    age: z.number().int().positive('Age must be a positive integer').optional()
});

const getUserByIdSchema = z.object({
    params: z.object({
        id: z.string().min(1, 'User ID is required')
    })
});

module.exports = {
    createUserRequestSchema,
    getUserByIdSchema
};
