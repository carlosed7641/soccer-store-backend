import { Schema, model } from 'mongoose'

const PaymentMethodSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true
    },
    accountNumber: {
        type: String
    },
    description: {
        type: String
    }
}) 

PaymentMethodSchema.methods.toJSON = function () {
    const { __v, _id, ...paymentMethod } = this.toObject()

    paymentMethod.id = _id

    return paymentMethod
}

export default model('PaymentMethod', PaymentMethodSchema)