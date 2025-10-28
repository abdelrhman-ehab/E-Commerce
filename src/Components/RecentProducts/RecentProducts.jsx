import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import { FaStar } from "react-icons/fa";
import { Link, NavLink, useNavigate } from 'react-router-dom';
export default function RecentProducts(props) {
  const navigate = useNavigate()
  const {products} = props;
  



  return <>
    <div className='container-fluid my-4'>
      <h2 className='fs-1 fw-bold text-primary mb-4'>Recent Products</h2>
      <div className="row g-3">
        {products.map(el => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2" key={el.id}>
            <Link to={`productDetails/${el.id}/${el.category.name}`} className='text-decoration-none cursor-auto'>
              <div className="col-content">
                <div className="product-img d-flex justify-content-center align-items-center">
                  <img src={el.imageCover} className='w-100 mb-3 rounded-4' alt="" loading='lazy' />
                </div>
                <div className="product-info d-flex flex-column gap-2">
                  <p className='text-primary fw-bold'>{el.category.name}</p>
                  <p>{el.brand.name}</p>
                  <p className='d-flex justify-content-between'>{el.price} <span className='d-flex align-items-center gap-2'>{el.ratingsAverage}<FaStar className='text-warning' /></span></p>
                  <button onClick={(e) => { console.log('gg'); e.preventDefault(); e.stopPropagation(); }} className='btn btn-outline-primary m-auto mt-2' style={{ width: '35%', minWidth: '120px', maxWidth: '70px' }}>Add To Cart</button>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  </>

}