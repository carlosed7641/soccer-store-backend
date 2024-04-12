import { Schema, model } from 'mongoose'

const CollectionSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    products: [{ type : Schema.ObjectId, ref: 'Product' }],
    collectionId: {
        type: String,
        required: true,
        unique: true
    }
})

CollectionSchema.methods.toJSON = function () {
    const { __v, _id, ...collection } = this.toObject()

    collection.id = _id

    return collection
}

export default model('Collection', CollectionSchema)