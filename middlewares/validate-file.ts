import { NextFunction, Request, Response } from 'express'

export const validateFile = (req: Request, res: Response, next: NextFunction) => {

    if (!req.files || !Object.keys(req.files).length || !req.files.sampleFile) {
        return res.status(400).json({ msg: 'No files to upload' })
    }

    next()
}