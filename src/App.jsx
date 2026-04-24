import './App.css'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

function App() {

  return (
    <>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Add a nested route for ProtectedRoute */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<Dashboard />} />
            </Route>
            <Route path="/login" element={<Login />} />
          </Routes>
        </Router>
      </AuthProvider> 
    </>
  )
}

export default App
