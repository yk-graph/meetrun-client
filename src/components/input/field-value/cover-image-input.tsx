'use client'

import Image from 'next/image'
import { FieldValues, Path, PathValue, useFormContext } from 'react-hook-form'

import { GridContainer } from '@/components/container'
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'

const coverImages = [
  'image-0.jpg',
  'image-1.jpg',
  'image-2.jpg',
  'image-3.jpg',
  'image-4.jpg',
  'image-5.jpg',
  'image-6.jpg',
  'image-7.jpg',
  'image-8.jpg',
  'image-9.jpg',
  'image-10.jpg',
  'image-11.jpg',
]

interface Props<T extends FieldValues> {
  name: Path<T>
  label: string
  description?: string
}

export const CoverImageInput = <T extends FieldValues>({ name, label, description }: Props<T>) => {
  const { control, getValues, setValue } = useFormContext<T>()

  return (
    <FormField
      control={control}
      name={name}
      render={() => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          {description && <FormDescription>{description}</FormDescription>}
          <FormControl>
            <GridContainer minmax={120} gap={4}>
              {coverImages.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden aspect-video rounded-md"
                  onClick={() => setValue(name, image as PathValue<T, Path<T>>)}
                >
                  <Image
                    src={`/image/cover/${image}`}
                    alt="cover"
                    fill
                    sizes="100%"
                    className="object-cover rounded-md hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
                  />
                  <div className="absolute top-1.5 right-1.5 border border-white rounded-full h-4 w-4 flex justify-center items-center cursor-pointer">
                    {getValues(name) === image && <div className="bg-white h-3 w-3 rounded-full" />}
                  </div>
                </div>
              ))}
            </GridContainer>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
