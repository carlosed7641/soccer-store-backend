import { Request, Response } from 'express'
import Product from '../models/product'
import Subcategory from '../models/subcategory'
import Category from '../models/category'

const searchByName = async (term: string, res: Response) => {

    const regex = new RegExp(term, 'i')
    const query = { name: regex, status: true }

    try {
        const [total, products] = await Promise.all([
            Product.countDocuments(query),
            Product.find(query)
                .populate({
                    path: 'subcategory',
                    populate: {
                        path: 'category'
                    }
                })
        ])
        res.json({
            total,
            products
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: 'Internal server error'
        })
    }
}

const searchByCategory = async (term: string, res: Response) => {
     
    const category = await Category.findOne({ name: term })

    if (!category) return res.status(404).json({ msg: 'Category not found' })

    const subcategories = await Subcategory.find({ category: category._id })

    const subcategoryIds = subcategories.map(sub => sub._id)

    console.log(subcategoryIds)

    const query = { subcategory: { $in: subcategoryIds}, status: true }

    try {
        const [total, products] = await Promise.all([
            Product.countDocuments(query),
            Product.find(query)
                .populate({
                    path: 'subcategory',
                    populate: {
                        path: 'category'
                    }
                })
        ])
        res.json({
            total,
            products
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: 'Internal server error'
        })
    }

}

const searchBySubcategory = async (term: string, res: Response) => {
    
    const subcategory = await Subcategory.findOne({ name: term })

    if (!subcategory) return res.status(404).json({ msg: 'Subcategory not found' })

    const query = { subcategory: subcategory._id, status: true }

    try {
        const [total, products] = await Promise.all([
            Product.countDocuments(query),
            Product.find(query)
                .populate({
                    path: 'subcategory',
                    populate: {
                        path: 'category'
                    }
                })
        ])
        res.json({
            total,
            products
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: 'Internal server error'
        })
    }

}

const searchByProductId = async (term: string, res: Response) => {
    
    const query = { productId: term, status: true }

    try {
        const [total, products] = await Promise.all([
            Product.countDocuments(query),
            Product.find(query)
                .populate({
                    path: 'subcategory',
                    populate: {
                        path: 'category'
                    }
                })
        ])
        res.json({
            total,
            products
        })

    } catch (error) {
        console.log(error)
        res.status(500).json({
            msg: 'Internal server error'
        })
    }


}


export const productSearchController = async (req: Request, res: Response) => {

    const { collection, term } = req.params

    switch (collection) {
        case 'name':
            searchByName(term, res)
            break
        case 'productId':
            searchByProductId(term, res)
            break
        case 'category':
            searchByCategory(term, res)
            break
        case 'subcategory':
            searchBySubcategory(term, res)
            break
        default:
            return res.status(400).json({
                msg: `The collection ${collection} is not valid`
            })
    }
}