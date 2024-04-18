import { Router } from 'express'
import { check } from 'express-validator'
import { createFeaturedBrand, deleteFeaturedBrand, getFeaturedBrands, updateFeaturedBrand } from '../controllers/featuredBrands'
import { validateFields } from '../middlewares'
import { existFeaturedBrandById } from '../helpers'

export const featuredBrands = Router()

featuredBrands.get('/', getFeaturedBrands)

featuredBrands.post('/', [
    check('name', 'Name is required').not().isEmpty(),
    check('image', 'Image is required').not().isEmpty(),
    check('productId', 'Product id is required').not().isEmpty(),
    validateFields
], createFeaturedBrand)

featuredBrands.put('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existFeaturedBrandById),
    validateFields
], updateFeaturedBrand)

featuredBrands.delete('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existFeaturedBrandById),
    validateFields
], deleteFeaturedBrand)