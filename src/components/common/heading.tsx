import { cn } from '@/lib/utils'
import React from 'react'

interface Props {
  tag: 'h1' | 'h2' | 'h3' | 'h4'
  text: string
  subText?: string
  description?: React.ReactNode
  linkButton?: React.ReactNode
  noMargin?: boolean
}

export const Heading = ({ tag = 'h2', text, subText, description, linkButton, noMargin = false }: Props) => {
  return (
    <div className={cn('space-y-1 mb-4 sm:mb-8', noMargin && 'mb-2 sm:mb-2', tag === 'h1' && 'sm:mb-8', tag === 'h2')}>
      {subText && <p className="text-sm text-secondary font-bold">{subText}</p>}
      {tag === 'h1' && (
        <h1 className="text-2xl font-bold flex justify-between items-center">
          {linkButton ? (
            <>
              <span>{text}</span>
              {linkButton}
            </>
          ) : (
            text
          )}
        </h1>
      )}
      {tag === 'h2' && (
        <h2 className="text-xl font-bold flex justify-between items-center">
          {linkButton ? (
            <>
              <span>{text}</span>
              {linkButton}
            </>
          ) : (
            text
          )}
        </h2>
      )}
      {tag === 'h3' && (
        <h3 className="text-lg font-bold flex justify-between items-center">
          {linkButton ? (
            <>
              <span>{text}</span>
              {linkButton}
            </>
          ) : (
            text
          )}
        </h3>
      )}
      {tag === 'h4' && (
        <h4 className="font-bold flex justify-between items-center">
          {linkButton ? (
            <>
              <span>{text}</span>
              {linkButton}
            </>
          ) : (
            text
          )}
        </h4>
      )}
      {description}
    </div>
  )
}
