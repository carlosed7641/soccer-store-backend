import { Router } from 'express'
import { check } from 'express-validator'
import { validateFields } from '../middlewares'
import { updateImageClodinary } from '../controllers/uploads'
import { allowedCollections } from '../helpers'

export const uploads = Router()

uploads.put('/:collection/:id', [
    // validateFile,
    check('id', 'Id is not valid').isMongoId(),
    check('collection').custom(c => allowedCollections(c, ['products'])),
    check('image', 'Image is required').not().isEmpty(),
    validateFields
], updateImageClodinary)