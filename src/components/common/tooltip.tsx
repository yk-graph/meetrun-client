'use client'

import { MessageCircleWarning } from 'lucide-react'

import { Tooltip as TooltipUI, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface TooltipProps {
  message: string
}

const Tooltip = ({ message }: TooltipProps) => {
  return (
    <TooltipProvider delayDuration={300}>
      <TooltipUI>
        <TooltipTrigger asChild>
          <MessageCircleWarning height={20} width={20} className="stroke-white cursor-pointer hover:opacity-80 ml-8" />
        </TooltipTrigger>
        <TooltipContent>
          <p>{message}</p>
        </TooltipContent>
      </TooltipUI>
    </TooltipProvider>
  )
}

export default Tooltip
