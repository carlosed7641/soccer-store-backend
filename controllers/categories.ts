import { Request, Response } from 'express'
import Category from '../models/category'
import { capitalizeWord } from '../helpers'

export const getCategories = async (req: Request, res: Response) => {

    const { limit = 10, from = 0 } = req.query

    const categories = await Category.find()
        .skip(Number(from))
        .limit(Number(limit))

    res.json(categories)

}

export const getCategoryById = async (req: Request, res: Response) => {

    const { id } = req.params

    const category = await Category.findById(id)

    res.json(category)

}

export const createCategory = async (req: Request, res: Response) => {

    const nameWithoutParse = req.body.name.toUpperCase()
    const name = capitalizeWord(nameWithoutParse)

    const categoryDB = await Category.findOne({ name })

    if (categoryDB) {
        return res.status(400).json({
            msg: `The category ${categoryDB.name} already exists`
        })
    }

    const category = new Category({ name })

    await category.save()

    res.status(201).json(category)

}

export const updateCategory = async (req: Request, res: Response) => {

    const { id } = req.params

    const nameWithoutParse = req.body.name.toUpperCase()
    const name = capitalizeWord(nameWithoutParse)

    const category = await Category.findByIdAndUpdate(id, { name }, { new: true })

    res.json(category)

}

export const deleteCategory = async (req: Request, res: Response) => {

    const { id } = req.params

    const category = await Category.findById(id)

    await Category.findByIdAndDelete(id)

    res.json(category)
}