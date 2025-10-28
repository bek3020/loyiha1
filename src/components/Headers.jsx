import React from 'react'
import Logo from '../assets/svg/Frame.svg'
const Headers = () => {
  return (
      <div>
          <header className='header'>
              <div className="container">
                  <div className='wrap_panel'>
                      <a href="/">
                  <img src={Logo} alt="logo" />
                      </a>
                  <nav className='nav_list'>
                      <a href="/">Home</a>
                      <a href="#">How it works</a>
                      <a href="#">What we do</a>
                      <a href="#">Who we help</a>
                      <a href="#">Resources</a>
                      <button className="header_btn login_btn">Login</button>
                      <button className="header_btn expert_btn">Talk to an Expert</button>
                  </nav>
                  </div>
              </div>
          </header> 
    </div>
  )
}

export default Headers