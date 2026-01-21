import React from 'react';
import styles from '../components/Process.module.css';
import { LuEye, LuPencilRuler, LuThumbsUp } from "react-icons/lu";

const Process = () => {
  const steps = [
    {
      title: "We understand you",
      desc: "We know that every business has unique challenges. We work closely with you to comprehend your objectives, and define a strategy that aligns with your vision.",
      icon: <LuEye />
    },
    {
      title: "We get to work",
      desc: "Our team of designers, engineers, and managers collaborate to create solutions that are not only functional, but also beautifully crafted and easy to use.",
      icon: <LuPencilRuler />
    },
    {
      title: "You get results",
      desc: "At every stage of the process, we're committed to delivering results that drive your business forward. Our team stays focused on exceeding your goals.",
      icon: <LuThumbsUp />
    }
  ];

  return (
    <section className={styles.processSection}>
      <div className={styles.header}>
        <h2 className={styles.mainTitle}>
          How we get things done
          <span className={styles.sparkleIcon}>🪄</span>
        </h2>
      </div>

      <div className={styles.processContainer}>
        {steps.map((step, index) => (
          <div key={index} className={styles.processCard}>
            <div className={styles.iconWrapper}>{step.icon}</div>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepDesc}>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;