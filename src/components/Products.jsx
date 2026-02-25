import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/p1.avif';
import image2 from '../assets/images/p2.avif';
import image3 from '../assets/images/p3.jpg';
import image4 from '../assets/images/p4.avif';
import image5 from '../assets/images/p5.avif';
import image6 from '../assets/images/p6.avif';
import image7 from '../assets/images/p7.avif';
import image8 from '../assets/images/p8.avif';
import image9 from '../assets/images/p9.jpg';
import image10 from '../assets/images/p4.avif';
import image11 from '../assets/images/p2.avif';
import image12 from '../assets/images/p3.jpg';



function Home() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'gold'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
          PANELVERSE
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Collections</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
     



    


<section class="section collection">
    <h5>📚 Our Collections</h5>
    <div class="grid">

        <div class="card">
            <img src="images/comic5.jpg" alt=""/>
            <h3>Dark Multiverse #1</h3>
            <p>₹399</p>
            <button>Add to Pull List</button>
        </div>

        <div class="card tilt">
            <img src="images/comic6.jpg" alt=""/>
            <h3>Teen Heroes #3</h3>
            <p>₹329</p>
            <button>Add to Pull List</button>
        </div>

        <div class="card">
            <div class="tag limited">LIMITED</div>
            <img src="images/comic7.jpg" alt=""/>
            <h3>Galactic Storm #1</h3>
            <p>₹349</p>
            <button>Add to Pull List</button>
        </div>

        <div class="card tilt">
            <img src="images/comic8.jpg" alt=""/>
            <h3>Indie Chronicles #4</h3>
            <p>₹279</p>
            <button>Add to Pull List</button>
        </div>

        <div class="card">
            <img src="images/comic9.jpg" alt=""/>
            <h3>Supernova #2</h3>
            <p>₹399</p>
            <button>Add to Pull List</button>
        </div>

        <div class="card tilt">
            <img src="images/comic10.jpg" alt=""/>
            <h3>Vortex #6</h3>
            <p>₹329</p>
            <button>Add to Pull List</button>
        </div>

    </div>
</section>


    
<br></br>

<section class="new-arrivals">
    <h2>New Arrivals</h2>

    <div class="book-grid">

        <div class="book-card">
            <img src={image1}alt="Book"/>
            <h4>Psychoverse</h4>
            <p>$10.00</p>
        </div>

        <div class="book-card">
            <img src={image2} alt="Book"/>
            <h4>Manga & Anime Faces</h4>
            <p>$30.00</p>
        </div>

        <div class="book-card">
            <img src={image3} alt="Book"/>
            <h4>My Life in a Comic</h4>
            <p>$20.00</p>
        </div>

        <div class="book-card">
            <img src={image4} alt="Book"/>
            <h4>Manga 100 Guide</h4>
            <p>$10.00</p>
        </div>

        <div class="book-card">
            <img src={image5} alt="Book"/>
            <h4>Fighter Fred</h4>
            <p>$20.00</p>
        </div>

        <div class="book-card">
            <img src={image6} alt="Book"/>
            <h4>Stranger Stories</h4>
            <p>$10.00</p>
        </div>

        <div class="book-card">
            <img src={image7} alt="Book"/>
            <h4>Phantom Idol</h4>
            <p>$30.00</p>
        </div>

        <div class="book-card">
            <img src={image8} alt="Book"/>
            <h4>Marvel Encyclopedia</h4>
            <p>$18.00</p>
        </div>

        <div class="book-card">
            <img src={image9} alt="Book"/>
            <h4>Flavor Girls</h4>
            <p>$30.00</p>
        </div>

        <div class="book-card">
            <img src={image10} alt="Book"/>
            <h4>Diary of a Cube Noob</h4>
            <p>$10.00</p>
        </div>


        <div class="book-card">
            <img src={image11} alt="Book"/>
            <h4>Marvel Encyclopedia</h4>
            <p>$18.00</p>
        </div>

        <div class="book-card">
            <img src={image12} alt="Book"/>
            <h4>Flavor Girls</h4>
            <p>$30.00</p>
        </div>

    </div>
</section>












      

<footer class="footer-classic">

    <div class="footer-container">

        
        <div class="footer-section">
            <h3>PanelVerse Comics</h3>
            <p>Your neighborhood comic book store bringing heroes,
               stories, and imagination to life since 2024.</p>
        </div>

        
        <div class="footer-section">
            <h3>Quick Links</h3>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="products.html">Shop</a></li>
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Best Sellers</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </div>

        
        <div class="footer-section">
            <h3>Store Hours</h3>
            <p>Mon – Fri: 10:00 AM – 8:00 PM</p>
            <p>Saturday: 10:00 AM – 9:00 PM</p>
            <p>Sunday: 11:00 AM – 6:00 PM</p>
        </div>

  
        <div class="footer-section">
            <h3>Join Our Newsletter</h3>
            <p>Get updates on new issues, events & offers.</p>
            <form>
                <input type="email" placeholder="Enter your email"/>
                <button type="submit">Subscribe</button>
            </form>
        </div>

    </div>

    
    <div class="footer-bottom">
        <p>© 2026 PanelVerse Comics | All Rights Reserved</p>
    </div>

</footer>





</>

  );
}

export default Home;
