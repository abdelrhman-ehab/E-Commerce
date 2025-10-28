import React, { useEffect, useState } from 'react'
import Slider from "react-slick";
import main1 from '../../assets/main1.jpg';
import main2 from '../../assets/main2.jpg';
import second1 from '../../assets/se1.jpg';
import second2 from '../../assets/se2.jpg';

export default function MainSlider() {



  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    arrows: false
  };

  return <>
    <div className='container-fluid my-4'>
      <div className="row g-0">
        <div className="col-12 col-md-8">
          <Slider {...settings}>
            <img className='w-100 object-fit-cover h-500' src={main1} alt="" />
            <img className='w-100 object-fit-cover h-500' src={main2} alt="" />
          </Slider>
        </div>
        <div className="col-12 col-md-4">
          <div className="row g-0">
            <div className="col-6 col-md-12">
              <img style={{ height: "250px" }} className='w-100 object-fit-cover' src={second1} alt="" />
            </div>
            <div className="col-6 col-md-12">
              <img style={{ height: "250px" }} className='w-100 object-fit-cover' src={second2} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </>

}
