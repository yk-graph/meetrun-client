'use client'

import Image from 'next/image'

import Slider from 'react-slick'
import 'slick-carousel/slick/slick-theme.css'
import 'slick-carousel/slick/slick.css'

import { Avatar, SmallHeading } from '@/components/common'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { PROGRAM_CATEGORY } from '@/constants'
import { ProgramIndexResponse } from '@/types'
import Link from 'next/link'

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
  programs: ProgramIndexResponse[]
}

export const ProgramSlider = ({ programs }: Props) => {
  return (
    <div className="pb-8 px-0">
      <Slider {...settings}>
        {programs.map((program) => (
          <div key={program.id} className="px-2 sm:px-4">
            <div className="relative h-[480px] rounded-lg overflow-hidden">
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
              <div className="absolute z-10 top-32 h-fit w-full m-auto px-4 flex flex-col gap-y-1">
                <h3 className="text-white text-lg whitespace-pre-wrap">{program.title}</h3>
                <div className="h-[1px] w-20 bg-white" />
                <p className="text-sm text-white">{program.fee}</p>
              </div>
              <div className="absolute w-full bottom-4 flex flex-col gap-y-4 px-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-x-4">
                    <Avatar src={program.creator.avatarUrl} alt={program.creator.name} size="lg" />
                    <div className="text-sm text-white">
                      <SmallHeading title="プログラム提供者" subTitle={program.creator.name} color="white" />
                    </div>
                  </div>
                  <p className="text-sm text-white whitespace-pre-wrap line-clamp-4">{program.message}</p>
                </div>
                <div className="flex justify-center">
                  <Button size={'sm'} variant={'transparent'}>
                    <Link href={`/programs/${program.id}`} prefetch>
                      more
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}
