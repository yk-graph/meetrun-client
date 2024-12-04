import React from 'react'

export const LoadingDot = () => {
  return (
    <div className="flex justify-center my-20 space-x-3">
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full"></div>
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full animation-delay-200"></div>
      <div className="animate-ping h-2 w-2 bg-slate-700 rounded-full animation-delay-400"></div>
    </div>
  )
}
