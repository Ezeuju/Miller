import React from 'react';
import styles from '../components/About.module.css';
import { LuSend, LuSparkles } from "react-icons/lu";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppIcon from '../components/Whatsapp';

// Import Team Images (Add your local paths here)
import uju from "../images/uju.jpeg";
import wiz from "../images/wiz.jpeg";
import fred from "../images/fred.jpeg";
import john from "../images/john.jpeg";
import chi from "../images/chi.jpeg";
import goodluck from "../images/goodluck.jpeg";

const About = () => {
  const team = [
    { name: "Ezechukwu Christiana", role: "Founder & Managing Director", img: uju },
    { name: "Wisdom Ezeogu", role: "Chief Technical Officer", img: wiz },
    { name: "Fred Obarafor", role: "Technical Lead/Mobile Applications", img: fred },
    { name: "Ahiakwo John", role: "Technical Lead/Software Applications", img: john },
    { name: "Goodluck Michael", role: "Technical Lead/Back-end Infrasture", img: goodluck },
    { name: "Chiemena Augustine", role: "Technical Lead/Frontend Infrasture", img: chi }
    // Add more team members here...
  ];

  return (
    <div>
        <Header />
    <main className={styles.aboutPage}>
      {/* 1. Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.flagIllustration}>🚩</div>
          <h1 className={styles.heroTitle}>
            The team behind the digital solutions we proudly build.
          </h1>
          <p className={styles.heroSubtitle}>
            We believe in beauty and performance, and this permeates every project we work on. 
            We are a team of passionate developers, designers, and innovators.
          </p>
          <button className={styles.consultBtn}>
            <LuSend /> Schedule a free consultation
          </button>
        </div>
      </section>

      {/* 2. Story Section (Topographic Background) */}
      <section className={styles.storySection}>
        <div className={styles.storyGrid}>
          <div className={styles.storyText}>
            <h2>Who are we?</h2>
            <p>
              Founded in 2020, we are a leading software development company committed to 
              delivering innovative, user-centered tech solutions. Our approach blends 
              cutting-edge technology with design excellence.
            </p>
          </div>
          <div className={styles.storyText}>
            <h2>At Mactavis, we believe technology should inspire and empower.</h2>
            <p>
              Our philosophy is simple: create stunning, user-centric applications that solve 
              real-world challenges. Let's build something extraordinary together.
            </p>
          </div>
        </div>
      </section>

      {/* 3. The Team Grid */}
      <section className={styles.teamSection}>
        <div className={styles.teamHeader}>
          <span>👨‍💻👩‍💻</span>
          <p>THE TEAM</p>
        </div>
        <div className={styles.teamGrid}>
          {team.map((member, index) => (
            <div key={index} className={styles.memberCard}>
              <div className={styles.imageContainer}>
                <img src={member.img} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom CTA */}
      <section className={styles.bottomCta}>
        <h2>Let's help you build your digital product!</h2>
        <button className={styles.getStartedBtn}>
          <LuSend /> Get Started
        </button>
      </section>
    </main>
      <WhatsAppIcon />
        <Footer />
    </div>
  );
};

export default About;