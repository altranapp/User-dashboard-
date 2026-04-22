import { useState } from 'react'
import api from '../api/axios'
import toast from 'react-hot-toast'

export default function KYCForm({ onComplete }) {
  const [form, setForm] = useState({ fullName: '', country: '', sex: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const countries = ['United States', 'United Kingdom', 'Canada', 'Nigeria', 'Germany', 'India', 'Brazil', 'Australia']

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/kyc/submit', form)
      toast.success('KYC approved! Trading unlocked')
      onComplete()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed')
    }
    setLoading(false)
  }

  return (
    <div className="max-w-md mx-auto bg-slate-800 p-6 rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Complete KYC</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Full Name" required className="w-full p-3 bg-slate-900 rounded-lg"
          value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} />
        <select required className="w-full p-3 bg-slate-900 rounded-lg"
          value={form.country} onChange={e => setForm({...form, country: e.target.value})}>
          <option value="">Select Country</option>
          {countries.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select required className="w-full p-3 bg-slate-900 rounded-lg"
          value={form.sex} onChange={e => setForm({...form, sex: e.target.value})}>
          <option value="">Select Sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input type="tel" placeholder="Phone Number" required className="w-full p-3 bg-slate-900 rounded-lg"
          value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        <button disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold">
          {loading ? 'Submitting...' : 'Submit KYC'}
        </button>
      </form>
    </div>
  )
}