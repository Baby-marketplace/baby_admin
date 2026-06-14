'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getReviews, approveReview, rejectReview } from '@/services/reviews.service'
import Pagination from '@/components/ui/Pagination'
import Header from '@/components/layout/Header'
import { CheckCircle, XCircle, Star } from 'lucide-react'

export default function ReviewsPage() {
  const [page, setPage] = useState(1)
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved'>('all')
  const qc = useQueryClient()

  const approved = filter === 'approved' ? true : filter === 'pending' ? false : undefined

  const { data, isLoading } = useQuery({
    queryKey: ['reviews', page, filter],
    queryFn: () => getReviews(page, 20, approved),
  })

  const { mutate: approve } = useMutation({ mutationFn: approveReview, onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews'] }) })
  const { mutate: reject } = useMutation({ mutationFn: rejectReview, onSuccess: () => qc.invalidateQueries({ queryKey: ['reviews'] }) })

  return (
    <div>
      <Header title="Reviews" />
      <div className="p-6">
        <div className="flex gap-2 mb-4">
          {(['all', 'pending', 'approved'] as const).map((f) => (
            <button key={f} onClick={() => { setFilter(f); setPage(1) }}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                filter === f ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >{f}</button>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Rating</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Comment</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Verified</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Helpful</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Date</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <tr key={i}><td colSpan={6} className="px-4 py-3"><div className="h-4 bg-gray-200 animate-pulse rounded" /></td></tr>
                  ))
                : data?.data.map((review) => (
                    <tr key={review.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <Star size={14} className="text-yellow-400 fill-yellow-400" />
                          <span className="font-medium">{review.rating}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600 max-w-xs truncate">{review.comment ?? '—'}</td>
                      <td className="px-4 py-3"><span className={`text-xs font-medium ${review.is_verified ? 'text-green-600' : 'text-gray-400'}`}>{review.is_verified ? 'Yes' : 'No'}</span></td>
                      <td className="px-4 py-3 text-gray-500">{review.helpful_count}</td>
                      <td className="px-4 py-3 text-gray-500">{new Date(review.created_at).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {!review.is_approved && (
                            <button onClick={() => approve(review.id)} className="flex items-center gap-1 text-green-600 text-xs font-medium">
                              <CheckCircle size={13} /> Approve
                            </button>
                          )}
                          <button onClick={() => reject(review.id)} className="flex items-center gap-1 text-red-500 text-xs font-medium">
                            <XCircle size={13} /> Reject
                          </button>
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
