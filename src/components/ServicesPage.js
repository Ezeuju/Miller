import React from 'react';
import styles from './ServicesPage.module.css';
import { LuSparkles, LuSend, LuPenTool, LuMonitor, LuSmartphone, LuSettings, LuUsers, LuGlobe, LuEye, LuPencilRuler, LuThumbsUp } from "react-icons/lu";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppIcon from '../components/Whatsapp';


const ServicesPage = () => {
  const marqueeServices = [
    "Ecommerce development", "Chatbot development", "Mobile app design and development",
    "Tech talent recruitment", "Web app design and development", "Tech support and maintenance",
    "Technical consulting", "Wordpress development", "AI Engineering", "Web and app audits", "Saas Platform"
  ];

  const detailedServices = [
    {
      title: "UI/UX & Product Design",
      desc: "Our UI/UX and product design services focus on making digital interfaces easy to use and visually appealing. We tailor our designs to ensure user conversion and retention.",
      icon: <LuPenTool />
    },
    {
      title: "Web Design & Development",
      desc: "Modern web apps are evolving to feel like mobile apps. We craft seamless, feature-rich web apps and websites from the ground up.",
      icon: <LuMonitor />
    },
    {
      title: "Mobile App Development",
      desc: "We focus on creating standout apps for businesses. Our mobile experiences are optimized for convenience, performance, and user retention.",
      icon: <LuSmartphone />
    },
    {
      title: "WordPress Development",
      desc: "We specialize in custom themes, plugins, and SEO-optimized sites. Our expertise covers WooCommerce, LMS, and complex booking platforms.",
      icon: <LuGlobe />
    },
    {
      title: "Retainer Services",
      desc: "Our retainer services provide ongoing design, development, and product support to help you maintain, improve, and evolve your digital products.",
      icon: <LuSettings />
    },
    {
      title: "Dedicated Team Outsourcing",
      desc: "We provide dedicated design and development teams with extensive experience in multiple languages and frameworks to scale your operations.",
      icon: <LuUsers />
    }
  ];

  return (
    <div>
        <Header />
    <main className={styles.pageWrapper}>
      {/* 1. Hero Header */}
      <section className={styles.hero}>
        <div className={styles.badge}>
          <LuSparkles className={styles.badgeIcon} />
          <span>OUR CAPABILITIES</span>
        </div>
        <h1 className={styles.mainTitle}>Comprehensive Tech <br /> Solutions</h1>
        <p className={styles.tagline}>
          From initial strategy to final deployment, we provide the technical 
          expertise needed to build industry-leading digital products.
        </p>
      </section>

      {/* 2. Infinite Marquee */}
      <div className={styles.marqueeSection}>
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            {[...marqueeServices, ...marqueeServices].map((service, index) => (
              <div key={index} className={styles.serviceTag}>{service}</div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Detailed Service Grid */}
      <section className={styles.gridSection}>
        <div className={styles.grid}>
          {detailedServices.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconBox}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Process Section (How We Get Things Done) */}
      <section className={styles.processSection}>
        <h2 className={styles.processTitle}>How we get things done 🪄</h2>
        <div className={styles.processContainer}>
          <div className={styles.processCard}>
            <LuEye className={styles.processIcon} />
            <h3>We understand you</h3>
            <p>We work closely with you to comprehend your objectives and define a strategy that aligns with your vision.</p>
          </div>
          <div className={styles.processCard}>
            <LuPencilRuler className={styles.processIcon} />
            <h3>We get to work</h3>
            <p>Our team collaborates to create solutions that are functional, beautifully crafted, and easy to use.</p>
          </div>
          <div className={styles.processCard}>
            <LuThumbsUp className={styles.processIcon} />
            <h3>You get results</h3>
            <p>We are committed to delivering results that drive your business forward and exceed your goals.</p>
          </div>
        </div>
      </section>

      {/* 5. Final CTA */}
      <section className={styles.cta}>
        <h2>Ready to build something amazing?</h2>
        <button className={styles.talkBtn}>
          <LuSend /> <a href="/contact">Schedule a Consultation </a> 
        </button>
      </section>
    </main>
    <WhatsAppIcon />
    <Footer />
    </div>
  );
};

export default ServicesPage;