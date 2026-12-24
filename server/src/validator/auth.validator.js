import {body , validationResult} from 'express-validator';

export const registerValidator = [
    body('email')
        .exists().withMessage('Email is required').bail()
        .trim()
        .isEmail().withMessage('Invalid email format'),
    body('name')
        .trim()
        .exists().withMessage('Name is required').bail()
        .isString().withMessage('Name must be a string')
        .isLength({min: 3, max: 50}).withMessage('Name must be between 3 and 50 characters long'),
    body('password')
        .exists().withMessage('Password is required').bail()
        .isString().withMessage('Password must be a string')
        .trim()
        .isLength({min: 6, max: 50}).withMessage('Password must be between 6 and 50 characters long'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
        }
        next();
    }
];

export const loginValidator = [
    body('email')
    .exists().withMessage('Email is required').bail()
    .trim()
    .isEmail().withMessage('Invalid email format'),
    body('password')
    .exists().withMessage('Password is required').bail()
    .isString().withMessage('Password must be a string')
    .trim()
    .isLength({min: 6, max: 50}).withMessage('Password must be between 6 and 50 characters long'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({errors: errors.array()});
        }
        next();
    }
]

