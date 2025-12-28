import React from "react";
const FleetCard=React.memo(({fleet,updateDriver})=>{
    const handleUpdate=()=>{
        const name=prompt("Enter new driver name");
        if(name){
            updateDriver(fleet.id,name)
        }
    };
    return(
        <div className="card">
            <img src="data:image/webp;base64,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"/>
            <h4>{fleet.reg}</h4>
            <p>{fleet.category}</p>
            <p>Driver:{fleet.driver}</p>
            <p>Status:{fleet.available}</p>
            <button onClick={handleUpdate}>Update Driver</button>
        </div>
    );
});

export default FleetCard;