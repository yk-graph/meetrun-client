import { ReactNode } from 'react'

import { DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface FormContainerProps {
  title: string
  description?: string
  footer?: ReactNode
  children: ReactNode
}

export const FormContainer = ({ title, description, footer, children }: FormContainerProps) => {
  return (
    <>
      {/* Form Head */}
      <DialogHeader className="p-2">
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>

      {/* Form Content */}
      <div className="grid gap-4">{children}</div>

      {/* Form Footer */}
      {footer && <DialogFooter className="mt-2 p-2">{footer}</DialogFooter>}
    </>
  )
}
