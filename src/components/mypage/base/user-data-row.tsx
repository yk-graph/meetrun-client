'use client'

import { Pencil } from 'lucide-react'

import { Button } from '@/components/ui/button'

interface UserDataRowProps {
  label: string
  value: string
  onClick: () => void
}

const UserDataRow = ({ label, value, onClick }: UserDataRowProps) => {
  return (
    <div className="flex items-center border-b border-slate-300 px-2 md:px-8 py-2">
      <h2 className="text-sm md:text-base font-bold w-24 md:w-40">{label}</h2>
      <div className="flex-1">
        <p className="whitespace-pre-line">{value}</p>
      </div>
      <div className="w-fit">
        <Button onClick={onClick} variant="ghost" className="-mt-2">
          <Pencil height={16} width={16} className="stroke-slate-500" />
        </Button>
      </div>
    </div>
  )
}

export default UserDataRow
