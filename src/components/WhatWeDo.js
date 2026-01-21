import React from 'react';
import styles from './WhatWeDo.module.css';
import { LuSparkles, LuPenTool, LuMonitor, LuSmartphone, LuSettings, LuUsers, LuGlobe } from "react-icons/lu";

const WhatWeDo = () => {
  const marqueeServices = [
    "Ecommerce development", "Chatbot development", "Mobile app design and development",
    "Tech talent recruitment", "Web app design and development", "Tech support and maintenance",
    "Technical consulting", "Wordpress development", "AI Engineering", "Web and app audits", "Saas Platform"
  ];

  const gridServices = [
    {
      title: "UI/UX & Product Design",
      desc: "Our UI/UX and product design services focus on making digital interfaces easy to use and visually appealing. We tailor our designs to offer the best experience.",
      icon: <LuPenTool />
    },
    {
      title: "Web Design & Development",
      desc: "Modern web apps are evolving to feel like mobile apps. We craft seamless web apps and websites from the ground up.",
      icon: <LuMonitor />
    },
    {
      title: "Mobile App Development",
      desc: "Our mobile app development services focus on creating standout apps for businesses. Our apps are optimized for convenience and retention.",
      icon: <LuSmartphone />
    },
    {
      title: "WordPress Development",
      desc: "We specialize in Wordpress development, crafting custom themes, plugins, and SEO-optimized sites powered by Wordpress.",
      icon: <LuGlobe />
    },
    {
      title: "App Maintenance Services",
      desc: "Our retainer services provide ongoing design, development, and product support. We work closely with you to evolve your products.",
      icon: <LuSettings />
    },
    {
      title: "SEO Services",
      desc: "We help brands grow online through data-driven SEO. From keyword research to content optimization and technical improvements, our strategies increase visibility, drive quality traffic, and support long-term business growth",
      icon: <LuUsers />
    }
  ];

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Top Header Section */}
        <div className={styles.badge}>
          <LuSparkles className={styles.badgeIcon} />
          <span>OUR SERVICES</span>
        </div>
        <h2 className={styles.title}>What we do</h2>

        {/* Marquee from previous step */}
        <div className={styles.marqueeContainer}>
          <div className={styles.marqueeTrack}>
            {[...marqueeServices, ...marqueeServices].map((service, index) => (
              <div key={index} className={styles.serviceTag}>{service}</div>
            ))}
          </div>
        </div>

        {/* New Service Grid */}
        <div className={styles.grid}>
          {gridServices.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconBox}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeDo;