import React from 'react';
import styles from './About.module.css';
import { LuSend, LuSparkles } from "react-icons/lu";

// Import Team Images (Add your local paths here)
import gbolade from "../images/team/gbolade.png";
import adesuwa from "../images/team/adesuwa.png";
import macdonald from "../images/team/macdonald.png";

const About = () => {
  const team = [
    { name: "Gbolade Ogunfowote", role: "Founder & Managing Director", img: gbolade },
    { name: "Adesuwa Osawaye", role: "HR & Admin Officer", img: adesuwa },
    { name: "MacDonald Chika", role: "Engineering Manager", img: macdonald },
    // Add more team members here...
  ];

  return (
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
              Founded in 2015, we are a leading software development company committed to 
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
  );
};

export default About;