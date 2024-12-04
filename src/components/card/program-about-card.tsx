interface Props {
  step: number
  title: string
  description: string
  children?: React.ReactNode
}

export const ProgramAboutCard = ({ step, title, description, children }: Props) => {
  return (
    <div className="h-fit w-full flex border border-slate-300 rounded-lg">
      <div className="w-16 sm:w-24 my-4 px-2 sm:px-4 border-r border-slate-300 flex flex-col justify-center items-center">
        <p className="text-xs sm:text-sm text-slate-500 font-bold">STEP</p>
        <p className="text-2xl sm:text-3xl font-bold">{step}</p>
      </div>
      <div className="flex-1 py-4 px-6 space-y-2">
        <h3 className="font-bold">{title}</h3>
        <p className="text-sm whitespace-pre-wrap">{description}</p>
        {children}
      </div>
    </div>
  )
}
