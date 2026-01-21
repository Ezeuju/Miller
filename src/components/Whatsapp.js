import React, { useState, useEffect } from 'react';
import styles from './WhatsAppIcon.module.css';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppIcon = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  // Phone number in international format (without + or 00)
  const phoneNumber = "2342012912237"; 
  const message = "Hello MacTavis! I'd like to inquire about your services.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  useEffect(() => {
    // Hide tooltip automatically after 5 seconds
    const timer = setTimeout(() => setShowTooltip(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={styles.wrapper}>
      {showTooltip && (
        <div className={styles.tooltip}>
          Need help? Chat with us!
        </div>
      )}
      <a 
        href={whatsappUrl} 
        target="_blank" 
        rel="noopener noreferrer" 
        className={styles.button}
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className={styles.icon} />
        <span className={styles.pulse}></span>
      </a>
    </div>
  );
};

export default WhatsAppIcon;