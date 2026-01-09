import React from 'react'
import './Contact.css';
const Contact = () => {
  return (

    <div className="container">
      <section className="contact-section">
        <div className="contact-form">
          <h1>Contact us</h1>
          <p className="subheading">Subheading for description or instructions</p>
          <form>
            <div className="name-row">
              <div className="input-group">
                <label htmlFor="firstName">First name</label>
                <input type="text" id="firstName" name="firstName" placeholder="Jane" />
              </div>
              <div className="input-group">
                <label htmlFor="lastName">Last name</label>
                <input type="text" id="lastName" name="lastName" placeholder="Smitherton" />
              </div>
            </div>
            <div className="input-group">
              <label htmlFor="email">Email address</label>
              <input type="email" id="email" name="email" placeholder="email@janesfakedomain.net" />
            </div>
            <div className="input-group">
              <label htmlFor="message">Your message</label>
              <textarea id="message" name="message" placeholder="Enter your question or message"></textarea>
            </div>
            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
        <div className="contact-image">
          <img src="ok6.jpg"/>

        </div>
      </section>

      <footer>
        <div className="site-name">Site name</div>
        <div className="links">
          <div>
            <p className="topic">Topic</p>
            <a href="#page1">Page</a>
            <a href="#page2">Page</a>
            <a href="#page3">Page</a>
          </div>
          <div>
            <p className="topic">Topic</p>
            <a href="#page4">Page</a>
            <a href="#page5">Page</a>
            <a href="#page6">Page</a>
          </div>
          <div>
            <p className="topic">Topic</p>
            <a href="#page7">Page</a>
            <a href="#page8">Page</a>
            <a href="#page9">Page</a>
          </div>
        </div>
        <div className="social-icons">
          <a href="#facebook" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
          <a href="#linkedin" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
          <a href="#youtube" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
          <a href="#instagram" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
        </div>
      </footer>
    </div>
  
  )
}

export default Contact
