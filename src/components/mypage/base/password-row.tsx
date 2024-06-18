'use client'

import { Button } from '@/components/ui/button'

interface PasswordRowProps {
  label: string
  onClick: () => void
}

const PasswordRow = ({ label, onClick }: PasswordRowProps) => {
  return (
    <div className="flex items-center border-b border-slate-300 px-2 md:px-8 py-2">
      <h2 className="text-sm md:text-base font-bold w-24 md:w-40">{label}</h2>
      <div className="flex-1">
        <Button onClick={onClick} variant="ghost" className="-mt-2">
          変更する
        </Button>
      </div>
    </div>
  )
}

export default PasswordRow
