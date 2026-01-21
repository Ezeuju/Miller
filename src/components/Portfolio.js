import React from 'react';
import styles from './Portfolio.module.css';
import { LuSend } from "react-icons/lu";
import cpsl from "../images/cpsl.png";
import cushy from "../images/cushy.png";
import noir from "../images/noir.png";
import fitway from "../images/fitway.png"
import celeb from "../images/celeb.png"

const Portfolio = () => {
  const projects = [
    {
      title: "Current Power Solution",
      subtitle: "Website ",
      image: cpsl, // Replace with your actual image path
      link: "http://cpsl.com.ng/"
    },
    {
      title: "Cushy Pay",
      subtitle: "Website & mobile app development",
      image: cushy,
      link: "https://cushypay.com.ng/"
    },
    {
      title: "Noir Hair Beauty",
      subtitle: "Software Development",
      image: noir,
      link: "https://noirhairbeauty.com/"
    },
    {
      title: "Fitway 24",
      subtitle: "Website",
      image: fitway,
      link: "https://fitway24.com/"
    },
    {
      title: "Celebrity Gist",
      subtitle: "Website",
      image: celeb,
      link: "https://celebritygistblog.com/"
    }
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.mainTitle}>What we've done</h2>
      
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <div key={index} className={styles.projectCard}>
            <div className={styles.imageWrapper}>
              <img src={project.image} alt={project.title} className={styles.mockup} />
            </div>
            
            <div className={styles.content}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectSubtitle}>{project.subtitle}</p>
              <a href={project.link} className={styles.viewLink}>
                VIEW PROJECT <LuSend className={styles.linkIcon} />
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className={styles.seeAllBtn}>
        <LuSend className={styles.btnIcon} /> See all projects
      </button>
    </section>
  );
};

export default Portfolio;