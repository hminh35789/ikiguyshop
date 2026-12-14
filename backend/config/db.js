import mongoose from 'mongoose'
import dns from 'node:dns/promises'
dns.setServers(['1.1.1.1', '1.0.0.1'])

export const connectDB = async (req, res) => {
  try {
    await mongoose.connect(process.env.MONGO_URL)
    console.log('Database connected')
  } catch (error) {
    console.log(`error in connecting database ${error}`)
  }
}
