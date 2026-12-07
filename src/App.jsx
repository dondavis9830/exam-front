import { Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import AddProject from "./Pages/AddProject"
import PNF from "./Pages/PNF"
import Register from "./Pages/Register"
import Login from "./Pages/Login"
import Header from "./Components/Header"
import Footer from "./Components/Footer"

function App() {

  return (
    <>
          <Header/>

     <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/login" element={<Login/>}/>
      <Route path="/add" element={<AddProject/>}/>
      <Route path="*" element={<PNF/>}/>
     </Routes>
           <Footer/>

    </>
  )
}

export default App
