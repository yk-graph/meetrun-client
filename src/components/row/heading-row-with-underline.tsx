interface Props {
  title: string
  content: string
}

export const HeadingRowWithUnderline = ({ title, content }: Props) => {
  return (
    <div className="flex flex-col sm:flex-row gap-y-2 sm:gap-x-4 sm:items-center pb-2 px-2 border-b border-slate-300">
      <h3 className="text-sm text-slate-500 font-bold w-full sm:w-32">{title}</h3>
      <p className="text-sm whitespace-pre-wrap">{content}</p>
    </div>
  )
}
