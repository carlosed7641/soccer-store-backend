import { Request, Response } from 'express'
import FeaturedBrand from '../models/featuredBrand'

export const getFeaturedBrands = async (req: Request, res: Response) => {

    const { limit = 10, from = 0 } = req.query

    const query = { status: true }

    const featuredBrands = await FeaturedBrand.find(query)
        .skip(Number(from))
        .limit(Number(limit))

    res.json(featuredBrands)
}

export const createFeaturedBrand = async (req: Request, res: Response) => {

    const featuredBrand = new FeaturedBrand(req.body)

    await featuredBrand.save()

    res.status(201).json(featuredBrand)
}

export const updateFeaturedBrand = async (req: Request, res: Response) => {

    const { id } = req.params

    const featuredBrand = await FeaturedBrand.findByIdAndUpdate(id, req.body, { new: true })

    res.json(featuredBrand)
}

export const deleteFeaturedBrand = async (req: Request, res: Response) => {

    const { id } = req.params

    await FeaturedBrand.findByIdAndUpdate(id, { status: false }, { new: true })

    res.json({ msg: 'Featured brand deleted' })
}