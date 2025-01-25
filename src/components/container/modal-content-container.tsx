'use client'

import { ReactNode } from 'react'

import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'

interface Props {
  title: string
  description?: string
  footerContents?: ReactNode
  children: ReactNode
}

export const ModalContentContainer = ({ title, description, footerContents, children }: Props) => {
  return (
    <DialogContent className="rounded-lg">
      <DialogHeader className="px-4">
        <DialogTitle>{title}</DialogTitle>
        {description && <DialogDescription>{description}</DialogDescription>}
      </DialogHeader>
      <div className="h-fit max-h-80 overflow-y-auto px-4 pb-4 space-y-2">{children}</div>
      {footerContents && <DialogFooter className="px-4">{footerContents}</DialogFooter>}
    </DialogContent>
  )
}
