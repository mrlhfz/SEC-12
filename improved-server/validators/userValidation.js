const {body, validationResult} = require('express-validator');

function userRules() {
    /*
    {
        name: string, not empty,
        email: string, not empty, valid email,
        age: number, not negative,
        username: string, not empty
    }
    */
    return [
        body('name').notEmpty().isString(),
        body('username').notEmpty().isString(),
        body('password').isString().notEmpty(),
        body('age').isInt({min: 0}),
        body('phoneNumber').isMobilePhone('any').withMessage('Invalid phone number format'),
        body('email').notEmpty().isString().isEmail()
        
    ]
}

function handleValidation(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({errors: errors});
    }

    next();
}

module.exports = { userRules, handleValidation};