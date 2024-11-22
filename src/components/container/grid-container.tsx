interface Props {
  minmax: number
  children: React.ReactNode
}

export const GridContainer = ({ minmax, children }: Props) => {
  return <div className={`grid gap-4 grid-cols-[repeat(auto-fill,minmax(${minmax}px,1fr))]`}>{children}</div>
}
