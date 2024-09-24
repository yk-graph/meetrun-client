interface TableContainerProps {
  children: React.ReactNode
}

export const TableContainer = ({ children }: TableContainerProps) => {
  return <div className="space-y-4 h-fit max-h-full overflow-y-scroll">{children}</div>
}
