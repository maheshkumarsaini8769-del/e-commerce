import React from 'react'
import'./About.css';
const About = () => {
  return (
    <>
      <header className="header">
        <div className="site-name">Site name</div>
        <nav className="nav-links">
          <a href="#!">Page</a>
          <a href="#!">Page</a>
          <a href="#!">Page</a>
          <button>Button</button>
        </nav>
      </header>

      <main className="main-content">
        <div className="text-content">
          <h1>About</h1>
          <p className="subheading">Subheading for description or instructions</p>
          <p>
            <strong>Body text for your whole article or post.</strong> We’ll put in some
            lorem ipsum to show how a filled-out page might look:
          </p>
          <p>
            Excepteur efficient emerging, minim veniam anim aute carefully curated Ginza
            conversation exquisite perfect nostrud nisi intricate Content. Qui international
            first-class nulla ut. Punctual adipisicing, essential lovely queen tempor eiusmod
            irure. Exclusive izakaya charming Scandinavian impeccable aute quality of life soft
            power pariatur Melbourne occaecat discerning. Qui wardrobe aliquip, et Porter
            destination Toto remarkable officia Helsinki excepteur Basset hound. Zürich sleepy
            perfect consectetur.
          </p>
        </div>
        <div className="image-content">
          <img
            src="asd.jpg"
            alt="About"
          />
        </div>
      </main>

      <footer className="footer">
        <div className="footer-left">
          <div>Site name</div>
          <div className="social-icons">
            <a href="#!" aria-label="Facebook" title="Facebook">
              &#x1F426;
            </a>
            <a href="#!" aria-label="LinkedIn" title="LinkedIn">
              &#128279;
            </a>
            <a href="#!" aria-label="YouTube" title="YouTube">
              &#9658;
            </a>
            <a href="#!" aria-label="Instagram" title="Instagram">
              &#128247;
            </a>
          </div>
        </div>

        <div className="footer-links">
          {["Topic", "Topic", "Topic"].map((topic, idx) => (
            <div key={idx} className="footer-column">
              <p>{topic}</p>
              <a href="#!">Page</a>
              <a href="#!">Page</a>
              <a href="#!">Page</a>
            </div>
          ))}
        </div>
      </footer>
    </>
  
  )
}

export default About
