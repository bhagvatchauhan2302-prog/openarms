import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Placeholder from './pages/Placeholder.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route
          path="discover"
          element={<Placeholder title="Discover opportunities" story="EX-02" />}
        />
        <Route path="schedule" element={<Placeholder title="My schedule" story="EX-03" />} />
        <Route path="impact" element={<Placeholder title="My impact" story="EX-04" />} />
        <Route
          path="organisation"
          element={<Placeholder title="Organisation dashboard" story="EX-05" />}
        />
        <Route path="*" element={<Placeholder title="Page not found" story="-" />} />
      </Route>
    </Routes>
  )
}
