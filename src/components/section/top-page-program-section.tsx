'use client'

import Image from 'next/image'

import Slider from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'

import { Avatar } from '@/components/image'
import { Badge } from '@/components/ui/badge'
import { PROGRAM_CATEGORY } from '@/constants'
import { GetProgramsResult } from '@/types'

const settings = {
  className: 'center',
  centerMode: true,
  infinite: true,
  slidesToShow: 3,
  speed: 500,
  centerPadding: '80px',
  focusOnSelect: true,
  slidesToScroll: 1,
  dots: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1280,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        initialSlide: 3,
      },
    },
    {
      breakpoint: 960,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        initialSlide: 2,
        centerPadding: '40px',
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
        initialSlide: 1,
        centerPadding: '24px',
      },
    },
  ],
}

interface Props {
  programs: GetProgramsResult[]
}

export const TopPageProgramSection = ({ programs }: Props) => {
  return (
    <div className="py-8 px-0 sm:px-8">
      <Slider {...settings}>
        {programs.map((program) => (
          <div key={program.id} className="px-2 sm:px-4">
            <div className="relative h-[600px] rounded-lg shadow-lg overflow-hidden">
              <Image
                src={program.imageUrl}
                alt={program.title}
                fill
                sizes="100%"
                priority
                className="absolute inset-0 object-cover"
              />
              <div className="absolute inset-0 bg-black/25" />
              <div className="absolute z-10 right-2 top-2 flex justify-end flex-wrap gap-2">
                <Badge variant={'white'}>{PROGRAM_CATEGORY[program.category]}</Badge>
              </div>
              <div className="absolute z-10 top-32 h-fit w-full m-auto px-4 flex flex-col gap-y-4">
                <h3 className="text-white text-lg font-bold whitespace-pre-wrap">{program.title}</h3>
                <p className="text-sm text-white whitespace-pre-wrap">{program.description}</p>
              </div>
              <div className="absolute w-full bottom-4 flex flex-col gap-y-1 px-4">
                <div className="flex items-center gap-x-4">
                  <Avatar
                    src={program.creator.avatarUrl || '/image/common/default-user.png'}
                    alt={program.creator.name!}
                    size="lg"
                  />
                  <div className="text-sm text-white">
                    <p>プログラム提供者</p>
                    <p className="font-bold">{program.creator.name!}</p>
                  </div>
                </div>
                <p className="text-sm text-white whitespace-pre-wrap line-clamp-4">{program.message}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
