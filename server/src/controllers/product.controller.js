import productModel from '../models/product.model.js';
import { uploadImage } from '../services/storage.service.js';


export const createProduct = async (req, res) => {
    console.log(req.body);
    console.log(req.file);

    const filesUrls = [];

    for(let i = 0; i < req.file.length; i++){
        const response = await uploadImage({
            buffer: req.file[i].buffer,
            fileName: req.file[i].originalname
        });
        console.log(response);

        filesUrls.push(response.url);

    }

    console.log(filesUrls);

    const product = await productModel.create({
        title: req.body.title,
        description: req.body.description,
        price: {
            amount: req.body.price.amount,
            currency: req.body.price.currency
        },
        sizes: req.body.sizes,
        images: filesUrls,
        seller: req.user._id
    })

    res.status(201).json({ 
    message: 'Product created successfully',
    data:{
        product
    }
    });
}

export const getProducts = async (req, res) => {
    const product = await productModel.find({published: true});
    res.status(200).json({
        message: 'Products fetched successfully',
        data: {
            product
        }
    });
}

export const listallProductsBySeller = async (req, res) => {
    const products = await productModel.find();
    res.status(200).json({
        message: 'Products fetched successfully',
        data: {
            products
        }
    });
}

export const unlistProduct = async (req, res) => {
    const productId = req.params.id;
    const product = await productModel.findById(productId);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    await productModel.findByIdAndUpdate(productId, { isListed: false });

    return res.status(200).json({ 
        message: 'Product unlisted successfully'
    });
}

export const listProduct = async (req, res) => {
    const productId = req.params.id;
    const product = await productModel.findById(productId);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    await productModel.findByIdAndUpdate(productId, { isListed: true });

    return res.status(200).json({ 
        message: 'Product listed successfully'
    });
}