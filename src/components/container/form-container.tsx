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
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>

      {/* Form Content */}
      <div className="grid gap-4 py-4">{children}</div>

      {/* Form Footer */}
      {footer && <DialogFooter className="mt-4">{footer}</DialogFooter>}
    </>
  )
}
