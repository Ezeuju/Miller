import React from 'react';
import styles from './Referral.module.css';
import { LuSend } from "react-icons/lu";
import earn from "../images/earn.webp"

const Referral = () => {
  return (
    <section className={styles.container}>
      <div className={styles.contentWrapper}>
        
        {/* Left Side: Illustration */}
        <div className={styles.imageSide}>
          <img 
            src= {earn}
            alt="Hand holding cash" 
            className={styles.illustration} 
          />
        </div>

        {/* Right Side: Text & CTA */}
        <div className={styles.textSide}>
          <h2 className={styles.title}>
            Help Others Build Their Ideas. <br />
            <span>Earn While You Do.</span>
          </h2>
          <p className={styles.description}>
            Know someone, a business, or an organization looking to build a website, 
            app, or digital product? Refer them to Mactavis and make money 
            when the deal closes.
          </p>
          <button className={styles.earnBtn}>
            <LuSend className={styles.icon} /> Start Earning
          </button>
        </div>

      </div>
    </section>
  );
};

export default Referral;