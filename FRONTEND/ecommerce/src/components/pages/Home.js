import React from 'react'
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navebar from '../navebar/Navebar';
import Footer from '../footer/Footer';

function Home() {
  return (
   <>
   <Navebar/>
  <div className="container first-view">
    <div className="row align-items-center ">
      <div className="col-lg-6">
        <div
          id="carouselExampleSlidesOnly"
          className="carousel slide"
          data-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                src="./images/watch-gold.png"
                className="d-block w-60"
                alt="..."
              />
            </div>
            <div className="carousel-item">
              <img
                src="./images/PRAIZY.png"
                className="d-block w-60"
                alt="..."
              />
            </div>
            <div className="carousel-item">
              <img
                src="./images/bla.webp"
                className="d-block w-60"
                alt="..."
                width="70%"
              />
            </div>
            <div className="carousel-item">
              <img
                src="./images/brown.webp"
                className="d-block w-60"
                alt="..."
                width="70%"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-6 ">
        <h1 className="casad-hed">CASADO</h1>
        <div className="mt-3">
          Branded Bracelet | Gold Plated | Diamond Studded | 3D Cut Glass | Day
          and Date Analog Watch - For Men 626-GOLD-BRACELET-DD
        </div>
        <button className="btn  btn-outline-warning mt-3 badge-pill">
          Shop Now
        </button>
      </div>
    </div>
    <div className="card  wy-shop">
      <div className="row mt-4 mb-5">
        <h1 className="col-lg-12 text-center text-info">Why Shop With Us</h1>
        <div className="row mt-5">
          <div className="col-lg-3">
            <img src="./images/bla-bla.jpg" width="75%" />
            <h6 className="mt-4">CASADO</h6>
            <div>Analog Watch - For Men CSD-326-BLK-1-BLK</div>
          </div>
          <div className="col-lg-3">
            <img src="./images/praizy-2w.webp" width="90%" className="mt-2 " />
            <h6 className="mt-5">Blue Pearl</h6>
            <div>
              Analog Watch - For Boys Combo Pack of Black &amp; Brown Strap
            </div>
          </div>
          <div className="col-lg-3">
            <img src="./images/wb.jpg" width="73%" className="pl-2" />
            <h6 className="mt-4">ANALOGUE</h6>
            <div>ANLG-428-BLUE-BLUE-21-WAYFARER</div>
          </div>
          <div className="col-lg-3">
            <img src="./images/bla-w.jpg" width="80%" />
            <h6>Blue Pearl</h6>
            <div>Analog Watch - For Men New Combo</div>
          </div>
        </div>
      </div>
    </div>
    <div className="row mt-5 align-items-center">
      <div className="col-lg-4">
        <h1 className="title-color">
          "Timeless Elegance: Unveiling MP Watches"
        </h1>
        <button className="btn  btn-outline-danger mt-3 badge-pill">
          Shop Now
        </button>
      </div>
      <div className="col-lg-4">
        <img src="./images/van-2.webp" width="100%" className="img" />
        <div>VAN HEUSEN</div>
        {/* <div className="text-success">₹2999</div>
        <a href="./cart.html" className="btn btn-outline-primary badge-pill">
          Add to Cart
        </a> */}
      </div>
      <div className="col-lg-4">
        <img src="./images/nixea-2.webp" width="100%" className="img" />
        <div>NIXEA</div>
        {/* <div className="text-success">₹2599</div>
        <a href="./cart.html" className="btn btn-outline-primary badge-pill">
          Add to Cart
        </a> */}
      </div>
    </div>
    <div className="row mt-5">
      <div className="col-lg-4">
        <img src="./images/wanton.webp" width="95%" className="img" />
        <div>LIMESTONE</div>
        {/* <div className="text-success">₹1999</div>
        <a href="./cart.html" className="btn btn-outline-primary badge-pill">
          Add to Cart
        </a> */}
      </div>
      <div className="col-lg-4">
        <img src="./images/DANIEL.webp" width="85%" className="img" />
        <div>VAN HEUSEN</div>
        {/* <div className="text-success">₹2599</div>
        <a href="./cart.html" className="btn btn-outline-primary badge-pill">
          Add to Cart
        </a> */}
      </div>
      <div className="col-lg-4">
        <img src="./images/img-back-w.jpg" width="90%" className="img" />
        <div>TIMEWEAR</div>
        {/* <div className="text-success">₹1799</div>
        <a href="./cart.html" className="btn btn-outline-primary badge-pill">
          Add to Cart
        </a> */}
      </div>
    </div>
    <div className="row mt-5 align-items-center">
      <div className="col-lg-4 ">
        <h1>Customer Reviews</h1>
      </div>
      <div className="col-lg-4">
        <div className="star">★ ★ ★ ★ ★</div>
        <div className="text-muted mt-2">
          The watch is constructed with high-quality materials to make sure that
          it will satisfy all of your fashion requirements for a very long time.
          The watch is constructed of high-quality stainless steel to maintain
          its quality for long and features a metal mesh design to give off a
          refined vibe.
        </div>
        <div className="mt-3">Rajnish Singh</div>
      </div>
      <div className="col-lg-4">
        <div className="star">★ ★ ★ ★ ★</div>
        <div className="text-muted mt-2">
          Exactly same as shown in the picture!! I loved it. Like always , I am
          very happy and satisfied with the product . More than expected.
          Amazing.Modern, minimalist, and timeless, the brand's clothing is
          noted for being relevant to its time.
        </div>
        <div className="mt-3">Rasna G</div>
      </div>
    </div>
  </div>
  <Footer/>
</>

  )
}

export default Home