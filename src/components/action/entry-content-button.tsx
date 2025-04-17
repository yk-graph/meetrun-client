'use client'

import { useEffect, useRef, useState } from 'react'

import { useOffsetTop } from '@/hooks'
import { cn } from '@/lib/utils'
import { useEntryContentModal, useLoginModal } from '@/stores'
import { ContentResponse } from '@/types'

interface Props {
  text: string
  userId?: string // userIdがある場合はログインしていると判定する
  content: ContentResponse
  className?: string
}

export const EntryContentButton = ({ text, userId, content, className }: Props) => {
  // ref
  const buttonRef = useRef(null)
  // state
  const [isOverFV, setIsOverFv] = useState(false)
  // hooks
  const { pageOffsetTop } = useOffsetTop(buttonRef)
  const entryModal = useEntryContentModal()
  const loginModal = useLoginModal()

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

  const handleOpenEntryModal = () => {
    if (!userId) {
      alert('エントリーにはログインが必要です')
      loginModal.onOpen()
    } else {
      entryModal.onOpen()
      entryModal.setUserId(userId)
      entryModal.setContent(content)
    }
  }

  return (
    <button
      className={cn(
        'flex flex-col sm:flex-row items-center shadow-lg shadow-slate-900/50 rounded-md',
        className && className,
      )}
      ref={buttonRef}
      onClick={handleOpenEntryModal}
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
          'flex justify-center items-center w-full h-8 bg-white text-xs font-hPro6 rounded-b-md sm:rounded-b-none sm:rounded-r-md px-4 sm:px-8 duration-300',
          isOverFV && 'bg-stone-900 text-white',
        )}
      >
        エントリーする
      </div>
    </button>
  )
}
