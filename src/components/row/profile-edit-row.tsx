import { PencilIcon } from '@/components/action-button'

interface ProfileEditRowProps {
  label: string
  value: string
}

export const ProfileEditRow = ({ label, value }: ProfileEditRowProps) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center">
      <div className="text-sm text-slate-500 md:w-[120px]">{label}</div>
      <div className="flex items-center gap-4 md:flex-1">
        <div className="text-bold flex-1 w-full break-words">{value}</div>
        <PencilIcon size="sm" color="black" />
      </div>
    </div>
  )
}
