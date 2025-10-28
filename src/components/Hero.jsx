import React from 'react'
import Hero_banner from '../assets/img/hero.png'
const Hero = () => {
  return (
      <div>
          <section className='hero'>
              <div className="container">
                  <div className='hero_wrap'>
                  <div className="text-content">
      <h1 className="main-title">Get your finances right</h1>
      
      <p className="description">
        Get your finances right with **Accountancy Cloud**. We offer the best accounting, R&D credits and CFO 
        services for ambitious businesses who want to grow.
      </p>
      
      <p className="switching-info">
        **Switching to us is simple**
      </p>
      
      {}
      <button className="talk-to-us-btn">
        **Talk to us**
      </button>
                  </div>
                  <div className="illustration-content">
      
                      <div className="laptop-graphic-placeholder">
                          {/* <img src = {Hero_banner} alt="banner_img" /> */}
      </div>
                  </div>
                  </div>
              </div>
         </section>
      </div>
  )
}

export default Hero