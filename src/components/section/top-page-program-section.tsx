'use client'

import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export const TopPageProgramSection = () => {
  const settings = {
    className: 'center',
    centerMode: true,
    infinite: true,
    slidesToShow: 3,
    speed: 500,
    focusOnSelect: true,
    slidesToScroll: 1,
    dots: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
        },
      },
      {
        breakpoint: 960,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  }

  return (
    <div className="p-8">
      <Slider {...settings}>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
        <div className="p-4">
          <div className="bg-slate-500 h-[calc(80vh-120px)]">
            <h3>1</h3>
          </div>
        </div>
      </Slider>
    </div>
  )
}
