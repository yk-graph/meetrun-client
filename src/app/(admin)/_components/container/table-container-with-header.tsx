interface TableContainerWithHeaderProps {
  tableHead: React.ReactNode
  children: React.ReactNode
}

export const TableContainerWithHeader = ({ tableHead, children }: TableContainerWithHeaderProps) => {
  return (
    <div className="space-y-4">
      {tableHead}
      <div className="space-y-4 h-[calc(100vh-300px)] overflow-y-scroll">{children}</div>
    </div>
  )
}
