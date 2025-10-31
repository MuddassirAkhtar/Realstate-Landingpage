import React from 'react'
import styles from "./about.module.css"
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoCall } from "react-icons/io5";




import aboutImage from "../../assets/Images/aboutMain.png"
import about from "../../assets/Images/about.png"
import about1 from "../../assets/Images/about1.png"
import about2 from "../../assets/Images/about2.png"
import about3 from "../../assets/Images/about3.png"


const About = () => {
  return (
    <div className={styles.container}>
      <div className={styles.about1}>
        <div className={styles.backImage}>
          <img src={ aboutImage} alt=" aboutImage" />
        </div>
        <h1 className={styles.title}>ABOUT CAYANA</h1>

      <div className={styles.imageBox}>
        <img src={about} alt="About Section" />
      </div>
      </div>

      <div className={styles.about2}>
        
      <div className={styles.cards}>
          <div className={styles.card}>
                              <img src={about1} alt="Construction" />

        <p>
          Established in 2011, we are a trusted name in Odisha.
          We create spaces that inspire, combining modern architecture and
          functionality with sustainability to deliver high-quality projects.
        </p>
      </div>
        <div className={styles.card}>
          <img src={about2} alt="Construction" />
          <p>
            Our construction division focuses on delivering world-class
            infrastructure, with a commitment to safety, quality, and timelines.
          </p>
        </div>

        <div className={styles.card}>
          <img src={about3}alt="Team" />
          <p>
            Our reputation is built on transparency, integrity, and
            commitment, as we work closely with customers, associates, and
            partners to ensure mutual success.
          </p>
        </div>
      </div>

      <div className={styles.contact}>
        <h3>CONTACT ME</h3>
        <div className={styles.icons}>
          <MdEmail />
          <FaLocationDot />
          <FaLinkedin />
          <IoCall />




        </div>
      </div>

      <div className={styles.message}>
        <h3>SHORT MESSAGE</h3>
        <p>
          The pain you feel today will be the strength you feel tomorrow.
        </p>
      </div>
      </div>

    </div>
  )
}

export default About
