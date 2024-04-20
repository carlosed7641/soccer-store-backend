import { Router } from 'express'
import { check } from 'express-validator'
import { createOrder, deleteOrder, getOrderByOrderFormId, getOrders, updateOrder } from '../controllers/orders'
import { validateFields } from '../middlewares'
import { existOrderById } from '../helpers'

export const orders = Router()

//TODO: Validar que este logueado para consultar todas las ordenes
orders.get('/', getOrders)

orders.get('/:orderFormId', getOrderByOrderFormId)

//TODO: Get order by User
// orders.get('/orderForm/:email', getOrderByUserEmail)

orders.post('/', [
    check('orderFormId', 'OrderFormId is required').not().isEmpty(),
    check('clientProfileData.email', 'Client email is required').not().isEmpty(),
    check('clientProfileData.email', 'Client email is not valid').isEmail(),
    check('clientProfileData.name', 'Client name is required').not().isEmpty(),
    check('clientProfileData.lastName', 'Client lastName is required').not().isEmpty(),
    check('clientProfileData.document', 'Client document is required').not().isEmpty(),
    check('clientProfileData.phone', 'Client phone is required').not().isEmpty(),
    check('clientProfileData.terms', 'Client terms is required').not().isEmpty(),
    check('shippingData.address.addressType', 'AddressType is required').not().isEmpty(),
    check('shippingData.address.street', 'Street is required').not().isEmpty(),
    check('shippingData.address.addressNumber', 'AddressNumber is required').not().isEmpty(),
    check('shippingData.address.reference', 'Reference is required').not().isEmpty(),
    check('shippingData.address.neighborhood', 'Neighborhood is required').not().isEmpty(),
    check('shippingData.address.city', 'City is required').not().isEmpty(),
    check('shippingData.address.state', 'State is required').not().isEmpty(),
    check('shippingData.logisticsInfo.selectedDeliveryChannel', 'Selected Delivery Channel is required').not().isEmpty(),
    check('shippingData.logisticsInfo.shippingEstimate', 'Shipping estimate is required').not().isEmpty(),
    check('shippingData.logisticsInfo.price', 'Shipping price is required').not().isEmpty(),
    check('paymentData.paymentSystem', 'Payment method is required').not().isEmpty(),
    check('paymentData.installments', 'Payment installments is required').not().isEmpty(),
    check('loggedIn', 'LoggenIn is required').not().isEmpty(),
    check('items', 'OrderItems is required').not().isEmpty(),
    check('items', 'OrderItems is not valid').isArray(),
    check('total', 'Total is required').not().isEmpty(),
    validateFields
], createOrder)

orders.put('/:id', [
    check('id', 'Id is required').not().isEmpty(),
    check('id', 'Id is not valid').isMongoId(),
    check('id').custom(existOrderById),
    validateFields
], updateOrder)

orders.delete('/:id', [
    check('id', 'Id is required').not().isEmpty(),
    check('id', 'Id is not valid').isMongoId(),
    check('id').custom(existOrderById),
    validateFields
], deleteOrder)