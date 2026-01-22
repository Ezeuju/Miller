import React from 'react';
import styles from './ProjectsPage.module.css';
import { LuSend } from "react-icons/lu";

// Importing your specific project images
import cpsl from "../images/cpsl.png";
import cushy from "../images/cushy.png";
import noir from "../images/noir.png";
import fitway from "../images/fitway.png";
import celeb from "../images/celeb.png";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppIcon from '../components/Whatsapp';

const ProjectsPage = () => {
  const projectList = [
    {
      title: "Current Power Solution",
      subtitle: "Website",
      image: cpsl,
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
    <div>
        <Header />
    <main className={styles.pageWrapper}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.mainTitle}>Our Projects</h1>
          <p className={styles.tagline}>
            Take a look at how we’ve helped businesses across power solutions, 
            fintech, beauty, and fitness transform their digital presence.
          </p>
        </div>
      </section>

      <section className={styles.gridSection}>
        <div className={styles.grid}>
          {projectList.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <div className={styles.imageContainer}>
                {/* Mockup wrapper creates the depth effect */}
                <img src={project.image} alt={project.title} className={styles.mockup} />
              </div>
              
              <div className={styles.content}>
                <h2 className={styles.projectTitle}>{project.title}</h2>
                <p className={styles.projectSubtitle}>{project.subtitle}</p>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className={styles.viewLink}
                >
                  VIEW PROJECT <LuSend className={styles.linkIcon} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>Ready to be our next success story?</h2>
        <button className={styles.talkBtn}>
          <LuSend /> <a href="/contact">Start a Project</a> 
        </button>
      </section>
    </main>
    <WhatsAppIcon />
    <Footer />
    </div>
  );
};

export default ProjectsPage;