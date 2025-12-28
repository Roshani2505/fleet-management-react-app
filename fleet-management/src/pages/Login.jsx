import { useState, useRef, useEffect } from "react"
import{Navigate} from "react-dom"

function Login(){
    const [email, setEmail]=useState("");
    const [password, setPassword]=useState("");
    const emailRef=useRef();
    const [success, setSuccess]=useState(false);

    useEffect(()=>{
        emailRef.current.focus();

    },[]);

    const handleLogin=()=>{
        if(email==="admin@gmail.com" && password==="admin1234"){
            localStorage.setItem("isAuth",true);
            alert ("Login success");
            setSuccess(true);
        }else{
            alert ("Wrong email or password");
        }
    };

    if(success){
        return<Navigate to ="/admin"/>;
    }

    return(
        <div className="login">
            <h2>Admin Login</h2>

            <input 
            ref={emailRef}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}/>

            <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            />

            <button onClick={handleLogin}>Login</button>
        </div>
    );
}

export default Login;