import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.avif';
import image1 from '../assets/images/c1.jpg';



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
      

      
      
          
    
<br></br>

    <section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div>
          <h4>PANELVERSE COMICS</h4>
    <p>Your Gateway to Legendary Stories, Rare Collectibles, and Epic Adventures</p>
          <Link to="/products" className="btn btn-light btn-lg rounded-pill px-4">
        Explore Collections
          </Link>
        </div>
      </section>


<br></br>
     




<section class="panel yellow">
    <h2>New to Comics? Start Here.</h2>
    <div class="bubble-row">
        <div class="bubble">🦸 Hero Pack</div>
        <div class="bubble">🌌 Sci-Fi Pack</div>
        <div class="bubble">🕵️ Dark Tales</div>
        <div class="bubble">🎨 Indie Picks</div>
    </div>
</section>

<br></br>

<section id="characters" class="section alt">
    <h2>Featured Characters</h2>
    <p>Explore iconic heroes, villains, and the stories that shaped them.</p>
    <div class="grid">
        <div class="card">Origin Stories</div>
        <div class="card">Legendary Rivalries</div>
        <div class="card">Multiverse Editions</div>
    </div>
</section>






<section class="panel blue">
    <h2>Choose Your Adventure Mood</h2>
    <div class="moods">
        <span>⚡ Adrenaline Rush</span>
        <span>🌙 Dark & Gritty</span>
        <span>🚀 Epic Adventure</span>
        <span>😂 Light & Fun</span>
        <span>🧠 Thought-Provoking</span>
    </div>
    <br></br>

</section> 



<section class="panel dark">
    <h2>Collector’s Vault</h2>
    <p class="highlight">Rare issues. Limited prints. Timeless stories.</p>

  <Link to="/products">
        Strat Your Collections
          </Link>

</section>


<br></br>

      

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
