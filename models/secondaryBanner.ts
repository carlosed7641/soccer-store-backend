import { Schema, model } from 'mongoose'

const SecondaryBannerSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    bannerId: {
        type: String,
        unique: true,
        required: true
    },
    src: {
        desktop: {
            type: String,
            required: true
        },
        mobile: {
            type: String,
            required: true
        }
    }
}) 

SecondaryBannerSchema.methods.toJSON = function () {
    const { __v, _id, ...banner } = this.toObject()

    banner.id = _id

    return banner
}

export default model('SecondaryBanner', SecondaryBannerSchema)