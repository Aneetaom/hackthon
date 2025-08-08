import React, { useContext, useEffect } from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { Context } from "./main";
import OtpVerification from "./pages/OtpVerification";
import 'bootstrap/dist/css/bootstrap.min.css'; // Corrected import path for Bootstrap CSS
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Corrected import path for Bootstrap JS
import './App.css';
import UserTable from './pages/UserTable';
 import AddUser from "./components/AddUser"

const App = () => {
  const {setIsAuthenticated, setUser} = useContext(Context);
  useEffect(()=>{
    const getUser = async()=>{
      await axios.get("http://localhost:4000/api/v1/user/me", {
        withCredentials: true
    }).then(res=>{
      setUser(res.data.user);
      setIsAuthenticated(true);
    }).catch(err=>{
      setUser(null);
      setIsAuthenticated(false);
    });
    };
    getUser();
  },[]);
  return <>
  <Router>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/auth" element={<Auth/>} />
      <Route path="/otp-verification/:email/:phone" element={<OtpVerification />} />
      <Route path="/password/forgot" element={<ForgotPassword />} />
      <Route path="/password/reset/:token" element={<ResetPassword />} />
        <Route path="/users" element={<UserTable />} />
          <Route path="/AddUsers" element={<AddUser />} /> 
    </Routes>
    <ToastContainer theme="colored"/>
  </Router>
  
  </>;
};

export default App;
