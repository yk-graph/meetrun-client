interface Props {
  title: string
  subText?: string
}

export const AdminFormHeading = ({ title, subText }: Props) => {
  return (
    <div className="space-y-1">
      <h2 className="text-sm text-black font-bold">{title}</h2>
      <div className="h-[1px] w-full bg-slate-300" />
      {subText && <p className="text-xs text-black">{subText}</p>}
    </div>
  )
}
