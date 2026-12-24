import {Router} from 'express';
import {registerValidator,loginValidator} from '../validator/auth.validator.js';
import {registerUser, loginUser, refreshToken} from '../controllers/auth.controller.js';

const router = Router();

router.post('/register', registerValidator, registerUser);

router.post('/login', loginValidator, loginUser);

router.post('/refresh', refreshToken)

export default router;