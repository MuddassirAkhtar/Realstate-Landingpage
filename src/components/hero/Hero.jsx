
import React from 'react'
import styles from "./hero.module.css"
import heroImg from "../../assets/Images/hero.png"
import pritam from "../../assets/Images/pritam.png"
import recImage from "../../assets/Images/recImg.png"

const Hero = () => {
  return (
    <div className={styles.container}>

         

          <div className={styles.overLay}>
                    <div className={styles.nav}>
                              
                                        <button>Download</button>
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