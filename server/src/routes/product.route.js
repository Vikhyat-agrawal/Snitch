import  {Router} from 'express';
import { createProductValidator } from '../validator/product.validator.js';
import { authenticate } from '../middlewares/auth.middleware.js';
import { createProduct ,getProducts} from '../controllers/product.controller.js';
import multer from 'multer';

const upload = multer({ 
    storage: multer.memoryStorage(),
    limits: {
        files: 5, 
        fileSize: 1 * 1024 * 1024
    },
});

const router = Router();

router.post("/products", authenticate, (req,res,next) => {
    if(req.user.role !== 'admin') {
        return res.status(403).json({message: 'Forbidden: Only admin can create products'});
    }
    next();
}, upload.single('images'),
(req, res, next) => {
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    req.body.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    next();
}, createProductValidator, createProduct);

router.get("/", authenticate, getProducts);

export default router;