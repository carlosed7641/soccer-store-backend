import { Router } from 'express'
import { check } from 'express-validator'
import { validateFields } from '../middlewares'
import { updateBannerImageClodinary, updateImageClodinary } from '../controllers/uploads'
import { allowedCollections } from '../helpers'

export const uploads = Router()

uploads.put('/:collection/:id', [
    // validateFile,
    check('id', 'Id is not valid').isMongoId(),
    check('collection').custom(c => allowedCollections(c, ['products', 'featured-brands'])),
    check('image', 'Image is required').not().isEmpty(),
    validateFields
], updateImageClodinary)

uploads.put('/banner/:type/:id', [
    // validateFile,
    check('id', 'Id is not valid').isMongoId(),
    check('type').custom(c => allowedCollections(c, ['main-banners', 'secondary-banners'])),
    check('src.desktop', 'Desktop image is required').not().isEmpty(),
    check('src.mobile', 'Mobile image is required').not().isEmpty(),
    validateFields
], updateBannerImageClodinary)