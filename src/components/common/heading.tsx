import { cn } from '@/lib/utils'
import React from 'react'

interface Props {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  text: string
  subText?: string
  description?: React.ReactNode
  noMargin?: boolean
}

export const Heading = ({ tag = 'h2', text, subText, description, noMargin = false }: Props) => {
  return (
    <div className={cn('space-y-1 mb-4 sm:mb-8', noMargin && 'mb-0')}>
      {subText && <p className="text-sm text-secondary font-bold">{subText}</p>}
      {tag === 'h1' && <h1 className="text-3xl font-bold">{text}</h1>}
      {tag === 'h2' && <h2 className="text-2xl font-bold">{text}</h2>}
      {tag === 'h3' && <h3 className="text-xl font-bold">{text}</h3>}
      {tag === 'h4' && <h4 className="text-lg font-bold">{text}</h4>}
      {tag === 'h5' && <h5 className="text-base font-bold">{text}</h5>}
      {tag === 'h6' && <h6 className="text-sm font-bold">{text}</h6>}
      {description && <>{description}</>}
    </div>
  )
}
