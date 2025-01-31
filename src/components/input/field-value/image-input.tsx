'use client'

import { FieldValues, Path, PathValue, useFormContext } from 'react-hook-form'
import toast from 'react-hot-toast'

import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'

interface Props<T extends FieldValues> {
  name: Path<T>
  label?: string
  description?: string
}

export const ImageInput = <T extends FieldValues>({ name, label, description }: Props<T>) => {
  const { control, setValue, trigger } = useFormContext<T>()

  const handleChangeImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return

    const file = e.target.files[0] // Fileオブジェクトを取得
    const isFileSizeValid = file.size <= 5 * 1024 * 1024 // 5MB
    const isFileTypeValid = ['image/jpeg', 'image/png'].includes(file.type)

    // バリデーションエラーがある場合は処理を中断
    if (!isFileSizeValid || !isFileTypeValid) {
      toast.error('画像サイズを5MB以内 形式をjpegまたはpngにしてください')
      return
    }

    setValue(name, file as PathValue<T, Path<T>>)

    // Tips: react-hook-formで入力された値のバリデーションを手動で実行する方法 | trigger関数は Promise を返すので await をつけて非同期処理として扱うこともできる
    trigger(name)
  }

  return (
    <FormField
      control={control}
      name={name}
      render={({ field: { onChange, value, ...field } }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <Input type="file" accept="image/png, image/jpeg" onChange={handleChangeImageFile} {...field} />
          </FormControl>
          {description && <FormDescription>{description}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
