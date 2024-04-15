import { Request, Response } from 'express'
import MainBanner from '../models/mainBanner'

export const getMainBanners = async (req: Request, res: Response) => {

    const { limit = 10, from = 0 } = req.query

    const mainBanners = await MainBanner.find()
        .skip(Number(from))
        .limit(Number(limit))

    res.json(mainBanners)
}

export const addBanner = async (req: Request, res: Response) => {

    const { title, link, src } = req.body

    const banner = new MainBanner({ 
        title,
        link: {
            url: link.url,
            target: link.target
        },
        src: {
            desktop: src.desktop,
            mobile: src.mobile
        }
     })

    await banner.save()

    res.status(201).json(banner)

}

export const updateMainBanner = async (req: Request, res: Response) => {

    const { id } = req.params


    const banner = await MainBanner.findByIdAndUpdate(id, req.body, { new: true })

    res.json(banner)

}

export const deleteMainBanner = async (req: Request, res: Response) => {

    const { id } = req.params

    await MainBanner.findByIdAndDelete(id)

    res.json({ msg: 'Main banner deleted' })

}