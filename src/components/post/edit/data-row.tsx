'use client'

import { ReactNode } from 'react'

interface DataRowProps {
  label: string
  children: ReactNode
}

const DataRow = ({ label, children }: DataRowProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center px-4 md:px-8 py-4">
      <label className="font-bold text-slate-500 md:w-40 mb-1 md:mb-0 text-sm md:text-base	">{label}</label>
      <div className="flex-1">{children}</div>
    </div>
  )
}

export default DataRow
