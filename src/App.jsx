import {
  BrowserRouter as Router,
  Route,
  Routes
}
  from "react-router"
import Header from "./components/Header/Header"
import HomePage from "./pages/HomePage"
import ContactPage from "./pages/ContactPage"
import Register from "./pages/Register"
import Weather from "./pages/Weather"
import AboutPage from "./pages/AboutPage"

export default function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/AboutPage" element={<AboutPage/>} />
        <Route path="/Contact" element={<ContactPage />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/Weather" element={<Weather />} />
      </Routes>
    </Router>
  )
}