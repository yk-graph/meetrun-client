interface ProfileRowProps {
  label: string
  value: string
}

export const ProfileRow = ({ label, value }: ProfileRowProps) => {
  return (
    <div className="flex flex-col md:flex-row">
      <div className="text-sm text-slate-500 md:w-[120px] md:leading-6">{label}</div>
      <div className="flex items-center gap-4 md:flex-1">
        <div className="flex-1 w-full break-words whitespace-pre-wrap">{value}</div>
      </div>
    </div>
  )
}
