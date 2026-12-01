import './App.css'
import Header from './Header';
import Home from './Home';
import Products from './Products';
import Recipe from './Recipe';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Register from './Register';
import Gallery from './Gallery';
import Login from './Login';
import Photos from './Photos';
import Card from './Card';
import BG from './BG';
function App() {
  return (
    <>
      <BG />
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route path="/products" element={<Products />} />
          <Route path="/register" element={<Register />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/login" element={<Login />} />
          <Route path="/photos" element={<Photos />} />
          <Route path="/cards" element={<Card />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}
export default App;