interface Props {
  title: string
  subText?: string
  subContents?: React.ReactNode
}

export const AdminH2Heading = ({ title, subText, subContents }: Props) => {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <h2 className="text-sm">{title}</h2>
        {subContents && subContents}
      </div>
      <div className="h-[1px] w-full bg-stone-200" />
      {subText && <p className="text-xs">{subText}</p>}
    </div>
  )
}
