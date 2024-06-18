'use client'

import { MessageCircleWarning } from 'lucide-react'

import { Tooltip as TooltipUI, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

interface TooltipProps {
  message: string
  className?: string
}

const Tooltip = ({ message, className }: TooltipProps) => {
  return (
    <div className={cn(className && className)}>
      <TooltipProvider delayDuration={300}>
        <TooltipUI>
          <TooltipTrigger asChild>
            <MessageCircleWarning
              height={20}
              width={20}
              className="stroke-white cursor-pointer hover:opacity-80 ml-8"
            />
          </TooltipTrigger>
          <TooltipContent>
            <p>{message}</p>
          </TooltipContent>
        </TooltipUI>
      </TooltipProvider>
    </div>
  )
}

export default Tooltip
