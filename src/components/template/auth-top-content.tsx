interface Props {
  title: string
  description: string
}

export const AuthTopContent = ({ title, description }: Props) => {
  return (
    <div className="h-80 bg-slate-300 flex justify-center items-center flex-col gap-y-2">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="text-center whitespace-pre-wrap">{description}</p>
    </div>
  )
}
