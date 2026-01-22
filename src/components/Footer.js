import React from 'react';
import styles from './Footer.module.css';
import { LuSend, LuMail, LuPhone, LuInstagram, LuYoutube, LuLinkedin } from "react-icons/lu";
import { FaXTwitter, FaFacebookF, FaTiktok } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        
        {/* Column 1: CTA & Copyright */}
        <div className={styles.columnMain}>
          <h2 className={styles.title}>Need A Tech <br /> Partner For Your <br /> Vision?</h2>
          <button className={styles.talkBtn}>
            <LuSend className={styles.icon} /> <a href="/contact">Let's talk</a> 
          </button>
          <div className={styles.copyright}>
            <p>© 2020 – 2025 Miller Creative Digital.</p>
            <p>All rights reserved</p>
          </div>
        </div>

        {/* Column 2: Company Links */}
        <div className={styles.column}>
          <h4 className={styles.heading}>COMPANY</h4>
          <ul className={styles.list}>
            <li><a href="/blog">Blog</a></li>
            <li><a href="/projects">Projects</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/earn">Earn</a></li>
            <li><a href="/terms">Terms</a></li>
          </ul>
        </div>

        {/* Column 3: Services Links */}
        <div className={styles.column}>
          <h4 className={styles.heading}>SERVICES</h4>
          <ul className={styles.list}>
            <li>UI/UX & Product design</li>
            <li>Mobile App Development</li>
            <li>Web Design & Development</li>
            <li>AI Engineering</li>
            <li>WordPress Development</li>
            <li>WordPress Maintenance</li>
            <li>Dedicated Team Services</li>
          </ul>
        </div>

        {/* Column 4: Contact Information */}
        <div className={styles.column}>
          <h4 className={styles.heading}>CONTACT US</h4>
          <ul className={styles.contactList}>
            <li><LuMail /> ezeuju1919@gmail.com</li>
            <li><LuPhone /> +2347019192961</li>
            <li><LuPhone /> +2348057559093</li>
        
          </ul>
          <p className={styles.address}>
            Suit 10 , Maxxy Plaza, 27 Sars Road, Rumuodumaya <br />
            PortHarcourt, Nigeria
          </p>
          
          {/* Social Icons */}
          <div className={styles.socials}>
            <FaFacebookF />
            <FaXTwitter />
            <LuInstagram />
            <LuYoutube />
            <FaTiktok />
            <LuLinkedin />
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;