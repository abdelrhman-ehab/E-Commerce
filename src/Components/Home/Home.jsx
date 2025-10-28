import React, { useEffect, useState } from "react";
import RecentProducts from "../RecentProducts/RecentProducts";
import CategorySlider from "../CategorySlider/CategorySlider";
import MainSlider from "../MainSlider/MainSlider";
import axios from "axios";

export default function Home() {
  // get products
  const [products, setProducts] = useState([])
  const [productsLoaded, setProductsLoaded] = useState(false)
  const getProducts = async () => {
    try {
      let { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/products');
      setProducts(data?.data)
    } catch (e) {
      console.log(e);

    } finally {
      setProductsLoaded(true)
    }
  }

  useEffect(() => {
    getProducts();
  }, [])


  // get categories
  const [categories, setCategories] = useState([])
  const [categoriesLoaded, setCategoriesLoaded] = useState(false)

  const getCategories = async () => {
    try {

      const { data } = await axios.get('https://ecommerce.routemisr.com/api/v1/categories');
      setCategories(data?.data);
    } catch (e) {
      console.log(e);
    } finally {
      setCategoriesLoaded(true)
    }
  }

  useEffect(() => {
    getCategories();
  }, [])









  return <>
    {categoriesLoaded && productsLoaded ?
      <>
        <MainSlider />
        <CategorySlider categoriesLoaded={categoriesLoaded} categories={categories} />
        <RecentProducts productsLoaded={productsLoaded} products={products} />
      </> :
      <div className="mx-h d-flex justify-content-center align-items-center"><div className="loadingSpinner"></div></div> 
}
  </>
}
