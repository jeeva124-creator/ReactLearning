import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import { Routes, Route } from "react-router-dom";

;
import Productitem from "./assets/Compo/productitem";
import Login from "./assets/Compo/Login";

import Home from "./assets/Compo/signup";
import NavBar from "./assets/Compo/Navbar";
import NotFound from "./assets/Compo/NotFound";
import Newproduct from "./assets/Compo/Newproduct";
import Updataproduct from "./assets/Compo/Updataproduct";

function App() {
  return (
    <>
          
      <NavBar />

      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Login/ksavan" element={<Login />} />
          <Route path="/Productitem" element={<Productitem />} />
          <Route path="*" element={<NotFound/>} />
           <Route path="/Newproduct" element={<Newproduct />} />
             <Route path="/Update/:id" element={<Updataproduct />} />
        </Routes>
           
    </>
  );
}

export default App;
