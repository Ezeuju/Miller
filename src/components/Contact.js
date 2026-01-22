import React from 'react';
import styles from './Contact.module.css';
import { LuSend, LuPhone, LuMail, LuMessagesSquare, LuCoffee } from "react-icons/lu";
import contact from "../images/contact.webp";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppIcon from '../components/Whatsapp';

const Contact = () => {
  return (
    <div>
        <Header />
    <main className={styles.pageWrapper}>
      {/* 1. Hero Header */}
      <section className={styles.hero}>
        <div className={styles.handIllustration}>
          <img src={contact} alt="Hand holding phone" />
        </div>
        <h1 className={styles.mainTitle}>Let's build something <br /> amazing together.</h1>
        <p className={styles.tagline}>
          Your journey to innovation starts here. Whether you have a groundbreaking 
          idea or need to enhance your existing digital presence, we're ready 
          to collaborate and make it happen.
        </p>
      </section>

      {/* 2. Contact Grid */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          
          {/* Left: Contact Info Cards */}
          <div className={styles.infoSide}>
            <div className={styles.infoCard}>
              <p className={styles.label}>CALL NOW</p>
              <div className={styles.entry}>
                <span className={styles.iconBox}>📱</span>
                <a href="tel:+2347019192961">+234 7019192961</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.label}>CALL NOW</p>
              <div className={styles.entry}>
                <span className={styles.iconBox}>📱</span>
                <a href="tel:+2348057559093">+234 8057559093</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.label}>SEND A WHATSAPP MESSAGE</p>
              <div className={styles.entry}>
                <span className={styles.iconBox}><LuMessagesSquare /></span>
                <a href="https://wa.me/07019192961">+234 7019192961</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.label}>SEND US A MAIL</p>
              <div className={styles.entry}>
                <span className={styles.iconBox}><LuMail /></span>
                <a href="ezeuju1919@gmail.com">ezeuju1919@gmail.com</a>
              </div>
            </div>

            <div className={styles.infoCard}>
              <p className={styles.label}>BOOK A FREE STRATEGY SESSION</p>
              <div className={styles.entry}>
                <span className={styles.iconBox}><LuCoffee /></span>
                <a href="/booking">Free strategy session</a>
              </div>
            </div>
          </div>

          {/* Right: Message Form */}
          <div className={styles.formSide}>
            <h2 className={styles.formTitle}>Send us a message</h2>
            <form className={styles.form}>
              <div className={styles.row}>
                <input type="text" placeholder="First Name" required />
                <input type="text" placeholder="Last Name" required />
              </div>
              <input type="email" placeholder="Email" required />
              <input type="tel" placeholder="Phone Number (optional)" />
              <textarea placeholder="How can we help?" rows="6"></textarea>
              
              <div className={styles.captchaPlaceholder}>
                <label className={styles.checkboxContainer}>
                  <input type="checkbox" />
                  <span className={styles.checkmark}></span>
                  I'm not a robot
                </label>
                <div className={styles.recaptchaLogo}>reCAPTCHA</div>
              </div>

              <button type="submit" className={styles.sendBtn}>
                <LuSend /> Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
      <WhatsAppIcon />
    <Footer />
    </div>
  );
};

export default Contact;