import { useState } from "react";

function AddFleetForm({setFleets}){
    const [form, setForm]=useState({
        reg:"",
        category:"",
        driver:"",
        avaiable:"Available",
    });
    const handleAdd=()=>{
        if (!form.reg || !form.category || !form.driver){
            alert("All feilds required");
            return;
        }
        setFleets((prev)=>[...prev,{...form, id:Date.now()}]);

        setForm({
            reg:"",
            category:"",
            driver:"",
            avaiable:"Available",
        });
    };

    return(
        <div>
            <h3>Add Fleet</h3>

            <input
            placeholder="Vehicle Registeration"
            value={form.reg}
            onChange={(e)=>setForm({...form,reg:e.target.value})}
            />

            <input
            placeholder="Category"
            value={form.category}
            onChange={(e)=>setForm({...form,category:e.target.value})}
            />

            <input
            placeholder="Driver Name"
            value={form.driver}
            onChange={(e)=>setForm({...form,avaiable:e.target.value})}
            />

            <select
            value={form.avaiable}
            onChange={(e)=>setForm({...form,avaiable:e.target.value})}>
                <option>Available</option>
                <option>Unavailable</option>
            </select>
        </div>
    );
}

export default AddFleetForm;