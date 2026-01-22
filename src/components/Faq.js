import React, { useState } from 'react';
import styles from './FAQ.module.css';
import { LuSend, LuChevronDown } from "react-icons/lu";

const FAQ = () => {
  const [activeId, setActiveId] = useState(null);

  const faqData = [
    { id: 1, q: "Do you work with startups?", a: "Yes, we work with clients of all sizes, from enterprise-level organizations to startups. We are passionate about helping startups bring their ideas to life and achieve their goals through design and technology. Additionally, we possess the expertise to assist in scaling your product into new markets and target audiences." },
    { id: 2, q: "Do you provide ongoing maintenance and support?", a: "Absolutely! Whether you need a redesign, optimization or maintenance of your existing website or app or simply want to update certain features, we're here to help. Our team has experience working with a wide range of platforms and technologies." },
    { id: 3, q: "How long does it take to build a web or mobile app?", a: "The timeline for each project varies depending on its complexity and specific requirements. We work closely with our clients to establish realistic timelines and ensure timely delivery. We typically roll out websites in 4 - 8 weeks, while web apps and mobile apps can range between 8 - 20 weeks." },
    { id: 4, q: "How do I get started with your services?", a: "Getting started is easy! Simply reach out to us through our website or contact us directly to discuss your project requirements. We'll schedule a consultation to learn more about your goals and objectives and provide you with a tailored solution to meet your needs." },
    { id: 5, q: "Do you maintain or update existing apps or websites?", a: "Absolutely! Whether you need a redesign, optimization or maintenance of your existing website or app or simply want to update certain features, we're here to help. Our team has experience working with a wide range of platforms and technologies." },
    { id: 6, q: "How do you ensure the quality of the software you build?", a: "We follow industry best practices for quality assurance, including code reviews, automated testing, manual testing, performance optimization, and user acceptance testing (UAT). We aim for continuous improvement throughout the development lifecycle." }
  ];

  const toggleFAQ = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.header}>
        <h2 className={styles.title}>Frequently asked questions</h2>
        <p className={styles.subtitle}>Contact us if you have any questions.</p>
        <button className={styles.talkBtn}>
          <LuSend className={styles.icon} /> <a href="/contact"> SLet's talk </a> 
        </button>
      </div>

      <div className={styles.faqGrid}>
        {faqData.map((item) => (
          <div 
            key={item.id} 
            className={`${styles.faqItem} ${activeId === item.id ? styles.active : ''}`}
            onClick={() => toggleFAQ(item.id)}
          >
            <div className={styles.questionRow}>
              <h3 className={styles.question}>{item.q}</h3>
              <LuChevronDown className={styles.chevron} />
            </div>
            <div className={styles.answerWrapper}>
              <p className={styles.answer}>{item.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;