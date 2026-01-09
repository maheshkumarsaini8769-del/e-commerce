import React from "react"; 

const Home = () => {
  return (
    <>
 
    <div className="app">
    
     
      <section className="hero-section">
        <div className="hero-left">
          <h1>Find Your <br /> Dream Home</h1>
          <p>
            Explore our vast collection of exceptional properties consistently curated to your unique dream home vision.
          </p>
          <button className="btn-primary">Sign Up</button>

          <form className="search-form">
            <select>
              <option>Location</option>
            </select>
            <select>
              <option>Type</option>
            </select>
            <select>
              <option>Price Range</option>
            </select>
            <button type="submit" className="btn-primary">Sign Up</button>
          </form>
        </div>

        <div className="hero-right">
          <img 
            src="mahesh.jpg"
            alt="Modern House" 
          />
        </div>
      </section>

   
      <section className="help-section">
        <img
          src="kk copy.jpg"
          alt="Dream Home"
          className="help-img"
        />
        <div className="help-text">
          <h2>We Help You To Find Your Dream Home</h2>
          <p>
            From cozy cottages to futuristic designs, our dedicated team guides you through every step of the journey, ensuring your dream home becomes a reality.
          </p>
          <div className="stats">
            <div>
              <h3>8K+</h3>
              <p>Recent Residences</p>
            </div>
            <div>
              <h3>6K+</h3>
              <p>Active Users</p>
            </div>
            <div>
              <h3>2K+</h3>
              <p>Trusted Agents</p>
            </div>
          </div>
        </div>
      </section>

      
      <section className="why-choose-us">
        <h2>Why Choose Us</h2>
        <p>
          Developers Your Home Buying Experience with Expertise, Integrity and Customized Personalized Service
        </p>
        <div className="features">
          <div className="feature-box">
            <div className="icon">👨‍💼</div>
            <h4>Expert Guidance</h4>
            <p>Assists with your real estate needs ensuring a smooth buying experience.</p>
          </div>
          <div className="feature-box">
            <div className="icon">💼</div>
            <h4>Personalized Service</h4>
            <p>Tailored consultations with your specific needs making your property dreams true.</p>
          </div>
          <div className="feature-box">
            <div className="icon">📄</div>
            <h4>Transparent Process</h4>
            <p>Communicates throughout every step and trusted support to buying and selling.</p>
          </div>
          <div className="feature-box">
            <div className="icon">🛠️</div>
            <h4>Equipment Support</h4>
            <p>Keep your agent's systems ready with innovative and continuously featured service.</p>
          </div>
        </div>
      </section>

    
      <section className="popular-residences">
        <h2>Our Popular Residences</h2>
        <div className="residences-list">
          <div className="residence-card">
            <img 
              src="ok2.jpg" 
              alt="San Francisco Residence" 
            />
            <p><strong>San Francisco, California</strong></p>
            <p>6 Rooms | 2,280 sq ft</p>
            <button className="btn-price">$2,000,000</button>
          </div>

          <div className="residence-card">
            <img 
              src="ok5.webp" 
              alt="Beverly Hills Residence" 
            />
            <p><strong>Beverly Hills, California</strong></p>
            <p>6 Rooms | 3,200 sq ft</p>
            <button className="btn-price">$3,000,000</button>
          </div>

          <div className="residence-card">
            <img 
              src="ok8.jpg" 
              alt="Palm Alta Residence" 
            />
            <p><strong>Palm Alta, California</strong></p>
            <p>5 Rooms | 4,015 sq ft</p>
            <button className="btn-price">$3,750,000</button>
          </div>
        </div>
      </section>

    
      <section className="testimonials">
        <h2>What People Say About Dwello</h2>
        <div className="testimonial-cards">
          <div className="testimonial-card">
            <img src="ok10.webp" alt="Sarah Nguyen" />
            <h4>Sarah Nguyen</h4>
            <p>"Dwello helped me find my dream home quickly and efficiently. Their service is unmatched."</p>
          </div>
          <div className="testimonial-card">
            <img src="ok11.webp" alt="Michael Rodriguez" />
            <h4>Michael Rodriguez</h4>
            <p>"Exceptional customer service and attention to detail. Highly recommend Dwello."</p>
          </div>
          <div className="testimonial-card">
            <img src="ok12.webp" alt="Emily Johnson" />
            <h4>Emily Johnson</h4>
            <p>"Thanks to Dwello, I found a modern home that fits all my needs. Great experience overall."</p>
          </div>
        </div>
      </section>

      <section className="questions">
        <h2>Do You Have Any Questions? Get Help From Us</h2>
        <p>
          <a href="#chat" className="chat-link">Chat live with our support team</a> or{" "}
          <a href="#faq" className="faq-link">browse our FAQ</a>
        </p>
        <form className="email-form">
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit" className="btn-primary">Submit</button>
        </form>
      </section>

     
      <footer>
        <div className="footer-container">
          <div className="footer-col">
            <h3>Dwello</h3>
            <p>Bringing you closer to your perfect home with style & flare.</p>
          </div>
          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li><a href="#ourstory">Our Story</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#resources">Resources</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact us</a></li>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Find Us</h4>
            <ul>
              <li>Privacy</li>
              <li>Statement</li>
              <li>Reservation</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Our Social</h4>
            <ul>
              <li><a href="#instagram">Instagram</a></li>
              <li><a href="#facebook">Facebook</a></li>
              <li><a href="#twitter">Twitter</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  
  
   
    </>
  );
};

export default Home;