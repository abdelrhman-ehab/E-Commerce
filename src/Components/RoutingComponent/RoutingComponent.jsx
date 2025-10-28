import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Categories from './../Categories/Categories';
import Brands from './../Brands/Brands';
import Products from './../Products/Products';
import Layout from '../Layout/Layout';
import Cart from './../Cart/Cart';
import Error from '../ErrorPage/Error';
import Home from './../Home/Home';
import Register from './../Register/Register';
import Login from './../Login/Login';
import RoutingProtection from '../RoutingProtection/RoutingProtection';
import ProductDetails from '../ProductDetails/ProductDetails';



export default function RoutingComponent() {
    const router = createBrowserRouter([
        {
            path: '', element: <Layout />, children: [
                { index: true, element: <RoutingProtection><Home /></RoutingProtection> },
                { path: 'categories', element: <RoutingProtection><Categories /></RoutingProtection> },
                { path: 'products', element: <RoutingProtection><Products /></RoutingProtection>  },
                { path: 'cart', element: <RoutingProtection><Cart /></RoutingProtection> },
                { path: 'brands', element: <RoutingProtection><Brands /></RoutingProtection> },
                { path: 'productDetails/:id/:category', element: <RoutingProtection><ProductDetails /></RoutingProtection> },
                { path: 'register', element:<Register />},
                { path: 'login', element:<Login />},
                { path: '*', element: <Error />},
            ]
        }
    ])
    return (
        <RouterProvider router={router}></RouterProvider>
    )
}
