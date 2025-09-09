import Products from "./components/products/products"
import Dashboard from "./components/dashboard/dashboard";
import LeftSidebar from "./components/leftsidebar/leftsidebar"
import Login from "./pages/login";
import SignupPage from "./pages/signup";
import { useState } from "react"
import { Routes, Route } from 'react-router-dom';
import PrivateRoute from "./components/protectedRoute";

export default function App() {

  const [sections, setSections] = useState('dashboard');

  return (
    <>
      <Routes>
        <Route path="/" element={<PrivateRoute>
          <div className="flex">
          <LeftSidebar sections={sections} setSections={setSections}/>
          { sections === 'products' && <Products setSections={setSections} />}
          { sections === 'dashboard' && <Dashboard />}
          </div></PrivateRoute>} 
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignupPage />} />
    </Routes>
    </>
  )
}