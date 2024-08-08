import { ReactNode } from 'react'

import { Tooltip as BaseTooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface TooltipProps {
  children: ReactNode
  message: string
}

export const Tooltip = ({ children, message }: TooltipProps) => {
  return (
    <TooltipProvider>
      <BaseTooltip>
        <TooltipTrigger>{children}</TooltipTrigger>
        <TooltipContent>{message}</TooltipContent>
      </BaseTooltip>
    </TooltipProvider>
  )
}
