import Category from '../models/category'

export const existCategoryById = async (id: string) => {

    const category = await Category.findById(id)

    if (!category) throw new Error(`The category with id ${id} does not exist`)

}