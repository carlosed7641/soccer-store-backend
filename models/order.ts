import { Schema, model } from 'mongoose'

const OrderSchema = new Schema({
    orderFormId: {
        type: String,
        required: true,
        unique: true
    },
    clientProfileData: {
        email: {
            type: String,
            required: true
        },
        name: {
            type: String,
            required: true
        },
        lastName: {
            type: String,
            required: true
        },
        document: {
            type: String,
            required: true
        },
        phone: {
            type: String,
            required: true
        },
        terms: {
            type: Boolean,
            required: true
        }
    },
    shippingData: {
        address: {
            addressType: {
                type: String,
                required: true
            },
            street: {
                type: String,
                required: true
            },
            addressNumber: {
                type: String,
                required: true
            },
            apartment: {
                type: String
            },
            reference: {
                type: String,
                required: true
            },
            neighborhood: {
                type: String,
                required: true
            },
            city: {
                type: String,
                required: true
            },
            state: {
                type: String,
                required: true
            }
        },
        logisticsInfo: {
            selectedDeliveryChannel: {
                type: String,
                required: true
            },
            shippingEstimate: {
                type: Number,
                required: true
            },
            price: {
                type: Number,
                required: true
            }
        }
    },
    paymentData: {
        paymentSystem: {
            type: String,
            required: true
        },
        installments: {
            type: Number,
            default: 1
        }
    },
    loggedIn: {
        type: Boolean,
        required: true
    },
    total: {
        type: Number,
        required: true
    },
    items: {
        type: Array,
        validate: {
            validator: function(array: any[]) {
                return array.length > 0
            },
            message: 'Array must have at least one element'
        },
        required: true
    }
})

OrderSchema.methods.toJSON = function () {
    const { __v, _id, ...order } = this.toObject()

    order.id = _id

    return order
}

export default model('Order', OrderSchema)