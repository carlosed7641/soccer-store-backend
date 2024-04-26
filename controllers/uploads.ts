import { Request, Response } from 'express'
import { v2 as cloudinary } from 'cloudinary'
import Product from '../models/product'
// import { UploadedFile } from 'express-fileupload'
    
cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET
})

export const updateImageClodinary = async (req: Request, res: Response) => {

    const { collection, id } = req.params
    const { image } = req.body

    let model

    switch (collection) {
        case 'products':
            model = await Product.findById(id)
            if (!model) return res.status(400).json({ msg: `There is no product with the id ${id}`})
            break
        default:
            return res.status(500).json({ msg: 'I forgot to validate this'})
    }

    // Limpiar imágenes previas
    // if (model.image) {
    //     // Hay que borrar la imagen del servidor
    //     const nameArr = model.image.split('/')
    //     const name = nameArr[nameArr.length - 1]
    //     const [public_id] = name.split('.')
    //     cloudinary.uploader.destroy(public_id)
    // }

    // const { tempFilePath } = req.files?.sampleFile as UploadedFile

    const { secure_url } = await cloudinary.uploader.upload(image)

    model.image = secure_url
    await model.save()
    res.json(model)

}