import { Router } from 'express'
import { check } from 'express-validator'
import { createCollection, getCollectionByCollectionId, getCollections, updateCollection, deleteCollection } from '../controllers/collections'
import { validateFields } from '../middlewares'
import { existCollectionById } from '../helpers'

export const collections = Router()

collections.get('/', getCollections)

collections.get('/:collectionId', getCollectionByCollectionId)

collections.post('/', [
    check('title', 'Title is required').not().isEmpty(),
    check('products', 'Products is required').not().isEmpty(),
    check('products', 'Products is not an array').isArray(),
    check('products.*', 'Products is not a valid Mongo ID').isMongoId(),
    check('collectionId', 'Collection ID is required').not().isEmpty(),
    validateFields
], createCollection)

collections.put('/:id', [
    check('id', 'ID is not a valid Mongo ID').isMongoId(),
    check('id').custom(existCollectionById),
    validateFields
], updateCollection)

collections.delete('/:id', [
    check('id', 'ID is not a valid Mongo ID').isMongoId(),
    check('id').custom(existCollectionById),
    validateFields
], deleteCollection)