import { ReactNode } from 'react'

import { DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface FormContainerProps {
  title: string
  description?: string
  children: ReactNode
}

export const FormContainer = ({ title, description, children }: FormContainerProps) => {
  return (
    <>
      {/* Form Head */}
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>

      {/* Form Content */}
      <div className="grid gap-4 py-4">{children}</div>
    </>
  )
}
