import { Routes, Route } from 'react-router-dom';
import PendingOrdersWithSidebar from "./components/chef.jsx";
import Login from './pages/login.jsx';
import SignupPage from './pages/signup.jsx'
import PrivateRoute from './components/protectedRoute.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PrivateRoute><PendingOrdersWithSidebar /></PrivateRoute>} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignupPage />} />
    </Routes>
  );
}
