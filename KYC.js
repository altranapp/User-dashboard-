import mongoose from 'mongoose'
const kycSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  fullName: String, country: String, 
  sex: { type: String, enum: ['Male', 'Female', 'Other'] },
  phone: String,
  status: { type: String, enum: ['Incomplete', 'Approved', 'Rejected'], default: 'Incomplete' }
}, { timestamps: true })
export default mongoose.model('KYC', kycSchema)