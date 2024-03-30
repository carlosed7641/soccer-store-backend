import { Router } from 'express'
import { check } from 'express-validator'
import {
    createSubcategory,
    deleteSubcategory,
    getSubcategories,
    getSubcategoryById,
    updatesubCategory
} from '../controllers/subcategories'
import { validateFields } from '../middlewares'
import { existCategoryById, existSubcategoryById } from '../helpers'

export const subcategories = Router()

subcategories.get('/', getSubcategories)

subcategories.get('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existSubcategoryById),
    validateFields
], getSubcategoryById)

subcategories.post('/', [
    check('name', 'Name is required').not().isEmpty(),
    check('category', 'Invalid Id').isMongoId(),
    check('category').custom(existCategoryById),
    validateFields
], createSubcategory)

subcategories.put('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existSubcategoryById),
    validateFields
], updatesubCategory)

subcategories.delete('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existSubcategoryById),
    validateFields
], deleteSubcategory)