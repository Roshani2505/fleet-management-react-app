import { useState } from "react";
import {Navigate} from "react-dom"

function Navbar(){
    const [logout,setLogout]=useState(false);

    if (logout){
        return <Navigate to ="/login"/>

    }
    const handleLogout=()=>{
        localStorage.removeItem("isAuth");
        setLogout(true);
    };
    return(
        <div className="navbar">
            <h3>Fleet Management</h3>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}

export default Navbar;