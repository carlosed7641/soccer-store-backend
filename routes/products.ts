import { Router } from 'express'
import { createProduct, deleteProduct, getProductById, getProducts, updateProduct } from '../controllers/products'
import { validateFields } from '../middlewares'
import { check } from 'express-validator'
import { existProductById, existSubcategoryById } from '../helpers'
import { productSearchController } from '../controllers/productSearch'

export const products = Router()

products.get('/', getProducts)

products.get('/:id', [
    check('id', 'ID is not a valid Mongo ID').isMongoId(),
    check('id').custom(existProductById),
    validateFields
], getProductById)

products.get('/search/:collection/:term', productSearchController)

products.post('/', [
    check('name', 'Name is required').not().isEmpty(),
    check('subcategory', 'Subcategory is required').not().isEmpty(),
    check('subcategory', 'Subcategory is not a valid ID').isMongoId(),
    check('subcategory').custom(existSubcategoryById),
    check('brand', 'Brand is required').not().isEmpty(),
    check('reference', 'Reference is required').not().isEmpty(),
    check('sellingPrice', 'Selling price is required').not().isEmpty(),
    check('listPrice', 'List price is required').not().isEmpty(),
    check('stock', 'Stock is required').not().isEmpty(),
    check('productId', 'Product ID is required').not().isEmpty(),
    validateFields
], createProduct)

products.put('/:id', [
    check('id', 'ID is not a valid Mongo ID').isMongoId(),
    check('id').custom(existProductById),
    validateFields
], updateProduct)

products.delete('/:id', [
    check('id', 'ID is not a valid Mongo ID').isMongoId(),
    check('id').custom(existProductById),
    validateFields
], deleteProduct)