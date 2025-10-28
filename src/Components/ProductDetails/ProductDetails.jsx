import axios from 'axios';
import { React, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom';
import { FaStar } from "react-icons/fa";
import Slider from "react-slick";


export default function ProductDetails() {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
  const params = useParams();
  const { id, category } = params;

  const [product, setProduct] = useState({});
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getData = async () => {
      try {
        let { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
        console.log(data.data);
        setProduct(data.data)
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false)
      }
    }
    getData()

  }, [id])


  useEffect(() => {
    const getRelatedProducts = async () => {
      try {
        let { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
        let related = data?.data?.filter(el => el?.category?.name === category);
        setRelatedProducts(related);
      } catch (e) {
        console.log(e);
      }
    }
    getRelatedProducts();

  }, [category])


  return <>
    {loading ? <div className='mx-h d-flex justify-content-center align-items-center'><div className="loadingSpinner"></div></div> :
    <div className="container-fluid d-flex flex-column gap-4 my-4">
      {/* product info */}
        <div className='productsInfo'>
          <h2 className='fw-bold fs-1 text-primary'>Product Info</h2>
          <div className="mx-auto row g-3 d-flex justify-content-center">
            <div className="col-12 col-sm-7 col-md-5 col-lg-4 pt-5 pm-5 pe-5 ps-4">
              <Slider className=' rounded-4' {...settings}>
                {product?.images?.map((src, index) => (<img src={src} key={index} className='rounded-4 w-100' alt="" />))}
              </Slider>
            </div>
            <div className="p-5 p-sm-0 col-12 col-sm-5 col-md-7 col-lg-8">
              <div className="product-info p-2 d-flex flex-column gap-3">
                <p className='fw-bold text-primary fs-4'>{product?.category?.name}</p>
                <p className='fw-bold'>{product?.brand?.name}</p>
                <p className='fw-bold'>{product?.description}</p>
                <p className='d-flex justify-content-between fw-bold'><span>{product?.price} $</span><span className='d-flex align-items-center gap-2'>{product?.ratingsAverage} <FaStar className='text-warning'></FaStar></span></p>
              </div>
              <div className="otherImgs p-2">
                <div className="row g-4">
                  {product?.images?.map((img, index) => (
                    <div className="col-6 col-sm-4 col-md-3 col-lg-2 py-3" key={index}>
                      <img src={img} className='rounded-4 shadow w-100' alt="" />
                    </div>
                  ))}
                  <div className="p-5 p-sm-0 col-12 d-flex justify-content-center">
                    <button className='btn btn-outline-primary w-100 mt-2'>Add To Cart</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


      {/* related products */}
        <div className="relatedProducts">
          <h2 className='fw-bold fs-1 text-primary'>Related Products</h2>
          <div className="row g-3 d-flex justify-content-center">
            {relatedProducts.map(el => (
              <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2" key={el.id}>
                <Link to={`/productDetails/${el.id}/${el.category.name}`} className='text-decoration-none cursor-auto'>
                  <div className="col-content">
                    <div className="product-img d-flex justify-content-center align-items-center">
                      <img src={el.imageCover} className='w-100 rounded-4 mb-3' alt="" loading='lazy' />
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
    </div>
    }
  </>

}
