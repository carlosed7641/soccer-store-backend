import { Schema, model } from 'mongoose'

const CategorySchema = new Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        unique: true
    }
})

CategorySchema.methods.toJSON = function() {

    const { __v, _id, ...category } = this.toObject()

    category.id = _id

    return category
}

export default model('Category', CategorySchema)