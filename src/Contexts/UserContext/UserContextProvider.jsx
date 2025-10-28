import { useEffect, useState } from "react";
import { UserContext } from "./UserContext";

export default function UserContextProvider(props) {

    const [userLogin, setUserLogin] = useState(null);

    useEffect(()=>{
        localStorage.getItem('Token')? setUserLogin(localStorage.getItem('Token')): null;
    }, [])
    return <UserContext.Provider value={{ userLogin, setUserLogin }}>
        {props.children}
    </UserContext.Provider>
}