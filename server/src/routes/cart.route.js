import {Router} from 'express';
import { authenticate , authenticateSeller} from '../middlewares/auth.middleware.js';
import { addToValidator } from '../validator/cart.validator.js';
import { addToCart ,getCart ,unlistProduct} from '../controllers/cart.controller.js';




const router = Router();

router.post('/', authenticate,addToValidator, addToCart);

router.get('/', authenticate, getCart);

export default router;