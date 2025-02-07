'use client'

import { useEffect, useRef, useState } from 'react'

import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'

interface Props {
  text: string
  className?: string
}

export const EntryContentButton = ({ text, className }: Props) => {
  // ref
  const buttonRef = useRef(null)
  // state
  const [isOverFV, setIsOverFv] = useState(false)
  // hooks
  const { pageOffsetTop } = useOffsetTop(buttonRef)

  useEffect(() => {
    const handleScroll = () => {
      if (pageOffsetTop > window.innerHeight) {
        setIsOverFv(true)
      } else {
        setIsOverFv(false)
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [pageOffsetTop])

  return (
    <button
      className={cn(
        'flex flex-col sm:flex-row items-center shadow-lg shadow-slate-900/50 rounded-md',
        className && className,
      )}
      ref={buttonRef}
      onClick={() => alert('実装中')}
    >
      <div
        className={cn(
          'flex flex-col justify-center items-center h-8 text-xs font-hPro6 text-white border border-white rounded-t-md sm:rounded-r-none sm:rounded-l-md text-center px-4 sm:px-8 duration-300',
          isOverFV && 'bg-white text-black/90',
        )}
      >
        <p>{text}</p>
      </div>
      <div
        className={cn(
          'flex justify-center items-center h-8 bg-white text-xs font-hPro6 rounded-b-md sm:rounded-b-none sm:rounded-r-md px-4 sm:px-8 duration-300',
          isOverFV && 'bg-stone-900 text-white',
        )}
      >
        エントリーする
      </div>
    </button>
  )
}
