import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Home from './pages/Home.jsx'
import Placeholder from './pages/Placeholder.jsx'
import SignUp from './pages/SignUp.jsx'
import LogIn from './pages/LogIn.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import Profile from './pages/Profile.jsx'
import Discover from './pages/Discover.jsx'
import Schedule from './pages/Schedule.jsx'
import Impact from './pages/Impact.jsx'
import Admin from './pages/Admin.jsx'
import Organisation from './pages/Organisation.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="login" element={<LogIn />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route path="profile" element={<RequireAuth><Profile /></RequireAuth>} />
        <Route path="discover" element={<RequireAuth><Discover /></RequireAuth>} />
        <Route path="schedule" element={<RequireAuth><Schedule /></RequireAuth>} />
        <Route path="impact" element={<RequireAuth><Impact /></RequireAuth>} />
        <Route path="admin" element={<RequireAuth><Admin /></RequireAuth>} />
        <Route path="organisation" element={<Organisation />} />
        <Route path="*" element={<Placeholder title="Page not found" story="-" />} />
      </Route>
    </Routes>
  )
}