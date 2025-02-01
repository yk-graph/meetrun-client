interface Props {
  title: string
  subText?: string
}

export const AdminH2Heading = ({ title, subText }: Props) => {
  return (
    <div className="space-y-1">
      <h2 className="text-sm">{title}</h2>
      <div className="h-[1px] w-full bg-stone-200" />
      {subText && <p className="text-xs">{subText}</p>}
    </div>
  )
}
