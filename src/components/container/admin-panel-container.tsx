import { SmallHeading } from '@/components/common'
import { cn } from '@/lib/utils'

interface Props {
  title: string
  className?: string
  children: React.ReactNode
}

export const AdminPanelContainer = ({ title, className, children }: Props) => {
  return (
    <div className={cn('h-fit w-full max-h-64 flex flex-col gap-y-4 rounded-md bg-white shadow-md p-4', className)}>
      <SmallHeading title={title} />
      <div className="flex-1 h-auto overflow-y-auto">{children}</div>
    </div>
  )
}
