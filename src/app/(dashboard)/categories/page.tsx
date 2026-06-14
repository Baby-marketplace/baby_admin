'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getCategories, createCategory, deleteCategory } from '@/services/catalog.service'
import Header from '@/components/layout/Header'
import { Plus, Trash2 } from 'lucide-react'

export default function CategoriesPage() {
  const qc = useQueryClient()
  const [name, setName] = useState('')
  const [parentId, setParentId] = useState('')
  const [level, setLevel] = useState(0)

  const { data: categories } = useQuery({ queryKey: ['categories'], queryFn: getCategories })

  const { mutate: add } = useMutation({
    mutationFn: () => createCategory({
      name,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      parent_id: parentId || undefined,
      level,
      sort_order: 0,
      is_active: true,
    }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['categories'] }); setName(''); setParentId('') },
  })

  const { mutate: remove } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['categories'] }),
  })

  return (
    <div>
      <Header title="Categories" />
      <div className="p-6">
        <div className="bg-white rounded-xl border border-gray-200 p-5 mb-6">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Add Category</h3>
          <div className="flex gap-3 flex-wrap">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name"
              className="flex-1 min-w-48 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={parentId}
              onChange={(e) => { setParentId(e.target.value); setLevel(e.target.value ? 1 : 0) }}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">No parent (root)</option>
              {categories?.filter(c => c.level === 0).map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <button
              onClick={() => name && add()}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
            >
              <Plus size={16} /> Add
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Name</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Slug</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Level</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Active</th>
                <th className="text-left px-4 py-3 text-gray-600 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {categories?.map((cat) => (
                <tr key={cat.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900" style={{ paddingLeft: `${16 + cat.level * 24}px` }}>
                    {cat.level > 0 ? '└ ' : ''}{cat.name}
                  </td>
                  <td className="px-4 py-3 text-gray-500">{cat.slug}</td>
                  <td className="px-4 py-3 text-gray-500">{cat.level}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${cat.is_active ? 'text-green-600' : 'text-gray-400'}`}>
                      {cat.is_active ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => remove(cat.id)} className="text-red-500 hover:text-red-700">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
