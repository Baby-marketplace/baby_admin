'use client'

import { getUser } from '@/lib/auth'
import { useEffect, useState } from 'react'
import { User } from '@/types'

interface HeaderProps {
  title: string
}

export default function Header({ title }: HeaderProps) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    setUser(getUser())
  }, [])

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      {user && (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-medium">
            {user.first_name[0]}
          </div>
          <span className="text-sm text-gray-700">{user.first_name} {user.last_name}</span>
          <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">{user.role}</span>
        </div>
      )}
    </header>
  )
}
