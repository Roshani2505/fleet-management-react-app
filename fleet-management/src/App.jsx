import Admin from "./pages/Admin";
import Login from "./pages/Login";
import ProtectedRoute from "./routes/ProtectedRoute";
import{BrowserRouter,Routes,Route} from "react-dom"

function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path= "/login" element={<Login/>}/>

      <Route 
      path="/admin"
      element={
        <ProtectedRoute>
          <Admin/>
        </ProtectedRoute>
      }
      />

      <Route path="*" element={<Navigate to= "/login"/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;