import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';

import image1 from '../assets/images/a1.jpg';



function About() {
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
      

      
      
     









<section class="hero about-hero">
    <h4>About PANELVERSE Comics</h4>
    <p>Where Stories Come Alive and Collectors Find Their Treasures</p>
</section>

<section class="about-section">
    <div class="about-container">
        
        <div class="about-image">
            <img src={image1} alt="PanelVerse Comics Store"/>
        </div>

        
        <div class="about-text">
        
            <p>
                Founded in 2024, PanelVerse Comics started as a small neighborhood shop 
                with a big dream: to make comics accessible to readers of all ages. 
                From humble beginnings, we’ve grown into a hub for fans, collectors, 
                and creators who love the magic of storytelling.
            </p>
            <p>
                Every comic on our shelves has been carefully selected for its story, art, 
                and impact. We believe that comics are more than just books—they are 
                adventures waiting to be explored.
            </p>
        </div>
    </div>
</section>


<section class="mission-vision section-alt">
    <h2>Mission & Vision</h2>
    <div class="grid">
        <div class="card">
            <h3>Mission</h3>
            <p>To provide a treasure trove of comics and collectibles for fans worldwide, 
            nurturing imagination and the love for storytelling.</p>
        </div>
        <div class="card">
            <h3>Vision</h3>
            <p>To become the go-to destination for comic enthusiasts, connecting creators, 
            collectors, and readers in a thriving community.</p>
        </div>
    </div>
</section>


<section class="about-collection">
    <h2>Our Collection</h2>
    <p>From timeless classics to the latest releases, our shelves are packed with stories 
    that captivate, inspire, and entertain.</p>
    <div class="grid">
        <div class="card">
            <h4>Rare Editions</h4>
            <p>First print issues, signed copies, and variant covers for collectors.</p>
        </div>
        <div class="card">
            <h4>New Arrivals</h4>
            <p>Weekly releases of the latest comics and graphic novels.</p>
        </div>
        <div class="card">
            <h4>Manga & Indie</h4>
            <p>Diverse stories from around the world, for every reader.</p>
        </div>
    </div>
</section>







<section id="subscriptions" class="section alt">
    <h2>Subscriptions</h2>
    <p>Never miss an issue. Build your personal pull-list.</p>
    <div class="grid">
        <div class="card">
            <h3>Monthly Box</h3>
            <p>Hand-picked comics delivered every month.</p>
        </div>
        <div class="card">
            <h3>Collector Plan</h3>
            <p>Exclusive covers and early releases.</p>
        </div>
        <div class="card">
            <h3>Starter Plan</h3>
            <p>Perfect for new readers entering the universe.</p>
        </div>
    </div>
</section>



<section class="panel light">
    <h2>From the Fanbase</h2>
    <div class="testimonial">
        “Feels like walking into a real comic shop.”
    </div>
    <div class="testimonial">
        “Discovered amazing stories I never knew existed.”
    </div>
</section>




<section id="blog" class="section">
    <h2>Blog / News</h2>
    <p>Latest updates from the comic world.</p>
    <div class="grid">
        <div class="card">Upcoming Releases Guide</div>
        <div class="card">Artist Interviews</div>
        <div class="card">Reading Recommendations</div>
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

export default About;
