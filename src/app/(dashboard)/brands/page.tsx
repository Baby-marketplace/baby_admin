'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getBrands, createBrand, deleteBrand } from '@/services/catalog.service'
import Header from '@/components/layout/Header'
import { Plus, Trash2 } from 'lucide-react'

export default function BrandsPage() {
  const qc = useQueryClient()
  const [name, setName] = useState('')

  const { data } = useQuery({ queryKey: ['brands'], queryFn: () => getBrands(1, 100) })
  const brands: import('@/types').Brand[] = data?.data ?? []

  const { mutate: add } = useMutation({
    mutationFn: () => createBrand({ name, slug: name.toLowerCase().replace(/\s+/g, '-') }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['brands'] }); setName('') },
  })

  const { mutate: remove } = useMutation({
    mutationFn: deleteBrand,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['brands'] }),
  })

  return (
    <div>
      <Header title="Brands" />
      <div className="p-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Add Brand</h3>
          <div className="flex gap-3">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Brand name"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={() => name && add()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              <Plus size={16} /> Add
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          {brands.map((brand) => (
            <div key={brand.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900 text-sm">{brand.name}</p>
                <p className="text-xs text-gray-400">{brand.slug}</p>
              </div>
              <button onClick={() => remove(brand.id)} className="text-red-400 hover:text-red-600">
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
