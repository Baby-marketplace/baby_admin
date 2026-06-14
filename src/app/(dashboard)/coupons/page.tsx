'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getCoupons, createCoupon, toggleCoupon } from '@/services/coupons.service'
import Pagination from '@/components/ui/Pagination'
import Header from '@/components/layout/Header'
import { Plus, ToggleLeft, ToggleRight } from 'lucide-react'

export default function CouponsPage() {
  const [page, setPage] = useState(1)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ code: '', type: 'fixed', value: 0, max_uses: '' })
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({ queryKey: ['coupons', page], queryFn: () => getCoupons(page, 20) })

  const { mutate: add } = useMutation({
    mutationFn: () => createCoupon({
      code: form.code,
      type: form.type,
      value: form.value,
      max_uses: form.max_uses ? parseInt(form.max_uses) : undefined,
      is_active: true,
      max_uses_per_user: 1,
    }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['coupons'] }); setShowForm(false) },
  })

  const { mutate: toggle } = useMutation({
    mutationFn: ({ id, is_active }: { id: string; is_active: boolean }) => toggleCoupon(id, is_active),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['coupons'] }),
  })

  return (
    <div>
      <Header title="Coupons" />
      <div className="p-6">
        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">Manage discount coupons</p>
          <button onClick={() => setShowForm(!showForm)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
            <Plus size={16} /> New Coupon
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl border border-gray-200 p-5 mb-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-4">Create Coupon</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="Code (e.g. SAVE20)" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="fixed">Fixed</option>
                <option value="percentage">Percentage</option>
              </select>
              <input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: parseFloat(e.target.value) })} placeholder={form.type === 'fixed' ? 'Amount (UZS)' : 'Percent (%)'} className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={form.max_uses} onChange={(e) => setForm({ ...form, max_uses: e.target.value })} placeholder="Max uses (optional)" className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button onClick={() => form.code && add()} className="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">Create</button>
          </div>
        )}

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Code</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Type</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Value</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Uses</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Active</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Toggle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-4 bg-gray-200 animate-pulse rounded" /></td></tr>
                  ))
                : data?.data.map((coupon) => (
                    <tr key={coupon.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-mono font-medium text-gray-900">{coupon.code}</td>
                      <td className="px-4 py-3 text-gray-500 capitalize">{coupon.type}</td>
                      <td className="px-4 py-3 font-medium">{coupon.type === 'percentage' ? `${coupon.value}%` : `${coupon.value.toLocaleString()} UZS`}</td>
                      <td className="px-4 py-3 text-gray-500">{coupon.uses_count}{coupon.max_uses ? ` / ${coupon.max_uses}` : ''}</td>
                      <td className="px-4 py-3"><span className={`text-xs font-medium ${coupon.is_active ? 'text-green-600' : 'text-gray-400'}`}>{coupon.is_active ? 'Yes' : 'No'}</span></td>
                      <td className="px-4 py-3">
                        <button onClick={() => toggle({ id: coupon.id, is_active: !coupon.is_active })} className="text-gray-500 hover:text-blue-600">
                          {coupon.is_active ? <ToggleRight size={20} className="text-blue-600" /> : <ToggleLeft size={20} />}
                        </button>
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
          {data && <Pagination page={page} total={data.total} limit={20} onPageChange={setPage} />}
        </div>
      </div>
    </div>
  )
}
