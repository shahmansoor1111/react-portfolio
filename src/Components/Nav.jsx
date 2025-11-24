import React from 'react'
import "./Nav.css"
import Landing from './Images/Landing.jpg'

const Nav = () => {
  return (
    <div>
      <div className="hero-wrapper">
{/* NAVBAR */}
<header className="nav-container">
<div className="nav-logo">TG</div>
<nav className="nav-links">
<a href="#about">About me</a>
<a href="#skills">Skills</a>
<a href="#portfolio">Portfolio</a>
</nav>
<a href="#contact" className="contact-btn">CONTACT ME</a>
</header>


{/* HERO SECTION */}
<section className="hero-section">
{/* LEFT SIDE */}
<div className="left-side">
<p className="hi-text">Hi, I am</p>
<h1 className="name">Shah Mansoor</h1>
<p className="title">Front-end Developer / UI Designer</p>


<div className="social-icons">
<div className="icon-box">@</div>
<div className="icon-box">{ }</div>
<div className="icon-box">in</div>
</div>
</div>


{/* RIGHT SIDE IMAGE */}
<div className="right-side">
<img src={Landing} alt="Profile" className="hero-img" />
</div>
</section>
</div>
    </div>
  )
}

export default Nav
