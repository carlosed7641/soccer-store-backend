import { Request, Response } from 'express'
import Product from '../models/product'

export const getProducts = async (req: Request, res: Response) => {

    const { limit = 20, from = 0 } = req.query
    const query = { status: true }

    const products = await Product.find(query)
        .populate({
            path: 'subcategory',
            populate: {
                path: 'category'
            }
        })
        .skip(Number(from))
        .limit(Number(limit))

    res.json(products)
}

export const getProductById = async (req: Request, res: Response) => {

    const { id } = req.params

    const product = await Product.findById(id)
        .populate({
            path: 'subcategory',
            populate: {
                path: 'category'
            }
        })

    res.json(product)
}


export const createProduct = async (req: Request, res: Response) => {

    const productDB = await Product.findOne({ reference: req.body.reference })

    if (productDB) {
        return res.status(400).json({
            msg: `The product with reference ${productDB.reference} already exists`
        })
    }

    const product = new Product(req.body)

    await product.save()

    res.status(201).json(product)
}

export const updateProduct = async (req: Request, res: Response) => {

    const { id } = req.params

    const product = await Product.findByIdAndUpdate(id, req.body, { new: true })
        .populate({
            path: 'subcategory',
            populate: {
                path: 'category'
            }
        })

    res.json(product)
}


export const deleteProduct = async (req: Request, res: Response) => {
    
        const { id } = req.params
    
        const product = await Product.findByIdAndUpdate(id, { status: false }, { new: true })
            .populate({
                path: 'subcategory',
                populate: {
                    path: 'category'
                }
            })

        res.json(product)
}
