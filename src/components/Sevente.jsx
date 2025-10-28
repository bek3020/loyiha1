import React from 'react'
import Sevente_img from '../assets/img/sevente_img.png'
const Sevente = () => {
  return (
      <div>
         <section className='stat-section'>
  <div className='container'>
    <div className="stat-container">
      
        <div className="percentage-block">
          <img src= {Sevente_img} alt="" />
        </div>
      
      <div className="text-block">
        <h2 className="stat-title">The best finance stack for entrepreneurs</h2>
        <p className="stat-description">
          70% of finance staff is on furlough or taken remote. Now pre-period accounting has arrived. CFO problems,
          solvable, are placed on <a href="#" className="stat-link">Accountancy Cloud</a>, and find out why 9 out of 10
          customers recommend us.
        </p>
      </div>
      
    </div>
  </div>
</section>
    </div>
  )
}

export default Sevente