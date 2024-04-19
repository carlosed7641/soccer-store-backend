import { Router } from 'express'
import { createPaymentMethod, deletePaymentMethod, getPaymentMethods, updatePaymentMethod } from '../controllers/paymentMethods'
import { check } from 'express-validator'
import { validateFields } from '../middlewares'
import { existPaymentMethodById } from '../helpers'

export const paymentMethods = Router()

paymentMethods.get('/', getPaymentMethods)

paymentMethods.post('/', [check('name', 'Name is required').not().isEmpty()], createPaymentMethod)

paymentMethods.put('/:id', [
    check('name', 'Name is required').not().isEmpty(),
    check('id', 'Id is required').not().isEmpty(),
    check('id', 'Id is not valid').isMongoId(),
    check('id').custom(existPaymentMethodById),
    validateFields
], updatePaymentMethod)

paymentMethods.delete('/:id', [
    check('id', 'Id is required').not().isEmpty(),
    check('id', 'Id is not valid').isMongoId(),
    check('id').custom(existPaymentMethodById),
    validateFields
], deletePaymentMethod)

