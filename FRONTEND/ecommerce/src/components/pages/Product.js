import React from 'react';
import Navebar from '../navebar/Navebar'
import Footer from '../footer/Footer';
import './style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useAuth } from '../AuthContext';
import { useNavigate } from 'react-router-dom';

function Product({cart,addToCart:addToCartProp}) { 
  const [products, setProducts] = useState([]);
  const {currentUser}=useAuth()
  const navigate=useNavigate()
  const Datafetch = async () => {
    const response = await axios.get('http://127.0.0.1:8000/api/product/')
    console.log(response.data)
    setProducts(response.data)
  }
  useEffect(()=>{
    Datafetch()
  },[])
  const handleAddToCart = (item) => {
    if (currentUser){
    addToCartProp(item);
    navigate('/cart');
  }
  else{
    alert("Please log in to add items to your cart");
    navigate("/Login")
  }
  }
  return (
   <>
   
   <Navebar/>
   
   <div className="container">
  <div className="row text-center mt-5">
    <div className="col-lg-12 ">
      <h1>All Product</h1>
      <div>
        "Precision Craftsmanship Elevate Your Style with MP Timepieces.
        Innovative Timekeeping Discover the Beauty of MP Watches"
      </div>
    </div>
  </div>
 
  <div className="row mb-5 mt-5 pt-5 text-center">
  {products.map(item=>(
    <div key={item.id} className="col-lg-4">
      <img src={item.image}  width="60%" />
      <div>{item.name}</div>
      <div className="text-success">₹{item.price}</div>
      <a  className="btn btn-outline-primary badge-pill" onClick={()=>handleAddToCart(item)}>
        Add to Cart
      </a>
    </div>
    ))}
  </div>
    
  <div className="row">
    <div className="card bg-secondary">
      <div className="col-lg-12 text-center text-info mb-4 mt-3">
        <h1>Strap in for Luxury</h1>
        <div>"Showcasing our most purchased product"</div>
        <div className="row mt-5 ">
          <div className="col-lg-12 d-flex">
            <div>
              <img src="./images/van.webp" width="70%" className="img" />
            </div>
            <div>
              <img src="./images/van-2.webp" width="70%" className="img" />
            </div>
            <div>
              <img src="./images/timewear.webp" width="70%" className="img" />
            </div>
            <div>
              <img src="./images/priazy.webp" width="70%" className="img" />
            </div>
            <div>
              <img src="./images/happy.webp" width="70%" className="img" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <div className="row mt-5 align-items-center">
    <div className="col-lg-4">
      <h1>Customer Reviews</h1>
    </div>
    <div className="col-lg-4">
      <div className="star">★ ★ ★ ★ ★</div>
      <div className="text-muted mt-2">
        The watch is constructed with high-quality materials to make sure that
        it will satisfy all of your fashion requirements for a very long time.
        The watch is constructed of high-quality stainless steel to maintain its
        quality for long and features a metal mesh design to give off a refined
        vibe.
      </div>
      <div className="mt-3">Davinder</div>
    </div>
    <div className="col-lg-4">
      <div className="star">★ ★ ★ ★ ★</div>
      <div className="text-muted mt-2">
        Exactly same as shown in the picture!! I loved it. Like always , I am
        very happy and satisfied with the product . More than expected.
        Amazing.Modern, minimalist, and timeless, the brand's clothing is noted
        for being relevant to its time.
      </div>
      <div className="mt-3">Vikash Ranjan</div>
    </div>
  </div>
</div>

<Footer/>


   </>
  )
}

export default Product