import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 3,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
        minlength: 10,
        maxlength: 1000
    },
    images: {
        type: [String],
        validate: {
            validator: images => images.length <= 5,
            message: 'A product can have a maximum of 5 images.'
        }
    },
    price: {
        amount: {
            type: Number,
            required: true,
        },
        currency: {
            type: String,
            required: true,
            enum: ['USD', 'INR'],
            default: 'INR'
        }
    },
    sizes :[{
            size:{
                type: String,
                enum: ['S', 'M', 'L', 'XL', 'XXL'],
                required: true
            },
            stock: {
                type: Number,
                required: true,
                min: 0,
                default: 0
            }
    }],
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    published: {
        type: Boolean,
        default: false
    }
})

const productModel = mongoose.model('Product', productSchema);

export default productModel;