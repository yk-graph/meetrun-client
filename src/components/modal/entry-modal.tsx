import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface Props {
  title: string
  description?: string
  children: React.ReactNode
  footerContent: React.ReactNode
}

export const EntryModal = ({ title, description, children, footerContent }: Props) => {
  return (
    <DialogContent className="rounded-lg">
      <DialogHeader className="px-4">
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <div className="max-h-80 overflow-y-scroll px-4">{children}</div>
      <DialogFooter className="px-4">{footerContent}</DialogFooter>
    </DialogContent>
  )
}
