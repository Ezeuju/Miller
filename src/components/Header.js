import React, { useState } from 'react';
import styles from '../components/Header.module.css';
import { Link } from 'react-router-dom';
import millerwhite from "../images/millerwhite.png"
// import Projects from "../components/Project"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.logoContainer}>
          <a href='/'><img src={millerwhite} alt="millerlogo" className={styles.logo} /></a>
          <span className={styles.brandName}>Miller Logo</span>
        </div>

        {/* Hamburger Icon */}
        <button 
          className={styles.hamburger} 
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          <span className={`${styles.bar} ${isMenuOpen ? styles.bar1 : ''}`}></span>
          <span className={`${styles.bar} ${isMenuOpen ? styles.bar2 : ''}`}></span>
          <span className={`${styles.bar} ${isMenuOpen ? styles.bar3 : ''}`}></span>
        </button>

        {/* Nav Menu */}
        <nav className={`${styles.nav} ${isMenuOpen ? styles.navActive : ''}`}>
          <Link to="/Projects" onClick={toggleMenu} className={styles.navLink}>Projects</Link>
          <Link to="/servicespage" onClick={toggleMenu} className={styles.navLink}>Services</Link>
          {/* <Link to="/blog" onClick={toggleMenu} className={styles.navLink}>Blog</Link> */}
          <Link to="/about" onClick={toggleMenu} className={styles.navLink}>About Us</Link>
          <Link to="/contact" onClick={toggleMenu} className={styles.navLink}>Contact</Link>
          {/* <Link to="/careers" onClick={toggleMenu} className={styles.navLink}>Careers</Link> */}
          {/* <Link to="/earn" className={`${styles.navLink} ${styles.earnLink}`} onClick={toggleMenu}> */}
            {/* <span>💎</span> Earn */}
          {/* </Link> */}
          
         <Link to="/contact" ><button className={styles.ctaButtonMobile}>
            <span>💬</span> Let’s Talk
          </button>
          </Link>
        </nav>

        {/* Desktop CTA */}
<button className={styles.ctaButtonDesktop}>
          <span>💬</span> <Link to='/contact'>Let’s Talk</Link>
        </button>
        
      </header>

      {/* Background Overlay when menu is open */}
      <div 
        className={`${styles.overlay} ${isMenuOpen ? styles.overlayVisible : ''}`} 
        onClick={toggleMenu}
      ></div>
    </>
  );
};

export default Header;