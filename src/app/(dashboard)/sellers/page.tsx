'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getSellers, updateSellerStatus } from '@/services/sellers.service'
import StatusBadge from '@/components/ui/StatusBadge'
import Pagination from '@/components/ui/Pagination'
import Header from '@/components/layout/Header'
import { CheckCircle, XCircle, Ban } from 'lucide-react'

export default function SellersPage() {
  const [page, setPage] = useState(1)
  const qc = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['sellers', page],
    queryFn: () => getSellers(page, 20),
  })

  const { mutate: changeStatus } = useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => updateSellerStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['sellers'] }),
  })

  return (
    <div>
      <Header title="Sellers" />
      <div className="p-6">
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Name</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Slug</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Commission</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 5 }).map((_, j) => (
                      <td key={j} className="px-4 py-3">
                        <div className="h-4 bg-gray-200 animate-pulse rounded w-24" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                data?.data.map((seller) => (
                  <tr key={seller.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{seller.name}</td>
                    <td className="px-4 py-3 text-gray-500">{seller.slug}</td>
                    <td className="px-4 py-3 text-gray-500">{seller.commission_rate}%</td>
                    <td className="px-4 py-3"><StatusBadge status={seller.status} /></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {seller.status === 'pending' && (
                          <button
                            onClick={() => changeStatus({ id: seller.id, status: 'active' })}
                            className="flex items-center gap-1 text-green-600 hover:text-green-700 text-xs font-medium"
                          >
                            <CheckCircle size={14} /> Approve
                          </button>
                        )}
                        {seller.status === 'active' && (
                          <button
                            onClick={() => changeStatus({ id: seller.id, status: 'inactive' })}
                            className="flex items-center gap-1 text-yellow-600 hover:text-yellow-700 text-xs font-medium"
                          >
                            <XCircle size={14} /> Deactivate
                          </button>
                        )}
                        {seller.status !== 'blocked' && (
                          <button
                            onClick={() => changeStatus({ id: seller.id, status: 'blocked' })}
                            className="flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium"
                          >
                            <Ban size={14} /> Block
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {data && <Pagination page={page} total={data.total} limit={20} onPageChange={setPage} />}
        </div>
      </div>
    </div>
  )
}
