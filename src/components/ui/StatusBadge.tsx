interface StatusBadgeProps {
  status: string
}

const colorMap: Record<string, string> = {
  active:    'bg-green-100 text-green-700',
  approved:  'bg-green-100 text-green-700',
  delivered: 'bg-green-100 text-green-700',
  pending:   'bg-yellow-100 text-yellow-700',
  draft:     'bg-gray-100 text-gray-600',
  inactive:  'bg-gray-100 text-gray-600',
  cancelled: 'bg-red-100 text-red-700',
  rejected:  'bg-red-100 text-red-700',
  blocked:   'bg-red-100 text-red-700',
  banned:    'bg-red-100 text-red-700',
  shipped:   'bg-blue-100 text-blue-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing:'bg-blue-100 text-blue-700',
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const cls = colorMap[status] ?? 'bg-gray-100 text-gray-600'
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${cls}`}>
      {status}
    </span>
  )
}
