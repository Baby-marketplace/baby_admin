'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getProducts, approveProduct, rejectProduct } from '@/services/products.service'
import StatusBadge from '@/components/ui/StatusBadge'
import Pagination from '@/components/ui/Pagination'
import Header from '@/components/layout/Header'
import { CheckCircle, XCircle } from 'lucide-react'

const FILTERS = ['all', 'pending', 'approved', 'rejected']

export default function ProductsPage() {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState('all')
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['products', page, filter],
    queryFn: () => getProducts(page, 20, filter === 'all' ? undefined : filter),
  })

  const { mutate: approve } = useMutation({
    mutationFn: approveProduct,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })

  const { mutate: reject } = useMutation({
    mutationFn: (id: string) => rejectProduct(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['products'] }),
  })

  return (
    <div>
      <Header title="Products" />
      <div className="p-6">
        <div className="flex gap-2 mb-4">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => { setFilter(f); setPage(1) }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Title</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Approval</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Age Group</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}><td colSpan={5} className="px-4 py-3"><div className="h-4 bg-gray-200 animate-pulse rounded" /></td></tr>
                  ))
                : data?.data.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{p.title}</td>
                      <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                      <td className="px-4 py-3"><StatusBadge status={p.approval_status} /></td>
                      <td className="px-4 py-3 text-gray-500">{p.age_group ?? '—'}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {p.approval_status === 'pending' && (
                            <>
                              <button onClick={() => approve(p.id)} className="flex items-center gap-1 text-green-600 text-xs font-medium hover:text-green-700">
                                <CheckCircle size={14} /> Approve
                              </button>
                              <button onClick={() => reject(p.id)} className="flex items-center gap-1 text-red-600 text-xs font-medium hover:text-red-700">
                                <XCircle size={14} /> Reject
                              </button>
                            </>
                          )}
                        </div>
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
