import mongoose from 'mongoose'

export const dbConnection = async () => {

    try {
        const connectionString = process.env.MONGODB_CNN || ''

        await mongoose.connect(connectionString)

        console.log('DB Online')

    } catch (error) {

        console.log(error)
        throw new Error('Error a la hora de iniciar la BD')
    }
}