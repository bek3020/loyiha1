import React from 'react'
import Box1 from "../assets/img/box1.png"
import Box2 from "../assets/img/box2.png"
import Box3 from "../assets/img/box3.png"
const Swich = () => {
  return (
      <div>
          <section className='swich_wrop'>
              <div className="container">
                  <h1 className='titles'>Why Switch?</h1>
                  <div className="box_wrap">
                      <div className="box">
                          <img src={Box1} alt="" />
                          <h2 className='box_title'>Powerful software</h2>
                          <p className="box_subtext">Included in our service, each customer gets in-house software to access live financial dashboards and real-time management reports.</p>
                      </div>
                      <div className="box">
                          <img src={Box2} alt="" />
                          <h2 className='box_title'>Track cashflow</h2>
                          <p className="box_subtext">Stay on top of your working capital, taxes, and cashflow, to ensure your business is performing at its best.</p>
                      </div>
                      <div className="box">
                          <img src={Box3} alt="" />
                          <h2 className='box_title'>Award winning support</h2>
                          <p className="box_subtext">Expect the best from us. Get a dedicated finance team that will handle all your accounting, R&D credits and CFO needs..</p>
                      </div>
                  </div>
                 <button class="discover-btn">Discover what we do</button>
              </div>
          </section>
    </div>
  )
}

export default Swich