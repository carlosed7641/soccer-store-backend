import { Schema, model } from 'mongoose'

const SubcategorySchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        unique: true
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: true
    },
})

SubcategorySchema.methods.toJSON = function() {

    const { __v, _id, ...subcategory } = this.toObject()

    subcategory.id = _id

    return subcategory
}

export default model('Subcategory', SubcategorySchema)