
import { useRef, useState,useEffect } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import Hero from './Components/Hero';
import TrustedBy from './Components/TrustedBy';
import Services from './Components/Services';
import OurWork from './Components/OurWork';
import Teams from './Components/Teams';
import Contactus from './Components/Contactus';
import {Toaster} from 'react-hot-toast'
import Footer from './Components/Footer';
import { Routes, Route,useLocation  } from "react-router-dom";
import ShoppingCart from './Components/Shopping/ShoppingCart';
import LoginSignup from "./Components/loginsignup/LoginSignup";

function App() {


const[theme,setTheme]  = useState(localStorage.getItem('theme') ? localStorage.getItem('theme') : 'light');
useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
}, [theme]);
const location = useLocation();


 
  
   return (
     <>
      <div className='dark:bg-black relative'>
        <Toaster />
    {location.pathname !== "/cart" && (
    <Navbar theme={theme} setTheme={setTheme} />
     )}
   
   <Routes>
    {/* HOME ROUTE */}
   <Route
    path="/"
    element={
      <>
        <Hero/>
        <TrustedBy/>
        <Services/>
        <OurWork/>
        <Teams/>
        <Contactus/>
        <Footer/>
      </>
    }
  />
 {/* CART ROUTE */}
  <Route path="/cart" element={<ShoppingCart />} />
 <Route path="/login" element={<LoginSignup theme={theme} />} />
 </Routes>

 </div>
</>

  )
}

export default App
