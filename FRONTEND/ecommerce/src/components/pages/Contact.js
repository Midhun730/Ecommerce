import React from 'react'
import Navebar from '../navebar/Navebar'
import Footer from '../footer/Footer';
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Contact() {
  return (
   <>
   <Navebar/>
   <div className="container">
  <div className="row align-items-center mt-5">
    <div className="col-lg-6">
      <img src="./images/oment.webp" width="70%" className="rounded" />
    </div>
    <div className="col-lg-6 ">
      <h1>Contact Us</h1>
      <div className="text-success">
        Fill out the form below and we will contact with you as soon as
        possible!
      </div>
      <div className="row">
        <div className="col-lg-6">
          <div className="mt-3">
            <input
              type="text"
              placeholder="Your Name"
              className=" input mt-3 mb-4"
            />
          </div>
          <select className="text-muted">
            <option>Choose Topic</option>
            <option>Return policy</option>
            <option value="">Delivery Time</option>
            <option value="">Product Details</option>
            <option value="">Service</option>
            <option>Pyment Options</option>
          </select>
        </div>
        <div className="col-lg-6">
          <div className="mt-3">
            <input
              type="text"
              placeholder="Your Email"
              className=" input  mt-3 mb-4"
            />
          </div>
          <div>
            <input type="text" placeholder="Message" className="input" />
          </div>
        </div>
        <div>
          <button className="btn-btn btn-secondary badge-pill mt-3 ml-2">
            Send
          </button>
        </div>
      </div>
    </div>
  </div>
  <div className="card contact-card">
    <div className="row mt-5 mb-5">
      <div className="col-lg-12">
        <h1 className="text-center text-danger ">Featured Products</h1>
      </div>
      <div className="row mt-5">
        <div className="col-lg-4">
          <img src="./images/digi.webp" width="72%" className="img rounded" />
          <div className="mt-3">OMENTERPRISEHUB</div>
          {/* <div className="text-success">₹4599</div>
          <a href="./cart.html" className="btn btn-outline-primary badge-pill">
            Add to Cart
          </a> */}
        </div>
        <div className="col-lg-4">
          <img src="./images/dressb.webp" width="85%" className="img rounded" />
          <div className="mt-3">DRESSBERRY</div>
          {/* <div className="text-success">₹5999</div>
          <a href="./cart.html" className="btn btn-outline-primary badge-pill">
            Add to Cart
          </a> */}
        </div>
        <div className="col-lg-4">
          <img
            src="./images/skylona.webp"
            width="85%"
            className="img rounded"
          />
          <div className="mt-3">SKYLONA</div>
          {/* <div className="text-success">₹4299</div>
          <a href="./cart.html" className="btn btn-outline-primary badge-pill">
            Add to Cart
          </a> */}
        </div>
      </div>
    </div>
  </div>
</div>
<Footer/>

   </>
  )
}

export default Contact