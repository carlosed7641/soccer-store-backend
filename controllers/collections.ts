import { Request, Response } from 'express'
import Collection from '../models/collection'

export const getCollections = async (req: Request, res: Response) => {

    const { limit = 20, from = 0 } = req.query
    const query = { status: true }

    const collections = await Collection.find(query)
        .populate('products')
        .skip(Number(from))
        .limit(Number(limit))

    res.json(collections)
}

export const getCollectionByCollectionId = async (req: Request, res: Response) => {

    const { collectionId } = req.params

    const query = { collectionId, status: true }

    const collection = await Collection.find(query)
        .populate('products')

    res.json(collection)
}

export const createCollection = async (req: Request, res: Response) => {

    const collectionDB = await Collection.findOne({
        collectionId: req.body.collectionId
    })

    if (collectionDB) {
        return res.status(400).json({
            msg: `The collection with collectionId ${collectionDB.collectionId} already exists`
        })
    }

    const collection = new Collection(req.body)

    await collection.save()

    res.status(201).json(collection)
}

export const updateCollection = async (req: Request, res: Response) => {

    const { id } = req.params

    let updateQuery = req.body

    if (req.body.products && req.body.products.length > 0) {
        updateQuery = { $addToSet: { products: { $each: req.body.products } } }
    }

    const collection = await Collection.findByIdAndUpdate(id, updateQuery, { new: true })
        .populate('products')

    res.json(collection)
}

export const deleteCollection = async (req: Request, res: Response) => {

    const { id } = req.params

    const collection = await Collection.findByIdAndUpdate(id, { status: false }, { new: true })
        .populate('products')

    res.json(collection)
}
