interface Props {
  title: string
}

export const SmallHeading = ({ title }: Props) => {
  return (
    <>
      <h3 className="text-sm text-stone-500">{title}</h3>
      <div className="h-[1px] w-20 bg-stone-200" />
    </>
  )
}
