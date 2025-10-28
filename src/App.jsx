import './App.css'
import RoutingComponent from './Components/RoutingComponent/RoutingComponent';
import ThemeContextProvider from './Contexts/ThemeContext/ThemeContextProvider';
import UserContextProvider from './Contexts/UserContext/UserContextProvider';




function App() {

  return (
    <>
      <ThemeContextProvider>
        <UserContextProvider>
          <RoutingComponent />
        </UserContextProvider>
      </ThemeContextProvider>
    </>
  )
}

export default App
