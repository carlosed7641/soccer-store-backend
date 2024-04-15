import { Schema, model } from 'mongoose'

const MainBannerSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    link: {
        url: {
            type: String,
            default: ''
        },
        target: {
            type: String,
            default: '_self'
        }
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

MainBannerSchema.methods.toJSON = function () {
    const { __v, _id, ...banner } = this.toObject()

    banner.id = _id

    return banner
}

export default model('MainBanner', MainBannerSchema)