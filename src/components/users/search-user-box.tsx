'use client'

import { Search } from 'lucide-react'

import { SearchUserTerms } from '@/components/users'
import { useUserSearchModal } from '@/stores'

const SearchUserBox = () => {
  const { onOpen, setContent } = useUserSearchModal()

  const handleOpen = () => {
    onOpen()
    setContent(<SearchUserTerms />)
  }

  return (
    <div className="h-10 w-80 flex items-center gap-x-4 px-4 bg-white rounded-md cursor-pointer" onClick={handleOpen}>
      <p className="flex-1 text-sm line-clamp-1">条件を選択</p>
      <Search className="stroke-slate-500 cursor-pointer z-50" width={20} height={20} />
    </div>
  )
}

export default SearchUserBox
