import express from 'express'
import { categories, collections, featuredBrands, mainBanners, products, secondaryBanners, subcategories, paymentMethods, orders } from '../routes'
import { dbConnection } from '../database/config'
import cors from 'cors'

interface Paths {
    [key: string]: string
}

export class Server {

    private app: express.Application
    private port: number
    private paths: Paths

    constructor() {
        this.app = express()
        this.port = Number(process.env.PORT) 

        this.paths = {
            categories: '/categories',
            subcategories: '/subcategories',
            products: '/products',
            collections: '/collections',
            mainBanners: '/main-banners',
            secondaryBanners: '/secondary-banners',
            featuredBrands: '/featured-brands',
            paymentMethods: '/payment-methods',
            orders: '/orders'
        }

        this.middlewares()

        this.connectDB()

        this.routes()

    }

    private async connectDB() {
        await dbConnection()
    }

    private middlewares() {
        // CORS
        this.app.use(cors())

        // Parse the body of the request
        this.app.use(express.json())
    }

    private routes() {
        this.app.use(this.paths.categories, categories)
        this.app.use(this.paths.subcategories, subcategories)
        this.app.use(this.paths.products, products)
        this.app.use(this.paths.collections, collections)
        this.app.use(this.paths.mainBanners, mainBanners)
        this.app.use(this.paths.secondaryBanners, secondaryBanners)
        this.app.use(this.paths.featuredBrands, featuredBrands)
        this.app.use(this.paths.paymentMethods, paymentMethods)
        this.app.use(this.paths.orders, orders)
    }
    listen() {
        this.app.listen(this.port, () => {
            console.log(`Server running on port http://localhost:${this.port}`)
        })
    }
}