import { Router } from 'express'
import { check } from 'express-validator'
import { addBanner, deleteMainBanner, getMainBanners, updateMainBanner } from '../controllers/mainBanners'
import { validateFields } from '../middlewares'
import { existMainBannerById } from '../helpers'

export const mainBanners = Router()

mainBanners.get('/', getMainBanners)

mainBanners.post('/', [
    check('title', 'Title is required').not().isEmpty(),
    check('src.desktop', 'Desktop image is required').not().isEmpty(),
    check('src.mobile', 'Mobile image is required').not().isEmpty(),
    validateFields
], addBanner)

mainBanners.put('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existMainBannerById),
    validateFields
], updateMainBanner)

mainBanners.delete('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existMainBannerById),
    validateFields
], deleteMainBanner)