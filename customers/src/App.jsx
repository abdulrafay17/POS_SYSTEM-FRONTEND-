
import { Routes, Route } from 'react-router-dom'
import Home from './pages/home.jsx'
import Login from './pages/login.jsx'
import Signup from './pages/signup.jsx'
import PrivateRoute from './components/protectedRoute.jsx'


export default function App() {

  return (
    <>
      <Routes>
        {/* protected */}
        <Route path='/' element={<PrivateRoute><Home /></PrivateRoute>} />

        {/* public */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  )
}