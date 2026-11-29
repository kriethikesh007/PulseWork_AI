import './App.css'
import Header from './Header';
import Home from './Home';
import Products from './Products';
import Recipe from './Recipe';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Register from './Register';
function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          {/* <Route path="/header" element={<Header />} /> */}
          <Route path='/home' element={<Home />} />
          <Route path="/recipes" element={<Recipe />} />
          <Route path="/products" element={<Products />} />
          <Route path="/register" element={<Register/>}/>
        </Routes>
      </BrowserRouter>
      {/* <Recipe/>
    <Products/> */}
    </>
  )
}
export default App;