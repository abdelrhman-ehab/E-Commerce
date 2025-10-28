import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Slider from "react-slick";

export default function CategorySlider(props) {
const settings = {
  infinite: true,
  slidesToShow: 5,       // default for large screens
  slidesToScroll: 1,
  autoplay: true,
  speed: 8000,           // animation duration
  autoplaySpeed: 0,      // continuous (no pause)
  cssEase: "linear",
  arrows: false,
  pauseOnHover: false,
  pauseOnFocus: false,
  swipeToSlide: true,
  responsive: [
    {
      breakpoint: 2000,   // <2000px
      settings: { slidesToShow: 5}
    },
    {
      breakpoint: 1200,   // <1200px
      settings: { slidesToShow: 4}
    },
    {
      breakpoint: 992,    // <992px (tablet)
      settings: { slidesToShow: 3 }
    },
    {
      breakpoint: 768,    // <768px (small tablet / large phone)
      settings: { slidesToShow: 2 }
    },
    {
      breakpoint: 480,    // <480px (mobile)
      settings: { slidesToShow: 1 }
    }
  ]
};

  const { categories } = props;


  return <>
    <div className='container-fluid my-4'>
      <h2 className='fs-1 fw-bold text-primary mb-4'>Shop Popular Categories</h2>
      <div>
        <Slider {...settings}>
          {categories.map(cat => (
            <div key={cat._id} className='pe-2 ps-2'>
              <img src={cat.image} alt={cat.name} className='category-img rounded-bottom-3' />
              <p className='text-primary fw-bold'>{cat.name}</p>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  </>

}
