import { ReactNode } from 'react'

import { PencilIcon } from '@/components/action-button'

interface ProfileEditRowProps {
  label: string
  value: string
  modalContent?: ReactNode
}

export const ProfileEditRow = ({ label, value, modalContent }: ProfileEditRowProps) => {
  return (
    <div className="flex flex-col md:flex-row">
      <div className="text-sm text-slate-500 md:w-[120px] md:leading-6">{label}</div>
      <div className="flex items-end gap-4 md:flex-1">
        <div className="flex-1 w-full break-words whitespace-pre-wrap">{value}</div>
        <PencilIcon color="black" className="mb-1" modalContent={modalContent} />
      </div>
    </div>
  )
}
