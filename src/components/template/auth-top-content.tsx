interface Props {
  title: string
  description: string
  bottomContents?: React.ReactNode
}

export const AuthTopContent = ({ title, description, bottomContents }: Props) => {
  return (
    <div className="relative h-80 bg-slate-300 flex justify-center items-center flex-col gap-y-2">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-center whitespace-pre-wrap">{description}</p>
      {bottomContents && <div className="absolute inset-x-0 m-auto w-fit bottom-4">{bottomContents}</div>}
    </div>
  )
}
