/*
  [Tips] shadcn/uiでmulti select ができるようにする方法
  https://zenn.dev/ikenohi/scraps/3cab556ecadff1
  https://craft.mxkaske.dev/post/fancy-multi-select
  参照github issue : https://github.com/mxkaske/mxkaske.dev/blob/main/components/craft/fancy-multi-select.tsx
*/

'use client'

import { Dispatch, SetStateAction, useCallback, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Command as CommandPrimitive } from 'cmdk'

import { Badge } from '@/components/ui/badge'
import { Command, CommandGroup, CommandItem, CommandList } from '@/components/ui/command'

type Item = { id: number; name: string }
interface UserSelectboxProps {
  head: string
  placeholder: string
  items: Item[]
  selected: Item[]
  setSelected: Dispatch<SetStateAction<Item[]>>
}

const UserSelectbox = ({ head, placeholder, items, selected, setSelected }: UserSelectboxProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')

  const handleUnselect = useCallback((item: Item) => {
    setSelected((prev) => prev.filter((i) => i.id !== item.id))
  }, [])

  const handleKeyDown = useCallback((e: React.KeyboardEvent<HTMLDivElement>) => {
    const input = inputRef.current

    if (input) {
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (input.value === '') {
          setSelected((prev) => {
            const newSelected = [...prev]
            newSelected.pop()
            return newSelected
          })
        }
      }
      if (e.key === 'Escape') {
        input.blur()
      }
    }
  }, [])

  const selectables = items.filter((item) => !selected.includes(item))

  return (
    <div className="flex-cal md:flex w-full">
      {/* 見出し */}
      <div className="text-sm font-bold w-24 leading-1 md:leading-10">{head}</div>

      {/* 選択ボックス */}
      <div className="flex flex-col flex-1 gap-y-4">
        <Command onKeyDown={handleKeyDown} className="overflow-visible bg-transparent">
          <div className="group rounded-md border border-input p-2 text-sm">
            <div className="flex flex-wrap gap-1">
              {selected.map((item) => {
                return (
                  <Badge key={item.id} variant={'outline'} className="font-normal text-primary">
                    {item.name}
                    <button
                      className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleUnselect(item)
                        }
                      }}
                      onMouseDown={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                      }}
                      onClick={() => handleUnselect(item)}
                    >
                      <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                    </button>
                  </Badge>
                )
              })}
              <CommandPrimitive.Input
                ref={inputRef}
                value={inputValue}
                onValueChange={setInputValue}
                onBlur={() => setOpen(false)}
                onFocus={() => setOpen(true)}
                placeholder={selected.length === 0 ? placeholder : undefined}
                className="ml-2 flex-1 outline-none"
              />
            </div>
          </div>
          <div className="relative mt-2">
            <CommandList>
              {open && selectables.length > 0 ? (
                <div className="absolute top-0 z-10 w-full rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in">
                  <CommandGroup className="h-full overflow-auto">
                    {selectables.map((item) => {
                      return (
                        <CommandItem
                          key={item.id}
                          onMouseDown={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                          }}
                          onSelect={(value) => {
                            setInputValue('')
                            setSelected((prev) => [...prev, item])
                          }}
                          className={'cursor-pointer'}
                        >
                          {item.name}
                        </CommandItem>
                      )
                    })}
                  </CommandGroup>
                </div>
              ) : null}
            </CommandList>
          </div>
        </Command>
      </div>
    </div>
  )
}

export default UserSelectbox
