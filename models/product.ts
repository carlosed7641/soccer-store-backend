import { Schema, model } from 'mongoose'

const ProductSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    subcategory: {
        type: Schema.Types.ObjectId,
        ref: 'Subcategory',
        required: true
    },
    image: {
        type: String,
        default: 'https://www.wolflair.com/wp-content/uploads/2017/01/placeholder.jpg'
    },
    brand: {
        type: String,
        required: true
    },
    reference: {
        type: String,
        required: true
    },
    sellingPrice: {
        type: Number,
        required: true
    },
    listPrice: {
        type: Number,
        required: true
    },
    stock: {
        type: Number,
        required: true
    },
    description: {
        type: String,
        default: null
    },
    productId: {
        type: String,
        required: true,
        unique: true
    }
})

ProductSchema.methods.toJSON = function () {
    const { __v, _id, ...product } = this.toObject()

    product.id = _id

    return product
}

export default model('Product', ProductSchema)