import React, { useEffect } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import axios from 'axios';
import { useState } from 'react';

function Navebar() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()
  const handleLogout = () => {
    const userId = currentUser.id
    axios.get(`http://localhost:8000/api/user/logout/${userId}`)
    logout()
    navigate('/')
  }
  const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [searchVisible, setSearchVisible] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`http://localhost:8000/api/product/?name=${searchQuery}`);
                const data = await response.json();
                const sortedData = data.sort((a, b) => {
                    const startsWithQueryA = a.name.toLowerCase().startsWith(searchQuery.toLowerCase());
                    const startsWithQueryB = b.name.toLowerCase().startsWith(searchQuery.toLowerCase());
                    if (startsWithQueryA && startsWithQueryB) {
                        return a.name.localeCompare(b.name);
                    }
                    if (startsWithQueryA) {
                        return -1;
                    }
                    if (startsWithQueryB) {
                        return 1;
                    }
                    return a.name.localeCompare(b.name);
                });
                setSearchResults(sortedData);
                localStorage.setItem('searchResults', JSON.stringify(sortedData));
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };

        if (searchQuery.trim() !== '') {
            fetchData();
        } else {
            setSearchResults([]);
            localStorage.removeItem('searchResults');
        }
    }, [searchQuery]);

    useEffect(() => {
        const storedSearchResults = JSON.parse(localStorage.getItem('searchResults'));
        if (storedSearchResults) {
            setSearchResults(storedSearchResults);
        }
    }, []);

    useEffect(() => {
        const storedSearchVisible = localStorage.getItem('searchVisible');
        if (storedSearchVisible) {
            setSearchVisible(JSON.parse(storedSearchVisible));
        }
    }, []);

    const handleSearchInputChange = (e) => {
        setSearchQuery(e.target.value);
        setSearchVisible(true);
        localStorage.setItem('searchVisible', true);
    };
  return (
    <>
      <div className="uper-nav container-fluid">
        <div
          className="btn-toolbar mb-3 mt-3"
          role="toolbar"
          aria-label="Toolbar with button groups"
        >

          <div style={{ position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text" className='form-control'
                value={searchQuery}
                placeholder="Search products"
                onChange={handleSearchInputChange}
              />
            </div>
            {searchVisible && searchResults.length > 0 && (
              <div style={{ position: 'absolute', top: 'calc(100% + 5px)', left: 0, width: '100%', maxWidth: '200px', zIndex: 999, backgroundColor: '#fff', boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.1)', padding: '8px 0', overflow: 'auto' }}>
                {searchResults.map((product) => (
                  <div key={product.id} className='list-unstyled text-dark' style={{ padding: '5px' }}>
                    <div key={product.id} className="nav-item">
                      <Link to={`/singleproduct/${product.id}`} className="nav-link mx-2 text-dark">
                      {product.name}
                    </Link>
                  </div>

                                            </div>
            ))}
          </div>
                                )}
        </div>

      </div>
      <div className="login-icon">
        <Link to="/Signin"> <a href="#">
          <img src="./images/circle-user.png" />
          <span>Login</span>
        </a></Link>
        <Link to="/Cart"><a href="#">
          <img src="./images/shopping-bag.png" />
        </a></Link>
      </div>
    </div >
      <div className="container-fluid nav-color sticky-top">
        <div className="head">
          <nav className="navbar navbar-light">
            <img
              src="./images/Screenshot_2024-02-29_131137-removebg-preview.png"
              width="5%"
            />
            <nav className="nav justify-content-between align-items-center">
              <Link to="/"><a href="#" className=" p-2">
                Home
              </a></Link>
              <Link to="/Product"><a href="#" className=" p-2">
                Shop
              </a></Link>
              {/* <Link to="/Singlepage"><a href="#" className=" p-2">
                Sales
              </a></Link> */}
              <Link to="/Aboutus"><a href="#" className=" p-2">
                About US
              </a></Link>
              <Link to="/Contact"><a href="#" className=" p-2">
                Contact
              </a></Link>
              <Link to="/Signup"><a href="#" className="p-2">
                Signup
              </a></Link>
              <Link to="/Order"><a href="#" className="p-2">
                Order
              </a></Link>
              <div>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </nav>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navebar