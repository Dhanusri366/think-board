import React from 'react'
import { AlertTriangle } from 'lucide-react'
const RateLimited = () => {
  return (
      <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
      <AlertTriangle size={20} className="shrink-0" />
      <p className="text-sm font-medium">
        You are rate limited. Please try again later.
      </p>
    </div>
  )
}

export default RateLimited