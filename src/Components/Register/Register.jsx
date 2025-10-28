import React, { useContext, useEffect, useState } from 'react'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate, NavLink, Link } from 'react-router-dom';
import * as Yup from 'yup';
import { UserContext } from '../../Contexts/UserContext/UserContext';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';


export default function Register() {
  const { setUserLogin } = useContext(UserContext);
  const [responseError, setResponseError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (props) => {
    setLoading(true);
    axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, props)
      .then((responseData) => {
        if (responseData.data.message === 'success') {
          console.log(responseData);
          setUserLogin(responseData.data.token);
          localStorage.setItem('Token', responseData.data.token);
          navigate('/');
        }
      }).catch((responseData) => {
        setResponseError(responseData.response?.data?.message);
      }).finally(() => {
        setLoading(false);
      })
  }
  let validatioSchiema = Yup.object().shape({
    name: Yup.string().min(3, 'name must be at least 3 char').max(25, 'name must be at max 25 char').required('name is required'),
    email: Yup.string().email('email is invalid').required('email is required'),
    password: Yup.string().min(8, 'password must be at least 8 chars').matches(/^(?=.*[A-Z])(?=.*[0-9])[A-Za-z0-9]{8,}$/
      , 'password must have an upper case').required('password  is required'),
    rePassword: Yup.string().oneOf([Yup.ref('password')], 'confirm password must match password').required('confirm password is required'),
    phone: Yup.string().matches(/^01[0125][0-9]{8}$/, 'phone must be an egyptian phone').required('phone is required'),
  })

  const formik = useFormik({
    initialValues: {
      'name': '',
      'email': '',
      'password': '',
      'rePassword': '',
      'phone': ''
    },
    validationSchema: validatioSchiema,
    onSubmit: handleSubmit
  })
  return <>
    <div className="m-auto py-5" style={{ width: '50%', minWidth: '350px', maxWidth: '650px' }}>
      <Form onSubmit={formik.handleSubmit}>
        <h2 className='mb-4 text-primary fw-bold'>Register Now</h2>
        {responseError ? <div className="p-2 my-2 errorbg" role="alert">
          <span className="font-medium"></span> {responseError}
        </div> : null}

        {/* name */}
        <Form.Group className="mb-4" controlId="formBasicName">
          <FloatingLabel controlId="name" label="Name:" className="my-2">
            <Form.Control type="text" placeholder="Name" value={formik.values.name} onChange={formik.handleChange} onBlur={formik.handleBlur} name='name' />
            {formik.errors.name && formik.touched.name ? <div className="p-2 my-2 errorbg " role="alert">
              <span className="font-medium"></span> {formik.errors.name}
            </div> : null}
          </FloatingLabel>
        </Form.Group>

        {/* email */}
        <Form.Group className="mb-4" controlId="formBasicEmail">
          <FloatingLabel controlId="email" label="Email address:" className="my-2">
            <Form.Control type="email" placeholder="Enter email" name='email' value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.email && formik.touched.email ? <div className="p-2 my-2 errorbg " role="alert">
              <span className="font-medium"></span> {formik.errors.email}
            </div> : null}
          </FloatingLabel>
        </Form.Group>

        {/* password */}
        <Form.Group className="mb-4" controlId="formBasicPassword">
          <FloatingLabel controlId="password" label="Password:" className="my-2">
            <Form.Control type="password" placeholder="Enter Password" name='password' value={formik.values.password} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.password && formik.touched.password ? <div className="p-2 my-2 errorbg " role="alert">
              <span className="font-medium"></span> {formik.errors.password}
            </div> : null}
          </FloatingLabel>
        </Form.Group>

        {/* rePassword */}
        <Form.Group className="mb-4" controlId="formBasicPassword">
          <FloatingLabel controlId="rePassword" label="Confirm password:" className="my-2">
            <Form.Control type="password" placeholder="rePassword" name='rePassword' value={formik.values.rePassword} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.rePassword && formik.touched.rePassword ? <div className="p-2 my-2 errorbg " role="alert">
              <span className="font-medium"></span> {formik.errors.rePassword}
            </div> : null}
          </FloatingLabel>
        </Form.Group>

        {/* phone */}
        <Form.Group className="mb-4" controlId="formBasicPassword">
          <FloatingLabel controlId="Phone" label="Phone:" className="my-2">
            <Form.Control type="text" placeholder="Phone" name='phone' value={formik.values.phone} onChange={formik.handleChange} onBlur={formik.handleBlur} />
            {formik.errors.phone && formik.touched.phone ? <div className="p-2 my-2 errorbg " role="alert">
              <span className="font-medium"></span> {formik.errors.phone}
            </div> : null}
          </FloatingLabel>
        </Form.Group>
        <div className='d-flex justify-content-between align-items-center'>
          {!formik.isValid?<Button variant="primary" type="submit" disabled>Submit</Button>: <Button variant="primary" type="submit" disabled={loading}>{loading?<div className='loader'></div>: 'Submit'}</Button>}
          <p>Already Have an Account? <Link to={'/login'} className='text-primary fw-bold'>Login Now</Link></p>
        </div>
      </Form>
    </div>

  </>

}
