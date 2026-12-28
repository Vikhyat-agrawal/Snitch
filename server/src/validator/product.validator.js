import {body,param, validationResult } from 'express-validator';

export const createProductValidator = [
    body('title')
        .exists().withMessage('Title is required').bail()
        .isString().withMessage('Title must be a string').bail()
        .trim()
        .isLength({min: 3, max: 100}).withMessage('Title must be between 3 and 100 characters').bail()
        .isAlpha('en-US',{ignore: ' -'}).withMessage('Title must contain only letters'),
    body('description')
        .exists().withMessage('Description is required').bail()
        .isString().withMessage('Description must be a string').bail()
        .trim()
        .isLength({min: 10, max: 500}).withMessage('Description must be between 10 and 500 characters').bail(),
    body('price.amount')
        .exists().withMessage('Price is required').bail()
        .isFloat({min: 0}).withMessage('Price must be a positive number').bail(),
    body('price.currency')
        .exists().withMessage('Currency is required').bail()
        .isString().withMessage('Currency must be a string').bail()
        .isLength({min: 3, max: 3}).withMessage('Currency must be a 3-letter code').bail()
        .isIn(['USD', 'INR']).withMessage('Currency must be either USD or INR').bail(),
    body('sizes')
        .exists().withMessage('Sizes are required').bail()
        .isArray().withMessage('Sizes must be an array of objects').bail(),
    body('sizes.*.size')
        .exists().withMessage('Size is required').bail()
        .isString().withMessage('Size must be a string').bail()
        .trim()
        .isIn(['XS', 'S', 'M', 'L', 'XL', 'XXL']).withMessage('Size must be one of XS, S, M, L, XL, XXL').bail(),
    body('sizes.*.stock')
        .exists().withMessage('Stock is required').bail()
        .isInt({min: 0}).withMessage('Stock must be a non-negative integer').bail(),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }
]


export const unlistProductValidator = [
    param('id')
        .exists().withMessage('Product ID is required').bail()
        .isMongoId().withMessage('Product ID must be a valid MongoDB ObjectId'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }

]

export const listProductValidator = [
    param('id')
        .exists().withMessage('Product ID is required').bail()
        .isMongoId().withMessage('Product ID must be a valid MongoDB ObjectId'),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        next();
    }

]
