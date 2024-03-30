import { Request, Response } from 'express'
import Subcategory from '../models/subcategory'
// import { capitalizeWord } from '../helpers'

export const getSubcategories = async (req: Request, res: Response) => {

    const { limit = 10, from = 0 } = req.query

    const subcategories = await Subcategory.find()
        .populate('category', 'name')
        .skip(Number(from))
        .limit(Number(limit))

    res.json(subcategories)

}

export const getSubcategoryById = async (req: Request, res: Response) => {

    const { id } = req.params

    const subcategory = await Subcategory.findById(id)
        .populate('category', 'name')

    res.json(subcategory)

}

export const createSubcategory = async (req: Request, res: Response) => {

    const { ...body } = req.body

    const subcategoryDB = await Subcategory.findOne({ name: body.name })

    if (subcategoryDB) {
        return res.status(400).json({
            msg: `The subcategory ${subcategoryDB.name} already exists`
        })
    }

    // const data = {
    //     ...body,
    //     //TODO: name: capitalizeWord(req.body.name) 
    //     name: body.name
    // }

    const subcategory = new Subcategory(body)

    await subcategory.save()

    res.status(201).json(subcategory)

}

export const updatesubCategory = async (req: Request, res: Response) => {

    const { id } = req.params

    const subcategory = await Subcategory.findByIdAndUpdate(id, req.body, { new: true })

    res.json(subcategory)

}

export const deleteSubcategory = async (req: Request, res: Response) => {

    const { id } = req.params

    const subcategory = await Subcategory.findById(id)
        .populate('category', 'name')

    await Subcategory.findByIdAndDelete(id)

    res.json(subcategory)
}