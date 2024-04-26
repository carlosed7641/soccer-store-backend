import Category from '../models/category'
import Collection from '../models/collection'
import Product from '../models/product'
import Subcategory from '../models/subcategory'
import MainBanner from '../models/mainBanner'
import SecondaryBanner from '../models/secondaryBanner'
import FeaturedBrand from '../models/featuredBrand'
import PaymentMethod from '../models/paymentMethod'
import Order from '../models/order'

export const existCategoryById = async (id: string) => {

    const category = await Category.findById(id)

    if (!category) throw new Error(`The category with id ${id} does not exist`)

}

export const existSubcategoryById = async (id: string) => {

    const subcategory = await Subcategory.findById(id)

    if (!subcategory) throw new Error(`The subcategory with id ${id} does not exist`)
}

export const existProductById = async (id: string) => {

    const product = await Product.findById(id)

    if (!product) throw new Error(`The product with id ${id} does not exist`)
}

export const existCollectionById = async (id: string) => {

    const collection = await Collection.findById(id)

    if (!collection) throw new Error(`The collection with id ${id} does not exist`)

}

export const existMainBannerById = async (id: string) => {

    const mainBanner = await MainBanner.findById(id)

    if (!mainBanner) throw new Error(`The main banner with id ${id} does not exist`)
}

export const existSecondaryBannerById = async (id: string) => {

    const secondaryBanner = await SecondaryBanner.findById(id)

    if (!secondaryBanner) throw new Error(`The secondary banner with id ${id} does not exist`)
}

export const existFeaturedBrandById = async (id: string) => {

    const featuredBrand = await FeaturedBrand.findById(id)

    if (!featuredBrand) throw new Error(`The featured brand with id ${id} does not exist`)

}

export const existPaymentMethodById = async (id: string) => {

    const paymentMethod = await PaymentMethod.findById(id)

    if (!paymentMethod) throw new Error(`The payment method with id ${id} does not exist`)
}

export const existOrderById = async (id: string) => {

    const order = await Order.findById(id)

    if (!order) throw new Error(`The order with id ${id} does not exist`)
}

export const allowedCollections = (collection: string, collections: string[]) => {
    const included = collections.includes(collection)
    if (!included) throw new Error(`The collection ${collection} is not allowed, ${collections} are allowed`)
    return true
}