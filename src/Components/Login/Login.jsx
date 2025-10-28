import React, { useContext, useEffect, useState } from 'react'
import { useFormik } from 'formik'
import axios from 'axios';
import { useNavigate, NavLink, Link } from 'react-router-dom';
import * as Yup from 'yup';
import { UserContext } from '../../Contexts/UserContext/UserContext';
import Button from 'react-bootstrap/Button';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
export default function Login() {

  const { setUserLogin } = useContext(UserContext);

  const [responseError, setResponseError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleSubmit = async (props) => {
    setLoading(true);
    axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`, props)
      .then((responseData) => {
        if (responseData.data.message === 'success') {
          console.log(responseData);
          setUserLogin(responseData.data.token);
          localStorage.setItem('Token', responseData.data.token);
          navigate('/');
        }
      }).catch((responseData) => {
        setResponseError(responseData.response?.data?.message || 'Login Faild');
      }).finally(() => {
        setLoading(false);
      })
  }
  let validationSchiema = Yup.object().shape({
    email: Yup.string().email('email is invalid').required('email is required'),
    password: Yup.string().required('password  is required')
  })

  const formik = useFormik({
    initialValues: {
      'email': '',
      'password': '',
    },
    validationSchema: validationSchiema,
    onSubmit: handleSubmit
  })


  return <>
    <div className="m-auto py-5" style={{ width: '50%', minWidth: '350px', maxWidth: '650px' }}>
      <Form onSubmit={formik.handleSubmit}>
        <h2 className='mb-4 text-primary fw-bold'>Login Now</h2>
        {responseError ? <div className="p-2 mb-4 my-2 errorbg" role="alert">
          <span className="font-medium"></span> {responseError}
        </div> : null}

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
        <div className='d-flex justify-content-between align-items-center'>
          {!formik.isValid ? <Button variant="primary" type="submit" disabled>Submit</Button> : <Button variant="primary" type="submit" disabled={loading}>{loading ? <div className='loader'></div> : 'Submit'}</Button>}
          <p>Haven't an Account yet? <Link to={'/register'} className='text-primary fw-bold'>Register Now</Link></p>
        </div>
      </Form>
    </div>
  </>

}
