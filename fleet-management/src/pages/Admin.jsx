import { useCallback, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import AddFleetForm from "../components/AddFleetForm";
import FleetCard from "../components/FleetCard";

function Admin(){
    const[fleets,setFleets]=useState([]);
    const updateDriver=useCallback((id,newDriver)=>{
        setFleets((prev)=>
            prev.map((fleet)=>
                fleet.id===id?{...fleet,driver:newDriver}:fleet
            )
        );
    },[]);

    return(
        <>
        <Navbar/>
        <div className="admin-layout">
            <Sidebar/>
            <div className="content">
                <AddFleetForm setFleets={setFleets}/>
                <div className="grid">
                    {fleets.map((fleet)=>(
                        <FleetCard 
                        key={fleet.id}
                        fleet={fleet}
                        updateDriver={updateDriver}/>
                    ))}
                </div>
            </div>
        </div>
        </>
    );
}

export default Admin;