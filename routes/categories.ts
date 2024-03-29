import { Router } from 'express'
import { check } from 'express-validator'
import {
    createCategory,
    deleteCategory,
    getCategories,
    getCategoryById,
    updateCategory
} from '../controllers/categories'
import { validateFields } from '../middlewares'
import { existCategoryById } from '../helpers'

export const categories = Router()

categories.get('/', getCategories)

categories.get('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existCategoryById),
    validateFields
], getCategoryById)

categories.post('/', [
    check('name', 'Name is required').not().isEmpty(),
    validateFields
], createCategory)

categories.put('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existCategoryById),
    check('name', 'Name is required').not().isEmpty(),
    validateFields
], updateCategory)

categories.delete('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existCategoryById),
    validateFields
], deleteCategory)