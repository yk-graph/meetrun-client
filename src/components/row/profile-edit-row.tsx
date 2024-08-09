import { ReactNode } from 'react'

import { PencilIcon } from '@/components/action-button'

interface ProfileEditRowProps {
  label: string
  value: string
  modalContent?: ReactNode
}

export const ProfileEditRow = ({ label, value, modalContent }: ProfileEditRowProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center">
      <div className="text-sm text-slate-500 md:w-[120px]">{label}</div>
      <div className="flex items-center gap-4 md:flex-1">
        <div className="flex-1 w-full break-words whitespace-pre-wrap">{value}</div>
        <PencilIcon color="black" modalContent={modalContent} />
      </div>
    </div>
  )
}
