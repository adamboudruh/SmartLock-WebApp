import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Dashboard from './pages/Dashboard'
import Keys from './pages/Keys'
import Events from './pages/Events'

function App() {
  return (
    <div className="app">
      <NavBar />
      <main className="content">
        <Routes>
          <Route path="/"       element={<Dashboard />} />
          <Route path="/keys"   element={<Keys />} />
          <Route path="/events" element={<Events />} />
        </Routes>
      </main>
    </div>
  )
}

export default App