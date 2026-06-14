'use client'

import { useQuery } from '@tanstack/react-query'
import { getDashboardStats } from '@/services/dashboard.service'
import StatsCard from '@/components/ui/StatsCard'
import Header from '@/components/layout/Header'
import { Users, Store, Package, ShoppingCart, DollarSign, Clock } from 'lucide-react'

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['dashboard-stats'],
    queryFn: getDashboardStats,
  })

  return (
    <div>
      <Header title="Dashboard" />
      <div className="p-6">
        {isLoading ? (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 animate-pulse rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-5">
            <StatsCard title="Total Customers" value={stats?.total_customers ?? 0} icon={Users} color="bg-blue-500" />
            <StatsCard title="Total Sellers" value={stats?.total_sellers ?? 0} icon={Store} color="bg-purple-500" />
            <StatsCard title="Active Products" value={stats?.total_products ?? 0} icon={Package} color="bg-green-500" />
            <StatsCard title="Total Orders" value={stats?.total_orders ?? 0} icon={ShoppingCart} color="bg-orange-500" />
            <StatsCard
              title="Total Revenue"
              value={`${(stats?.total_revenue ?? 0).toLocaleString()} UZS`}
              icon={DollarSign}
              color="bg-emerald-500"
            />
            <StatsCard
              title="Pending Approvals"
              value={(stats?.pending_sellers ?? 0) + (stats?.pending_products ?? 0)}
              icon={Clock}
              color="bg-yellow-500"
              sub={`${stats?.pending_sellers ?? 0} sellers · ${stats?.pending_products ?? 0} products`}
            />
          </div>
        )}
      </div>
    </div>
  )
}
