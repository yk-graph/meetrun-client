'use client'

import { MouseEventHandler, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'

import { SearchPostTerms } from '@/components/post'
import { City, Prefecture } from '@/enums'
import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'
import { usePostSearchModal } from '@/stores'

interface SearchPostBoxProps {
  isScroll?: boolean
}

const SearchPostBox = ({ isScroll = false }: SearchPostBoxProps) => {
  const router = useRouter()
  const {
    onOpen,
    setContent,
    date,
    setDate,
    selectedPrefecture,
    setPrefecture,
    selectedCity,
    setCity,
    setPrefectureKey,
    setCityKey,
  } = usePostSearchModal()
  const { exchangeJaDate } = useDateTime()

  const handleOpen = () => {
    onOpen()
    setContent(<SearchPostTerms />)
  }

  const handleCancel: MouseEventHandler<SVGSVGElement> = (event) => {
    event.stopPropagation()

    setDate(undefined)
    setPrefecture(undefined)
    setCity(undefined)
    setPrefectureKey(+new Date())
    setCityKey(+new Date())
    router.push('/')
  }

  const displaySearchTerm = useMemo(() => {
    const selectedDate = date ? exchangeJaDate({ date, hour: false, minute: false }) : ''
    const prefecture = selectedPrefecture ? Prefecture[selectedPrefecture as keyof typeof Prefecture] : ''
    const city = selectedCity ? City[selectedCity as keyof typeof City] : ''

    if (!selectedDate && !selectedPrefecture && !selectedCity) return '条件を選択'

    return `${selectedDate} ${prefecture} ${city}`
  }, [date, selectedPrefecture, selectedCity])

  return (
    <div
      className={cn(
        'h-10 w-80 flex items-center gap-x-4 px-4 bg-white rounded-md cursor-pointer',
        isScroll && 'border border-slate-300 w-auto min-w-40 md:w-80'
      )}
      onClick={handleOpen}
    >
      <p className="flex-1 text-sm line-clamp-1">{displaySearchTerm}</p>
      {date || selectedPrefecture || selectedCity ? (
        <X className="stroke-slate-500 cursor-pointer z-50" width={16} height={16} onClick={handleCancel} />
      ) : (
        <Search className="stroke-slate-500 cursor-pointer z-50" width={20} height={20} />
      )}
    </div>
  )
}

export default SearchPostBox
