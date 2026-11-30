import React from 'react'
import { Link } from 'react-router-dom'
function Header() {
  return (
    <>
      <header>
        <ul>
          <Link to="/home"><li>Home</li></Link>
          <Link to="/products"><li>Products</li></Link>
          <Link to="/recipes"><li>Recipe</li></Link>
          <Link to="/gallery"><li>Gallery</li></Link>
          <Link to="/register"><li>Register</li></Link>
          <Link to="/login"><li>Login</li></Link>
        </ul>
      </header>
    </>
  )
}

export default Header