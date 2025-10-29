import React from 'react'
import Box_2_1 from '../assets/img/box2_1.png'
import Box_2_2 from '../assets/img/box2_2.png'
import Box_2_3 from '../assets/img/box2_3.png'
const Plans = () => {
  return (
      <div>
           <section className='swich_wrap'>
                        <div className="container">
                            <h1 className='titles'>Why Switch?</h1>
                            <div className="box_wrap">
                                <div className="box">
                                    <img src={Box_2_1} alt="" />
                                    <h2 className='box_title'>Powerful software</h2>
                                    <p className="box_subtext">Included in our service, each customer gets in-house software to access live financial dashboards and real-time management reports.</p>
                                </div>
                                <div className="box">
                                    <img src={Box_2_2} alt="" />
                                    <h2 className='box_title'>Track cashflow</h2>
                                    <p className="box_subtext">Stay on top of your working capital, taxes, and cashflow, to ensure your business is performing at its best.</p>
                                </div>
                                <div className="box">
                                    <img src={Box_2_3} alt="" />
                                    <h2 className='box_title'>Award winning support</h2>
                                    <p className="box_subtext">Expect the best from us. Get a dedicated finance team that will handle all your accounting, R&D credits and CFO needs..</p>
                                </div>
                            </div>
                        </div>
                    </section>
    </div>
  )
}

export default Plans