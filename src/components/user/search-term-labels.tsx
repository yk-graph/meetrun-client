'use client'

import { useLayoutEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { X } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Age, City, Gender, Job, Prefecture } from '@/enums'

type Item = { id: number; type: string; name: string }

const SearchTermLabels = () => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const [items, setItems] = useState<Item[]>([])

  useLayoutEffect(() => {
    const genderItems = searchParams
      .getAll('gender')
      .map((item) => ({ id: Number(item), type: 'gender', name: Gender[Number(item)] }))
    const ageItems = searchParams
      .getAll('age')
      .map((item) => ({ id: Number(item), type: 'age', name: Age[Number(item)] }))
    const jobItems = searchParams
      .getAll('job')
      .map((item) => ({ id: Number(item), type: 'job', name: Job[Number(item)] }))
    const prefectureItems = searchParams.getAll('prefecture').map((item) => ({
      id: Number(item),
      type: 'prefecture',
      name: Prefecture[Number(item)],
    }))
    const cityItems = searchParams
      .getAll('city')
      .map((item) => ({ id: Number(item), type: 'city', name: City[Number(item)] }))

    !!genderItems.length && compileItems(genderItems)
    !!ageItems.length && compileItems(ageItems)
    !!jobItems.length && compileItems(jobItems)
    !!prefectureItems.length && compileItems(prefectureItems)
    !!cityItems.length && compileItems(cityItems)

    const keyword = searchParams.get('keyword')
    if (keyword) {
      setItems((prev) => [...prev, { id: 0, type: 'keyword', name: keyword }])
    }

    return () => setItems([])
  }, [searchParams])

  const compileItems = (items: Item[]) => {
    setItems((prev) => [...prev, ...items])
  }

  const handleDeleteTerms = (item: Item) => {
    const _items = items.filter((prevItem) => prevItem.id !== item.id || prevItem.type !== item.type)
    setItems(_items)

    const queryParams = new URLSearchParams()

    _items.forEach((item) => {
      if (item.type === 'gender') {
        queryParams.append('gender', item.id.toString())
      }
      if (item.type === 'age') {
        queryParams.append('age', item.id.toString())
      }
      if (item.type === 'job') {
        queryParams.append('job', item.id.toString())
      }
      if (item.type === 'prefecture') {
        queryParams.append('prefecture', item.id.toString())
      }
      if (item.type === 'city') {
        queryParams.append('city', item.id.toString())
      }
      if (item.type === 'keyword') {
        queryParams.append('keyword', item.name)
      }
    })

    const queryString = queryParams.toString()
    router.push(`/users?${queryString}`, { scroll: false })
  }

  return (
    <div className="flex flex-wrap gap-x-2">
      {items.map((item) => (
        <Badge key={`${item.type}-${item.id}`} variant={'outline'}>
          {item.type === 'keyword' ? `キーワード : ${item.name}` : item.name}
          <X onClick={() => handleDeleteTerms(item)} className="ml-1 h-3 w-3 stroke-slate-500 cursor-pointer" />
        </Badge>
      ))}
    </div>
  )
}

export default SearchTermLabels
