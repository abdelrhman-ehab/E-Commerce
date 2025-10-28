import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { CiLight } from "react-icons/ci";
import { CiDark } from "react-icons/ci";
import { useContext } from 'react';
import { ThemeContext } from '../../Contexts/ThemeContext/ThemeContext';
import { UserContext } from './../../Contexts/UserContext/UserContext';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { IoMdLogOut } from "react-icons/io";



export default function NavbarComponent() {
  const { currentTheme, setCurrentTheme } = useContext(ThemeContext);
  const { userLogin, setUserLogin } = useContext(UserContext);
  const navigate = useNavigate()

  return <>
    <Navbar expand="lg" className="bg-body-tertiary py-3 position-sticky z-3 top-0 right-0 left-0" bg={currentTheme} data-bs-theme={currentTheme} >
      <Container fluid>
        <Link className="brand d-flex align-items-center gap-2 me-4">
          <img src="https://flowbite.com/docs/images/logo.svg" className="h-8" alt="Flowbite Logo" />
          <span>Flowbite</span>
        </Link>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">
          <Nav
            className="me-auto my-2 my-lg-0 d-flex align-items-center gap-3"
            navbarScroll
          >
            {!userLogin ? null :
              <>
                <NavLink to="">Home</NavLink>
                <NavLink to="cart">Cart</NavLink>
                <NavLink to="products">Products</NavLink>
                <NavLink to="brands">Brands</NavLink>
              </>
            }
          </Nav>
          <div className="social d-flex gap-3 align-items-center">
            <FaFacebook className='pointer' />
            <FaInstagram className='pointer' />
            <FaLinkedin className='pointer' />
            <FaGithub className='pointer' />
            {currentTheme === 'light' ? <CiDark className='fs-3 text-primary pointer' onClick={() => { setCurrentTheme('dark') }} /> :
              <CiLight className='fs-3 text-warning pointer' onClick={() => { setCurrentTheme('light') }} />}
            {!userLogin ?
              <>
                <NavLink to={'login'}>Login</NavLink>
                <NavLink to={'register'}>Register</NavLink>
              </>
              : <IoMdLogOut title='logout' className='m-0 pointer fs-5 text-danger' onClick={() => { navigate('/login'); setUserLogin(null); localStorage.removeItem('Token'); }} />
            }
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  </>

}
