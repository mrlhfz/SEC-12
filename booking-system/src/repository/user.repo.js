// This file is to handle the database operations for the user related operations. 
// It will be called by the service layer to perform the actual database operations and return the result to the service layer.

const users = [
    {
        id: 'u1',
        name: 'Amirul Hafiz',
        email: 'amirul.hafiz@example.com',
        age: 27,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

async function create(data) {
    const now = new Date().toISOString();
    const user = {
        ...data,
        id: new Date().getTime().toISOString(),
        createdAt: now,
        updatedAt: now        
    }
    users.push(user);
    return user;
}

async function findByEmail(email) {
    return users.find((user) => user.email === email);
}

async function findById(id) {
    return users.find((user) => user.id === id);
}   

module.exports = {
    create,
    findByEmail,
    findById
};