import { Request, Response } from 'express'
import SecondaryBanner from '../models/secondaryBanner'

export const getSecondaryBanners = async (req: Request, res: Response) => {

    const { limit = 10, from = 0 } = req.query

    const SecondaryBanners = await SecondaryBanner.find()
        .skip(Number(from))
        .limit(Number(limit))

    res.json(SecondaryBanners)
}

export const getSecondaryBannerByBannerId = async (req: Request, res: Response) => {
    
        const { bannerId } = req.params
    
        const banner = await SecondaryBanner.findOne({ bannerId })
    
        res.json(banner)
    
}

export const addSecondaryBanner = async (req: Request, res: Response) => {

    const { title, src, bannerId } = req.body

    const banner = new SecondaryBanner({ 
        title,
        bannerId,
        src: {
            desktop: src.desktop,
            mobile: src.mobile
        }
     })

    await banner.save()

    res.status(201).json(banner)

}

export const updateSecondaryBanner = async (req: Request, res: Response) => {

    const { id } = req.params

    const banner = await SecondaryBanner.findByIdAndUpdate(id, req.body, { new: true })

    res.json(banner)

}

export const deleteSecondaryBanner = async (req: Request, res: Response) => {

    const { id } = req.params

    await SecondaryBanner.findByIdAndDelete(id)

    res.json({ msg: 'Secondary banner deleted' })

}