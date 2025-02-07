'use client'

import { useEffect, useRef, useState } from 'react'

import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'
import { useContentSearchModal } from '@/stores'

interface Props {
  className?: string
}

export const TopSearchContentButton = ({ className }: Props) => {
  // ref
  const buttonRef = useRef(null)
  // state
  const [isOverFV, setIsOverFv] = useState(false)
  // hooks
  const { onOpen } = useContentSearchModal()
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
    <div
      className={cn(
        'flex flex-col sm:flex-row items-center shadow-lg shadow-slate-900/50 rounded-md',
        className && className,
      )}
      ref={buttonRef}
    >
      <div
        className={cn(
          'flex flex-col justify-center items-center h-10 text-xs font-hPro6 text-white border border-white rounded-t-md sm:rounded-r-none sm:rounded-l-md text-center px-4 sm:px-8 duration-300',
          isOverFV && 'bg-white text-black/90',
        )}
      >
        <p>全世界1万ヶ所にて1,000プログラム提供中</p>
        <p>参加メンバー1,000名突破！</p>
      </div>
      <button
        onClick={onOpen}
        className={cn(
          'flex justify-center items-center w-full sm:w-32 h-10 bg-white text-sm font-hPro6 py-2 sm:py-4 rounded-b-md sm:rounded-b-none sm:rounded-r-md duration-300',
          isOverFV && 'bg-stone-900 text-white',
        )}
      >
        参加する
      </button>
    </div>
  )
}
