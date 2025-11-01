
import React from 'react'
import styles from "./hero.module.css"
import heroImg from "../../assets/Images/hero.png"
import pritam from "../../assets/Images/pritam.png"
import recImage from "../../assets/Images/recImg.png"

const Hero = () => {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/files/THASE WEBB.pdf"; 
    link.download = "Thase-Webb-Resume.pdf"; 
    link.click();
  };
  return (
    <div className={styles.container}>

         

           <div className={styles.experienceBorder}>
            <div className={styles.experience}>
            <h1>25+</h1>
            <p>Years of Experience</p>
           </div>
           </div>
          <div className={styles.overLay}>
                    <div className={styles.nav}>
                              
                                        <button  onClick={handleDownload}>Download</button>
                                        <div className={styles.dotCont}>
                                                  <div className={styles.dot}></div>
                                                  <div className={styles.dot}></div>
                                                  <div className={styles.dot}></div>
                                        </div>
                             
                    </div>
                    <div className={styles.heroCont}>
                    <div className={styles.heroContImage}>
                              <img src={pritam} alt="" />
                    </div>
                    <div className={styles.heading}>
                              <h1>pramit</h1>
                              <h5>KUMAR DAS</h5>
                    </div>
                    </div>
          </div>

          <div className={styles.heroImage}>
                    <img src={heroImg} alt="" />
          </div>
    </div>
  )
}

export default Hero