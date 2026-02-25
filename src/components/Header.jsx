import React from 'react'
import logo from '/logo.jpg'

function Header() {
  return (
    <div className="header">
        <img src={logo} alt="logo" />
        <h1>Website Heading</h1>
    </div>
  )
}

export default Header