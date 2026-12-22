import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Top from './Header/header'
import Home from './Pages/Page1'
import Menu from './Pages/Page2'
import About from './Pages/Page3'
import More from './Pages/Page4'

export default function App() {
  return (
    <BrowserRouter>
      <Top />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/more" element={<More />} />
      </Routes>
    </BrowserRouter>
  )
}
