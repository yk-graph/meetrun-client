'use client'

import { useMemo } from 'react'
import { Search } from 'lucide-react'

import { SearchPostTerms } from '@/components/common'
import { City, Prefecture } from '@/enums'
import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'
import { usePostSearchModal } from '@/stores'

interface SearchFormProps {
  isScroll?: boolean
}

const SearchForm = ({ isScroll = false }: SearchFormProps) => {
  const { onOpen, setContent, date, selectedPrefecture, selectedCity } = usePostSearchModal()
  const { exchangeJaDate } = useDateTime()

  const handleOpen = () => {
    onOpen()
    setContent(<SearchPostTerms />)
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
        'h-10 w-80 flex items-center gap-x-4 px-4 bg-white rounded-md',
        isScroll && 'border border-slate-300 w-auto min-w-40 md:w-80'
      )}
    >
      <p className="flex-1 text-sm line-clamp-1">{displaySearchTerm}</p>
      <Search className="stroke-slate-500" width={20} height={20} onClick={handleOpen} />
    </div>
  )
}

export default SearchForm
