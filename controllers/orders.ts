import { Request, Response } from 'express'
import Order from '../models/order'

export const getOrders = async (req: Request, res: Response) => {

    const { limit = 50, from = 0 } = req.query

    const orders = await Order.find()
        .skip(Number(from))
        .limit(Number(limit))

    res.json(orders)
}

export const getOrderById = async (req: Request, res: Response) => {

    const { id } = req.params

    const order = await Order.findById(id)

    res.json(order)
}

export const getOrderByOrderFormId = async (req: Request, res: Response) => {

    const { orderFormId } = req.params

    const order = await Order.findOne({ orderFormId })

    res.json(order)
}

export const createOrder = async (req: Request, res: Response) => {

    const { body } = req

    const order = new Order(body)

    await order.save()

    res.status(201).json(order)
}

export const updateOrder = async (req: Request, res: Response) => {

    const { id } = req.params
    const { body } = req

    const order = await Order.findByIdAndUpdate(id, body, {new: true})

    res.json(order)

}

export const deleteOrder = async (req: Request, res: Response) => {

    const { id } = req.params

    await Order.findByIdAndDelete(id)

    res.json({message: 'Order deleted'})

}