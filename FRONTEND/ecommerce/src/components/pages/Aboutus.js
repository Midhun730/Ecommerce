import React from 'react'
import './style.css';
import Navebar from '../navebar/Navebar';
import Footer from '../footer/Footer';
import 'bootstrap/dist/css/bootstrap.min.css';

function Aboutus() {
  return (
    <>
    <Navebar/>
    <div className="container">
    <div className="row  about-inner">
      <div className="col-lg-6 ">
        <div
          id="carouselExampleSlidesOnly"
          className="carousel slide"
          data-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                className="d-block "
                src="./images/septem.webp"
                alt="First slide"
                width="55%"
              />
            </div>
            <div className="carousel-item">
              <img
                className="d-block "
                src="./images/SEP-2.webp"
                alt="Second slide"
                width="40%"
              />
            </div>
            <div className="carousel-item">
              <img
                className="d-block "
                src="./images/SEP-3.webp"
                alt="Third slide"
                width="40%"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="col-lg-6 back-img">
        <h1 className="mt-5 mb-4 text-info">About Us</h1>
        <div>
          MP, a brand under MP Company Limited, embodies the spirit of
          contemporary youth culture. Established with the goal of providing
          fashionable and affordable accessories, MP has become synonymous with
          cutting-edge style and urban trends
        </div>
      </div>
    </div>
    <div className="row mt-5 mb-5">
      <div className="col-lg-6 back-img">
        <h1 className="mt-5 mb-4 text-info">Our Vision</h1>
        <div>
          "At MP company, our vision is to redefine the art of timekeeping by
          seamlessly blending tradition with innovation. We aspire to be a global
          leader in crafting exquisite timepieces that not only stand the test of
          time but also transcend generations".
        </div>
      </div>
      <div className="col-lg-6">
        <div
          id="carouselExampleSlidesOnly"
          className="carousel slide"
          data-ride="carousel"
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img
                className="d-block "
                src="./images/JUST-3.webp"
                alt="First slide"
                width="76%"
              />
            </div>
            <div className="carousel-item">
              <img
                className="d-block "
                src="./images/just-like.webp"
                alt="Second slide"
                width="57%"
              />
            </div>
            <div className="carousel-item">
              <img
                className="d-block "
                src="./images/JUST-2.webp"
                alt="Third slide"
                width="76%"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="row mt-5">
      <div className="col-lg-12 text-center text-info">
        <h1>social Media Post</h1>
        <div>Showcasing our most purchased product</div>
      </div>
    </div>
    <div className="row mt-5 text-center ">
      <div className="col-lg-12 d-flex">
        <div>
          <img src="./images/van-nn.webp" width="70%" className="img" />
        </div>
        <div>
          <img src="./images/peter.webp" width="70%" className="img" />
        </div>
        <div>
          <img src="./images/fas.webp" width="70%" className="img" />
        </div>
        <div>
          <img src="./images/titan-2.webp" width="70%" className="img" />
        </div>
        <div>
          <img src="./images/hiniva.webp" width="70%" className="img" />
        </div>
      </div>
    </div>
  </div>
  <Footer/>
 </>

  )
}

export default Aboutus