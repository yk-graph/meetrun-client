'use client'

import { Button } from '@/components/ui/button'

interface PasswordRowProps {
  label: string
  onClick: () => void
}

const PasswordRow = ({ label, onClick }: PasswordRowProps) => {
  return (
    <div className="flex items-start border-b border-slate-300 px-8 py-2">
      <h2 className="text-xl font-bold w-40">{label}</h2>
      <div className="flex-1">
        <Button onClick={onClick} variant="outline" className="-mt-2">
          変更する
        </Button>
      </div>
    </div>
  )
}

export default PasswordRow
