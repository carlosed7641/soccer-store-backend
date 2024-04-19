import { Request, Response } from 'express'
import PaymentMethod from '../models/paymentMethod'

export const getPaymentMethods = async (req: Request, res: Response) => {

    const paymentMethods = await PaymentMethod.find({ status: true })

    res.json(paymentMethods)
    
}

export const createPaymentMethod = async (req: Request, res: Response) => {

    const paymentMethod = new PaymentMethod(req.body)

    await paymentMethod.save()

    res.status(201).json(paymentMethod)

}

export const updatePaymentMethod = async (req: Request, res: Response) => {

    const { id } = req.params

    const paymentMethod = await PaymentMethod.findByIdAndUpdate(id, req.body, { new: true })

    res.json(paymentMethod)

}

export const deletePaymentMethod = async (req: Request, res: Response) => {

    const { id } = req.params

    await PaymentMethod.findByIdAndUpdate(id, { status: false }, { new: true })

    res.json({ msg: 'Payment method deleted' })

}