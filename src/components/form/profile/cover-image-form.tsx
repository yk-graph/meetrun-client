'use client'

import Image from 'next/image'
import { useState } from 'react'

import { FormContainer } from '@/components/container'
import { CoverImageButton } from './cover-image-button'

interface CoverImageFormProps {
  title: string
  description?: string
  coverImage: string | null
}

const caverImages = [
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

export const CoverImageForm = ({ title, description, coverImage }: CoverImageFormProps) => {
  const [selectedImage, setSelectedImage] = useState(coverImage)

  return (
    <FormContainer title={title} description={description} footer={<CoverImageButton coverImage={selectedImage} />}>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(120px,1fr))] gap-4">
        {caverImages.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden aspect-video rounded-lg"
            onClick={() => setSelectedImage(image)}
          >
            <Image
              src={`/images/cover/${image}`}
              alt="cover"
              fill
              sizes="100%"
              className="object-cover rounded-lg hover:scale-110 transition duration-300 ease-in-out cursor-pointer"
            />
            <div className="absolute top-1.5 right-1.5 border border-white rounded-full h-4 w-4 flex justify-center items-center cursor-pointer">
              {selectedImage === image && <div className="bg-white h-3 w-3 rounded-full" />}
            </div>
          </div>
        ))}
      </div>
    </FormContainer>
  )
}
