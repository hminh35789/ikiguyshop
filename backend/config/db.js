import mongoose from 'mongoose'
import { setServers } from 'node:dns/promises'
setServers(['1.1.1.1', '8.8.8.8'])

export const connectDB = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('Database connected')
  } catch (error) {
    console.log(`error in connecting database ${error}`)
  }
}
