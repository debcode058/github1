import React from 'react'
import png1 from '../assets/png1.webp';
import png2 from '../assets/png2.webp';
import png3 from '../assets/png3.webp';
import png4 from '../assets/png4.webp';
import png5 from '../assets/png5.webp';
import { Link } from 'react-router-dom';
const Home = () => {
  return<>
  <main>
          <section className="hero-section">
              <img src={png1} alt="shoos"/>
              <h1>NEO</h1>
              <h4>One sheo every wheare</h4>
          </section>
          <div className="product">
              <div className="product1"><img src={png2} alt="shoos1"/> 
              <span><Link to="#">NOE DARK GREY X GUM       Rs.17700 </Link></span>
              </div>
              <div className="product2"><img src={png3} alt="shoos2"/>
              <span><Link to="#">NOE BEIGI X HONEY      Rs.17700 </Link></span>
              </div>
              <div className="product3"><img src={png4} alt="shoos3"/>
              <span><Link to="#">NOE BLACK       Rs.17700 </Link></span>
              </div>
              <div className="product4"><img src={png5} alt="shoos4"/>
              <span><Link to="#">NOE LIGHT GREY X WHITEE       Rs.17700 </Link></span>
              </div>
          </div>
      </main>
  
  </>
}

export default Home
