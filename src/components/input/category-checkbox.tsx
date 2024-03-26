'use client'

import { Checkbox } from '@/components/ui/checkbox'
import { CATEGORY } from '@/constants'

interface CategoryCheckboxProps {
  postCategories: number[]
  setPostCategories: (postCategories: number[]) => void
}

const CategoryCheckbox = ({ postCategories, setPostCategories }: CategoryCheckboxProps) => {
  const handleChangeCategory = (value: number) => {
    if (postCategories.includes(value)) {
      setPostCategories(postCategories.filter((item) => item !== value))
    } else {
      setPostCategories(postCategories ? [...postCategories, value] : [value])
    }
  }

  return (
    <div className="flex flex-wrap gap-y-2 gap-x-4 w-[320px]">
      {CATEGORY.map((item) => (
        <div key={item.value} className="flex items-center space-x-2">
          <Checkbox
            id={item.label}
            className="h-4 w-4"
            checked={postCategories.includes(item.value)}
            onClick={() => handleChangeCategory(item.value)}
          />
          <label htmlFor={item.label}>{item.label}</label>
        </div>
      ))}
    </div>
  )
}
export default CategoryCheckbox
