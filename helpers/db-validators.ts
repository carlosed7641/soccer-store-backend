import Category from '../models/category'
import Subcategory from '../models/subcategory'

export const existCategoryById = async (id: string) => {

    const category = await Category.findById(id)

    if (!category) throw new Error(`The category with id ${id} does not exist`)

}


export const existSubcategoryById = async (id: string) => {

    const subcategory = await Subcategory.findById(id)

    if (!subcategory) throw new Error(`The subcategory with id ${id} does not exist`)
}