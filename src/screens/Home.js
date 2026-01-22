import React from 'react';
import Header from "../components/Header"
import { useState, useEffect } from 'react';
import { LuSend } from "react-icons/lu";
import styles from '../components/Hero.module.css';
import { LuSmartphone, LuLayoutTemplate } from "react-icons/lu";
import WhatWeDo from '../components/WhatWeDo';
import Process from "../components/Process";
import Portfolio from '../components/Portfolio';
import Referral from '../components/Referral';
import Faq from "../components/Faq"
import Footer from '../components/Footer';
import WhatsAppIcon from '../components/Whatsapp';


const Home = () => {
  const words = [
    'software', 
    'web apps', 
    'AI tools', 
    'SaaS platforms', 
    'e-commerce', 
    'websites', 
    'landing pages'
  ];
  
  const [index, setIndex] = useState(0);

 useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2500); 
    
    return () => clearInterval(timer);
  }, [words.length]); // <--- Add words.length here

  return (
    <div>
      <Header/>
   
    <section className={styles.hero}>
      {/* Grid Overlay */}
      <div className={styles.gridOverlay}></div>

      <div className={styles.content}>
        <h1 className={styles.title}>
          We design & build <br />
          <span className={styles.animatedWord}>{words[index]}</span> <br />
          that transform <br />
          your business!
        </h1>

        <p className={styles.description}>
          Miller Creative Studio is a team of business-focused product design & development experts. 
          Our services all converge at one point; bringing our clients' vision to life 
          through design and technology.
        </p>

        <button className={styles.consultBtn}>
        <LuSend className={styles.buttonIcon} /><a href="/contact">Schedule a free consultation</a> 
        </button>
      </div>
    </section>
    <section className={styles.servicesContainer}>
      {/* The decorative top border shown in the image */}
      <div className={styles.topDecoration}>
        <div className={styles.scallop}></div>
        <div className={styles.scallop}></div>
        <div className={styles.scallop}></div>
        <div className={styles.scallop}></div>
      </div>

      <div className={styles.grid}>
        {/* Mobile Apps Service */}
        <div className={styles.serviceCard}>
          <div className={styles.iconWrapper}>
            <LuSmartphone className={styles.icon} />
          </div>
          <h2 className={styles.title}>Uniquely crafted <br /> mobile apps</h2>
          <p className={styles.description}>
            In today's mobile-centric world, having an engaging mobile app is 
            non-negotiable. Our team specializes in creating seamless mobile 
            experiences that resonate with your audience and keep them coming back for more.
          </p>
        </div>

        {/* Vertical Divider (Hidden on mobile) */}
        <div className={styles.divider}></div>

        {/* Website Service */}
        <div className={styles.serviceCard}>
          <div className={styles.iconWrapper}>
            <LuLayoutTemplate className={styles.icon} />
          </div>
          <h2 className={styles.title}>Stunning websites <br /> that convert</h2>
          <p className={styles.description}>
            Crafting visually stunning websites that not only impress but also 
            drive results is our forte. Whether you need a sleek corporate website 
            or a dynamic e-commerce store, our expertise spans over countless successful projects.
          </p>
        </div>
      </div>
    </section>
    <WhatWeDo />
    <Process />
    <Portfolio />
    <Referral />
    <Faq />
    <WhatsAppIcon />
    <Footer />
 
      
    </div>
  )
}

export default Home