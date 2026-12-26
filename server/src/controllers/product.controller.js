import productModel from '../models/product.model.js';


export const createProduct = async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    

    res.status(201).json({ 
    message: 'Product created successfully',
    });
}