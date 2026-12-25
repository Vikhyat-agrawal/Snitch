import {Router} from 'express';
import {registerValidator,loginValidator} from '../validator/auth.validator.js';
import {registerUser, loginUser, refreshToken,getMe} from '../controllers/auth.controller.js';
import { authenticate } from '../middlewares/auth.middleware.js';

const router = Router();

router.post('/register', registerValidator, registerUser);

router.post('/login', loginValidator, loginUser);

router.post('/refresh', refreshToken)

router.get('/me', authenticate, getMe)

export default router;