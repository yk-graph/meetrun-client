'use client'

import { User } from '@prisma/client'

import { Button } from '@/components/ui/button'
import { Pencil } from 'lucide-react'

interface UserDataSectionProps {
  label: string
  value: string
  onClick: () => void
}

const UserDataSection = ({ label, value, onClick }: UserDataSectionProps) => {
  return (
    <div className="flex items-start border-b border-slate-300 px-8 py-2">
      <h2 className="text-xl font-bold w-40">{label}</h2>
      <div className="flex-1">
        <p className="text-xl">{value}</p>
      </div>
      <div className="w-fit">
        <Button onClick={onClick} variant="ghost" className="-mt-2">
          <Pencil height={20} width={20} className="stroke-slate-500" />
        </Button>
      </div>
    </div>
  )
}

export default UserDataSection
