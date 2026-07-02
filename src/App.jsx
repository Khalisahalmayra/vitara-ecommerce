import LandingPage from "./pages/Landingpage"
import LogIn from "../src/component/Login/Login"
import Register from "./component/Register/Register"
import Homepage from "./pages/Homepage";
import Detailproduk from "./pages/Detailproduk";
import Keranjang from "./pages/Keranjang";
import CheckOut from "./pages/CheckOut";
import Profile from "./pages/profil";
import Myorder from "./pages/my0rder";

import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";


function App() {

  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage/>}/>
        <Route path="/log" element={<LogIn/>}/>
        <Route path="/reg" element={<Register/>}/>
        <Route path="/hom" element={<Homepage/>}/>
        <Route path="/product/:id" element={<Detailproduk/>}/>
        <Route path="/cart" element={<Keranjang/>}/>
        <Route path="/co" element={<CheckOut/>}/>
        <Route path="/pro" element={<Profile/>}/>
        <Route path="/or" element={<Myorder/>}/>
      </Routes>
      </Router>
    </>
  )
}

export default App
