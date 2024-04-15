import { Router } from 'express'
import { check } from 'express-validator'
import { addSecondaryBanner, deleteSecondaryBanner, getSecondaryBannerByBannerId, getSecondaryBanners, updateSecondaryBanner } from '../controllers/secondaryBanners'
import { validateFields } from '../middlewares'
import { existSecondaryBannerById } from '../helpers'

export const secondaryBanners = Router()

secondaryBanners.get('/', getSecondaryBanners)

secondaryBanners.get('/:bannerId', getSecondaryBannerByBannerId)

secondaryBanners.post('/', [
    check('title', 'Title is required').not().isEmpty(),
    check('bannerId', 'Banner id is required').not().isEmpty(),
    check('src.desktop', 'Desktop image is required').not().isEmpty(),
    check('src.mobile', 'Mobile image is required').not().isEmpty(),
    validateFields
], addSecondaryBanner)

secondaryBanners.put('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existSecondaryBannerById),
    validateFields
], updateSecondaryBanner)

secondaryBanners.delete('/:id', [
    check('id', 'Invalid id').isMongoId(),
    check('id').custom(existSecondaryBannerById),
    validateFields
], deleteSecondaryBanner)