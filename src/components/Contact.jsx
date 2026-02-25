import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

function Contact() {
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
      

      
      
     



<section class="hero contact-hero">
    <h4>Contact Us</h4>
    <p>Have questions? Reach out and we’ll get back to you as soon as possible!</p>
</section>

<section class="contact-section">
    <div class="contact-container"
     >
    
        <div class="contact-form-wrapper">
            <h2>Send Us a Message</h2>
            <form class="contact-form">
                <input type="text" placeholder="Your Name" required/>
                <input type="email" placeholder="Your Email" required/>
                <input type="text" placeholder="Subject" required/>
                <textarea placeholder="Your Message" rows="6" required></textarea>
                <button type="submit">Send Message</button>
            </form>
        </div>

        
        <div class="contact-info">
            <h2>Our Information</h2>
            <p><strong>Address:</strong> 12/234 kambar Street, chennai, </p>
            <p><strong>Phone:</strong> 8608253137</p>
            <p><strong>Email:</strong> @panelversecomics.com</p>
            <p><strong>Store Hours:</strong> Mon–Fri: 10 AM–8 PM | Sat: 10 AM–9 PM | Sun: 11 AM–6 PM</p>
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

export default Contact;
