import Footer from '../Footer/Footer';
import { Outlet } from 'react-router-dom';
import NavbarComponent from '../Navbar/NavbarComponent';

export default function Layout() {
  return <>
  <NavbarComponent/>
  <div className="container-fluid">
    <Outlet></Outlet>
  </div>
  <Footer/>
  </>
}
