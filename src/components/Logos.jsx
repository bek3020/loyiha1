import React from 'react'
import Logo1 from '../assets/img/logo1.png'
import Logo2 from '../assets/img/logo2.png'
import Logo3 from '../assets/img/logo3.png'
import Logo4 from '../assets/img/logo4.png'
import Logo5 from '../assets/img/logo5.png'
import Logo6 from '../assets/img/logo6.png'
import Logo7 from '../assets/img/logo7.png'
import Logo8 from '../assets/img/logo8.png'
import Logo9 from '../assets/img/logo9.png'
const Logos = () => {
  return (
      <div>
          <section className="company-logos-section">
      <div className="container">
        <div className="logos-content">
          <div className="logos-text">
            <p>Join 200+ amazing companies</p>
          </div>
          <div className="logos-grid">
            <div className="logo-item">
              <img src={Logo1} alt="Frizzentti Logo" />
            </div>
                          <div className="logo-item">
                              <img src= {Logo2} alt="" />
            </div>
            <div className="logo-item">
              <img src={Logo3} alt="Feel Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo4} alt="Manyone Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo5} alt="Olio Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo6} alt="Buffer Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo7} alt="Beam Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo8} alt="Fuel Ventures Logo" />
            </div>
            <div className="logo-item">
              <img src={Logo9} alt="Chaser Logo" />
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}

export default Logos