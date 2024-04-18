import { Schema, model } from 'mongoose'

const FeaturedBrandSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    productId: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    }
}) 

FeaturedBrandSchema.methods.toJSON = function () {
    const { __v, _id, ...brand } = this.toObject()

    brand.id = _id

    return brand
}

export default model('FeaturedBrand', FeaturedBrandSchema)