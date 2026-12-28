import cartModel from '../models/cart.model.js';
import productModel from '../models/product.model.js';

export const addToCart = async (req, res) => {

    const { productId, quantity, size } = req.body;

    const product = await productModel.findById(productId);

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const sizeExists = product.sizes.some(s => s.size === size );

    if (!sizeExists) {
        return res.status(400).json({ message: 'Invalid size' });
    }

    if (quantity > product.stock) {
        return res.status(400).json({ message: 'Quantity exceeds available stock' });
    }
    
    // let cart = await cartModel.findOne({ userId: req.user._id });

    // if (!cart) {
    //     cart = new cartModel({ userId: req.user._id, items: [] });
    // }
    
    const cart = (await cartModel.findOne({ userId: req.user._id }) ?? 
        new cartModel({ userId: req.user._id, items: [] }));

    const productInCart = cart.items.find(item => item.productId.toString() === productId && item.size === size);

    if (productInCart) {
        if (productInCart.quantity + quantity > sizeExists.stock) {
            return res.status(400).json({ 
                message: 'Total quantity exceeds available stock for this size' 
            });
        }
        await cartModel.updateOne(
            {
                user:req.user.userId,
                "products.product": productId,
                "products.size": size
            },
            {
                $inc: { "products.$.quantity": quantity }
            }
        );
        return res.status(200).json({
            message: 'Product quantity updated in cart successfully',
            cart
        });
    }

    // await cartModel.updateOne({
    //     user:req.user.userId,
    // },
    // {
    //     $push: { products: { product: productId, quantity, size } }
    // });

    await cartModel.findOneAndUpdate(
        { user: req.user.userId },
        { 
            $push: {
                products: {
                    product: productId,
                    quantity: quantity,
                    size: size
                }
            }
        }
    );

    return res.status(200).json({
        message: 'Product added to cart successfully',
        cart
    });

}

export const getCart = async (req, res) => {
    
    const cart = (await cartModel.findOne({ userId: req.user._id }))??
    (await new cartModel({ userId: req.user._id, items: [] }));

    return res.status(200).json({
        message: 'Cart retrieved successfully',
        cart
    });
}

