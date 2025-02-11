import { SmallHeading } from '@/components/common'

interface Props {
  title: string
  children: React.ReactNode
}

export const AdminPanelContainer = ({ title, children }: Props) => {
  return (
    <div className="h-fit max-h-80 w-full rounded-md bg-white shadow-md p-4 space-y-4">
      <SmallHeading title={title} />
      <div className="h-auto overflow-y-auto">{children}</div>
    </div>
  )
}
