import { Navigate } from "react-router-dom";
export default function RoutingProtection(props) {

  if (!localStorage.getItem('Token')) {
    return <Navigate to={'/login'} />
  } else {
    return props.children;
  }
}
